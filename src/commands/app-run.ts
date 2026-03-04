import { runSkill, getTask } from '../lib/api.js';
import { Spinner, success, error, printJson, info } from '../lib/output.js';

interface AppRunOptions {
  input: string;
  wait: boolean;
}

const POLL_INTERVAL_MS = 3000;
const MAX_WAIT_MS = 10 * 60 * 1000; // 10 minutes

export async function appRunCommand(appId: string, options: AppRunOptions): Promise<void> {
  let inputData: Record<string, unknown>;

  try {
    inputData = JSON.parse(options.input) as Record<string, unknown>;
  } catch {
    error('Invalid JSON in --input. Example: --input \'{"prompt": "a cat"}\'');
    process.exit(1);
  }

  const spinner = new Spinner(`Running ${appId}...`);

  try {
    spinner.start();
    const result = await runSkill({ skill_id: appId, input: inputData });
    const taskId = result.task_id;

    if (!options.wait) {
      spinner.stop();
      info(`Task started: ${taskId}`);
      console.log(`Run \`sr task get ${taskId}\` to check status.`);
      return;
    }

    spinner.update(`Running ${appId} (task: ${taskId})...`);

    const startTime = Date.now();
    while (true) {
      await sleep(POLL_INTERVAL_MS);

      if (Date.now() - startTime > MAX_WAIT_MS) {
        spinner.stop(undefined);
        error(`Timed out waiting for task ${taskId}. Run \`sr task get ${taskId}\` to check manually.`);
        process.exit(1);
      }

      const task = await getTask(taskId);
      spinner.update(`Running ${appId} (${task.status})...`);

      if (task.status === 'completed') {
        spinner.stop();
        console.log();
        success(`✓ Task ${taskId} completed`);
        console.log();
        printJson(task.output);
        return;
      }

      if (task.status === 'failed') {
        spinner.stop();
        error(`Task failed: ${task.error ?? 'Unknown error'}`);
        process.exit(1);
      }
    }
  } catch (err) {
    spinner.stop();
    error(`Failed to run app: ${(err as Error).message}`);
    process.exit(1);
  }
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
