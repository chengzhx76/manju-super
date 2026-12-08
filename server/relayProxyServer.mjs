import http from 'node:http';
import { createRelayProxyHandler } from './relayProxyCore.mjs';

const port = Number.parseInt(process.env.RELAY_PROXY_PORT || process.env.PORT || '8790', 10);
const host = process.env.RELAY_PROXY_HOST || '127.0.0.1';
const handler = createRelayProxyHandler();

const server = http.createServer((req, res) => {
  Promise.resolve(handler(req, res)).catch((error) => {
    console.error('[relay-proxy] unhandled error', {
      timestamp: new Date().toISOString(),
      message: error instanceof Error ? error.message : String(error),
    });

    if (!res.headersSent) {
      res.statusCode = 500;
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
    }
    if (!res.writableEnded) {
      res.end(JSON.stringify({ success: false, message: 'Internal Server Error' }));
    }
  });
});

server.requestTimeout = 310_000;
server.headersTimeout = 315_000;

server.listen(port, host, () => {
  console.log(`[relay-proxy] listening on http://${host}:${port}`);
});
