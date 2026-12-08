import { spawn } from 'child_process';
import http from 'http';

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const debugPort = 9222;

const chrome = spawn(chromePath, [
  '--headless=new',
  `--remote-debugging-port=${debugPort}`,
  '--disable-gpu',
  '--no-sandbox',
  '--disable-extensions',
  'about:blank'
], { stdio: 'ignore' });

// Wait for CDP to be ready
await new Promise(r => setTimeout(r, 1200));

try {
  // Query CDP version
  const listData = await new Promise((resolve, reject) => {
    http.get(`http://127.0.0.1:${debugPort}/json`, res => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(JSON.parse(data)));
    }).on('error', reject);
  });

  const page = listData.find(t => t.type === 'page');
  if (!page || !page.webSocketDebuggerUrl) {
    console.error('No page target found');
    process.exit(1);
  }

  // Connect WebSocket to CDP
  const ws = new WebSocket(page.webSocketDebuggerUrl);

  const errors = [];
  const networkFailures = [];

  let id = 1;
  function send(method, params = {}) {
    return new Promise(resolve => {
      const msgId = id++;
      const handler = (event) => {
        const msg = JSON.parse(event.data);
        if (msg.id === msgId) {
          ws.removeEventListener('message', handler);
          resolve(msg.result);
        }
      };
      ws.addEventListener('message', handler);
      ws.send(JSON.stringify({ id: msgId, method, params }));
    });
  }

  await new Promise(r => ws.onopen = r);

  const requestUrls = new Map();
  ws.addEventListener('message', event => {
    const msg = JSON.parse(event.data);
    if (msg.method === 'Network.requestWillBeSent') {
      requestUrls.set(msg.params.requestId, msg.params.request.url);
    }
    if (msg.method === 'Runtime.consoleAPICalled') {
      const { type, args } = msg.params;
      if (type === 'error' || type === 'warning') {
        const text = args.map(a => a.value || a.description || '').join(' ');
        errors.push(`[Console ${type.toUpperCase()}] ${text}`);
      }
    }
    if (msg.method === 'Runtime.exceptionThrown') {
      const desc = msg.params.exceptionDetails.exception?.description || msg.params.exceptionDetails.text;
      errors.push(`[Exception] ${desc}`);
    }
    if (msg.method === 'Network.responseReceived') {
      const { response } = msg.params;
      if (response.status >= 400) {
        networkFailures.push(`[HTTP ${response.status}] ${response.url}`);
      }
    }
    if (msg.method === 'Network.loadingFailed') {
      const { requestId, errorText, blockedReason } = msg.params;
      const url = requestUrls.get(requestId) || 'unknown';
      networkFailures.push(`[Network Failed] ${errorText} -> ${url}`);
    }
  });

  await send('Page.enable');
  await send('Runtime.enable');
  await send('Network.enable');

  console.log('Navigating to http://127.0.0.1:8088/ ...');
  await send('Page.navigate', { url: 'http://127.0.0.1:8088/' });

  // Wait 4 seconds for page load and all scripts to execute
  await new Promise(r => setTimeout(r, 4000));

  console.log('\n=== NETWORK FAILURES / 400+ STATUSES ===');
  if (networkFailures.length === 0) console.log('None.');
  networkFailures.forEach(f => console.log(' ', f));

  console.log('\n=== CONSOLE ERRORS & EXCEPTIONS ===');
  if (errors.length === 0) console.log('None.');
  errors.forEach(e => console.log(' ', e));

  ws.close();
} catch (err) {
  console.error('CDP inspection error:', err.message);
} finally {
  chrome.kill();
}
