import { listSkills } from '../lib/api.js';
import { bold, error } from '../lib/output.js';

export async function appGetCommand(appId: string): Promise<void> {
  try {
    const skills = await listSkills();
    const skill = skills.find((s) => s.id === appId);

    if (!skill) {
      error(`Skill "${appId}" not found.`);
      process.exit(1);
    }

    console.log();
    console.log(`${bold('Name:')}        ${skill.name}`);
    console.log(`${bold('ID:')}          ${skill.id}`);
    console.log(`${bold('Category:')}    ${skill.category}`);
    console.log(`${bold('Credits:')}     ${skill.credits} per run`);
    console.log();

    console.log(`${bold('Run:')}`);
    console.log(`  sr app run ${skill.id} --input '{"prompt": "your prompt here"}'`);
    console.log();
  } catch (err) {
    error(`Failed to get skill: ${(err as Error).message}`);
    process.exit(1);
  }
}
