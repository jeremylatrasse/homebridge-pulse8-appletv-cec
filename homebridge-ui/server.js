const { spawn } = require('node:child_process');
const { existsSync, readFileSync } = require('node:fs');
const { join } = require('node:path');
const { parseScanOutput } = require('../dist/cecClient.js');

function loadPluginUiServer() {
  const searchPaths = [
    __dirname,
    join(__dirname, '..'),
    join(__dirname, '..', '..', 'homebridge-config-ui-x', 'node_modules'),
    '/opt/homebrew/lib/node_modules/homebridge-config-ui-x/node_modules',
    '/usr/local/lib/node_modules/homebridge-config-ui-x/node_modules',
    '/usr/lib/node_modules/homebridge-config-ui-x/node_modules',
  ];
  for (const base of searchPaths) {
    try {
      const resolved = require.resolve('@homebridge/plugin-ui-utils', { paths: [base] });
      return require(resolved).HomebridgePluginUiServer;
    } catch {
      // try next path
    }
  }
  // Minimal zero-dependency fallback matching @homebridge/plugin-ui-utils IPC protocol
  return class FallbackUiServer {
    constructor() {
      this.handlers = new Map();
      this.homebridgeStoragePath = process.env.UIX_STORAGE_PATH || '';
      process.on('message', async (msg) => {
        if (!msg || typeof msg !== 'object') return;
        if (msg.action === 'request' && msg.path) {
          const handler = this.handlers.get(msg.path);
          try {
            const data = handler ? await handler(msg.body) : undefined;
            process.send?.({ action: 'response', requestId: msg.requestId, data });
          } catch (err) {
            process.send?.({ action: 'error', requestId: msg.requestId, error: err?.message || String(err) });
          }
        }
      });
    }
    onRequest(path, fn) { this.handlers.set(path, fn); }
    ready() { process.send?.({ action: 'ready' }); }
  };
}

const HomebridgePluginUiServer = loadPluginUiServer();

class Pulse8UiServer extends HomebridgePluginUiServer {
  constructor() {
    super();
    this.onRequest('/scan', (payload) => this.handleScan(payload || {}));
    this.ready();
  }

  readCache() {
    if (!this.homebridgeStoragePath) {
      return null;
    }
    const cachePath = join(this.homebridgeStoragePath, 'homebridge-pulse8-discovered-cec.json');
    if (!existsSync(cachePath)) {
      return null;
    }
    try {
      const parsed = JSON.parse(readFileSync(cachePath, 'utf8'));
      if (parsed && Array.isArray(parsed.devices)) {
        return parsed;
      }
    } catch {
      return null;
    }
    return null;
  }

  runLiveScan(payload) {
    const cecPath = typeof payload.cecClientPath === 'string' && payload.cecClientPath.trim()
      ? payload.cecClientPath.trim()
      : 'cec-client';
    const args = ['-s', '-d', '1'];
    if (typeof payload.portPath === 'string' && payload.portPath.trim()) {
      args.push(payload.portPath.trim());
    }

    return new Promise((resolve) => {
      let stdout = '';
      let settled = false;
      const finish = (errMsg) => {
        if (settled) return;
        settled = true;
        const lines = stdout.split(/\r?\n/);
        const devices = parseScanOutput(lines);
        const appleTvs = devices.filter((d) => d.isAppleTv);
        resolve({
          source: 'live',
          updatedAt: new Date().toISOString(),
          devices,
          appleTvs,
          error: errMsg || undefined,
        });
      };

      let child;
      try {
        child = spawn(cecPath, args, { stdio: ['pipe', 'pipe', 'pipe'] });
      } catch (err) {
        finish(err instanceof Error ? err.message : String(err));
        return;
      }

      const timer = setTimeout(() => {
        try { child.kill('SIGTERM'); } catch {}
        finish();
      }, 6000);

      child.stdout.on('data', (chunk) => {
        stdout += chunk.toString('utf8');
      });
      child.on('error', (err) => {
        clearTimeout(timer);
        finish(err.message);
      });
      child.on('close', () => {
        clearTimeout(timer);
        finish();
      });

      try {
        child.stdin.write('scan\nq\n');
        child.stdin.end();
      } catch {
        // ignore
      }
    });
  }

  async handleScan(payload) {
    const cached = this.readCache();
    if (cached && !payload.forceLive) {
      return {
        source: 'cache',
        updatedAt: cached.updatedAt,
        devices: cached.devices || [],
        appleTvs: cached.appleTvs || [],
      };
    }

    const live = await this.runLiveScan(payload);
    if (live.devices.length === 0 && cached) {
      return {
        source: 'cache',
        updatedAt: cached.updatedAt,
        devices: cached.devices || [],
        appleTvs: cached.appleTvs || [],
        note: 'Adapter is currently in use by Homebridge; showing latest bus scan from running plugin.',
      };
    }
    return live;
  }
}

(() => new Pulse8UiServer())();
