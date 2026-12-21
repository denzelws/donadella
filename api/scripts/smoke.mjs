import { spawn } from 'node:child_process';
import { setTimeout as delay } from 'node:timers/promises';

const port = process.env.PORT ?? '3000';
const child = spawn(process.execPath, ['dist/main.js'], {
  stdio: ['ignore', 'pipe', 'pipe'],
  env: { ...process.env, PORT: port },
});

let output = '';
child.stdout.on('data', (chunk) => {
  output += chunk;
});
child.stderr.on('data', (chunk) => {
  output += chunk;
});

async function waitForHealth() {
  for (let attempt = 0; attempt < 20; attempt += 1) {
    try {
      const response = await fetch(`http://127.0.0.1:${port}/health`);
      if (response.ok) {
        const body = await response.json();
        if (body.status === 'ok' && body.service === 'anamnese-api') {
          return body;
        }
      }
    } catch {
      // API still starting.
    }
    await delay(250);
  }

  throw new Error(`API smoke failed.\n${output}`);
}

try {
  const body = await waitForHealth();
  console.log(`API smoke passed: ${JSON.stringify(body)}`);
} finally {
  child.kill('SIGTERM');
}
