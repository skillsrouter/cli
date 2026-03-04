import { listSkills } from '../lib/api.js';
import { printTable, bold, error } from '../lib/output.js';

interface AppListOptions {
  search?: string;
  category?: string;
}

export async function appListCommand(options: AppListOptions): Promise<void> {
  try {
    let skills = await listSkills();

    if (options.category) {
      skills = skills.filter((s) => s.category === options.category);
    }

    if (options.search) {
      const q = options.search.toLowerCase();
      skills = skills.filter(
        (s) => s.name.toLowerCase().includes(q) || s.id.toLowerCase().includes(q)
      );
    }

    if (skills.length === 0) {
      console.log('No skills found.');
      return;
    }

    console.log(`\n  ${bold('Available Skills')} (${skills.length})\n`);

    printTable(
      [
        { header: 'ID', key: 'id', width: 24 },
        { header: 'NAME', key: 'name', width: 24 },
        { header: 'CATEGORY', key: 'category', width: 10 },
        { header: 'CREDITS', key: 'credits', width: 8 },
      ],
      skills.map((s) => ({ ...s } as Record<string, unknown>))
    );

    console.log();
  } catch (err) {
    error(`Failed to list skills: ${(err as Error).message}`);
    process.exit(1);
  }
}
