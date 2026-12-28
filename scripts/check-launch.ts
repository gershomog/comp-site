import { contentItems, findLaunchIssues } from '@/lib/launch-check';
import { listPositions } from '@/lib/positions';

const samplePositions = listPositions()
  .filter((p) => p.isSample)
  .map((p) => ({ name: `Sample position "${p.title}"`, status: 'placeholder' as const }));
const issues = findLaunchIssues([...contentItems(), ...samplePositions]);

if (issues.length > 0) {
  console.log(`Not ready to launch. ${issues.length} items still need attention:\n`);
  for (const issue of issues) console.log(`  - ${issue}`);
  console.log('\nSee LAUNCH-CHECKLIST.md for what to do about each one.');
  process.exitCode = 1;
} else {
  console.log('All website content is confirmed. Finish the remaining steps in LAUNCH-CHECKLIST.md.');
}
