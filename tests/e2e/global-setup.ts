import { execFileSync } from 'node:child_process';

export default function globalSetup() {
  execFileSync(process.execPath, ['--import', 'tsx', 'scripts/seed-samples.ts'], { stdio: 'pipe' });
}
