import { listApplications } from '@/lib/applications';
import { backupTo } from '@/lib/backup';
import { listMessages } from '@/lib/messages';

const folder = process.argv[2];
if (!folder) {
  console.error('Usage: npm run backup -- <folder to keep backups in>');
  process.exit(1);
}
try {
  const saved = await backupTo(folder);
  console.log(`Backup saved in ${saved} (${listApplications().length} applications, ${listMessages().length} messages)`);
} catch (error) {
  console.error('Backup failed:', error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
