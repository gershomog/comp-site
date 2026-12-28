import { backupTo } from '@/lib/backup';

const folder = process.argv[2];
if (!folder) {
  console.error('Usage: npm run backup -- <folder to keep backups in>');
  process.exit(1);
}
console.log(`Backup saved in ${await backupTo(folder)}`);
