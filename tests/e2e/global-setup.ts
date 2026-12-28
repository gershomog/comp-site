import { execFileSync } from 'node:child_process';
import { admin } from './helpers';

const run = (script: string, args: string[] = [], input?: string) =>
  execFileSync(process.execPath, ['--import', 'tsx', `scripts/${script}`, ...args], { input, stdio: 'pipe' });

export default function globalSetup() {
  run('seed-samples.ts');
  run('create-admin.ts', [admin.email], `${admin.password}\n`);
}
