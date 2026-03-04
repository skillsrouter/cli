import { getTask } from '../lib/api.js';
import { bold, info, error as outputError, printJson } from '../lib/output.js';

export async function taskGetCommand(taskId: string): Promise<void> {
  try {
    const task = await getTask(taskId);

    console.log();
    console.log(`${bold('Task ID:')}    ${task.id}`);
    console.log(`${bold('Skill:')}      ${task.skill_id}`);
    console.log(`${bold('Status:')}     ${formatStatus(task.status)}`);
    console.log(`${bold('Credits:')}    ${task.credits_used}`);
    console.log(`${bold('Created:')}    ${task.created_at}`);
    console.log(`${bold('Updated:')}    ${task.updated_at}`);

    if (task.status === 'completed' && task.output) {
      console.log();
      info('Output:');
      printJson(task.output);
    }

    if (task.status === 'failed' && task.error) {
      console.log();
      outputError(`Error: ${task.error}`);
    }

    console.log();
  } catch (err) {
    outputError(`Failed to get task: ${(err as Error).message}`);
    process.exit(1);
  }
}

function formatStatus(status: string): string {
  switch (status) {
    case 'completed':
      return '\x1b[32mcompleted\x1b[0m';
    case 'failed':
      return '\x1b[31mfailed\x1b[0m';
    case 'running':
      return '\x1b[36mrunning\x1b[0m';
    case 'pending':
      return '\x1b[33mpending\x1b[0m';
    default:
      return status;
  }
}
