import { test } from 'node:test';
import assert from 'node:assert/strict';
import type { AddressInfo } from 'node:net';
import { app } from './app.ts';
import packageJson from '../package.json' with { type: 'json' };

const withServer = async (run: (baseUrl: string) => Promise<void>) => {
  const server = app.listen(0);
  try {
    const { port } = server.address() as AddressInfo;
    await run(`http://localhost:${port}`);
  } finally {
    server.close();
  }
};

test('GET / returns a greeting including the package version', async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(baseUrl);

    assert.equal(response.status, 200);
    const body = await response.text();
    assert.equal(body, `Hello World! (v${packageJson.version})`);
  });
});