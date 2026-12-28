import { createInterface } from 'node:readline';
import { Writable } from 'node:stream';
import { setAdminPassword } from '@/lib/auth';

/** Asks without showing what is typed. Also accepts a password piped in from another program. */
function readPassword(): Promise<string> {
  const hidden = new Writable({ write: (_chunk, _encoding, done) => done() });
  const reader = createInterface({ input: process.stdin, output: hidden, terminal: process.stdin.isTTY });
  if (process.stdin.isTTY) process.stdout.write('New password (at least 12 characters, not shown): ');
  return new Promise((resolve) => {
    let answer = '';
    reader.once('line', (line) => {
      answer = line;
      reader.close();
    });
    reader.once('close', () => {
      if (process.stdin.isTTY) process.stdout.write('\n');
      resolve(answer);
    });
  });
}

const email = process.argv[2];
if (!email) {
  console.error('Usage: npm run create-admin -- name@example.com');
  process.exit(1);
}
try {
  await setAdminPassword(email, await readPassword());
  console.log(`${email} can now log in at /admin.`);
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
