import { Command } from 'commander';
import { ProxyAgent, setGlobalDispatcher } from 'undici';

// Enable proxy support for Node.js fetch
const proxy = process.env.https_proxy ?? process.env.http_proxy ?? process.env.HTTPS_PROXY ?? process.env.HTTP_PROXY;
if (proxy) {
  setGlobalDispatcher(new ProxyAgent(proxy));
}

import { loginCommand } from './commands/login.js';
import { appListCommand } from './commands/app-list.js';
import { appGetCommand } from './commands/app-get.js';
import { appRunCommand } from './commands/app-run.js';
import { appSampleCommand } from './commands/app-sample.js';
import { taskGetCommand } from './commands/task-get.js';
import { creditsCommand } from './commands/credits.js';
import { billingCommand } from './commands/billing.js';

const program = new Command();

program
  .name('sr')
  .description('SkillsRouter CLI - run AI apps from the command line')
  .version('0.1.0');

// sr login
program
  .command('login')
  .description('Authenticate with your SkillsRouter API key')
  .action(async () => {
    await loginCommand();
  });

// sr app <subcommand>
const app = program.command('app').description('Manage and run apps');

// sr app list
app
  .command('list')
  .description('List available apps')
  .option('-s, --search <query>', 'Search apps by name or description')
  .option('-c, --category <category>', 'Filter by category (e.g., image, video, text)')
  .action(async (options: { search?: string; category?: string }) => {
    await appListCommand(options);
  });

// sr app get <id>
app
  .command('get <id>')
  .description('Get details for a specific app (e.g., google/nano-banana)')
  .action(async (id: string) => {
    await appGetCommand(id);
  });

// sr app run <id>
app
  .command('run <id>')
  .description('Run an app with the given input')
  .requiredOption('-i, --input <json>', 'Input JSON string (e.g., \'{"prompt": "a cat"}\')')
  .option('--no-wait', 'Do not wait for completion, just return the task ID')
  .action(async (id: string, options: { input: string; wait: boolean }) => {
    await appRunCommand(id, { input: options.input, wait: options.wait });
  });

// sr app sample <id>
app
  .command('sample <id>')
  .description('Get a sample input for an app')
  .action(async (id: string) => {
    await appSampleCommand(id);
  });

// sr task <subcommand>
const task = program.command('task').description('Manage tasks');

// sr task get <id>
task
  .command('get <id>')
  .description('Get the status and result of a task')
  .action(async (id: string) => {
    await taskGetCommand(id);
  });

// sr credits
program
  .command('credits')
  .description('Show your current credit balance')
  .action(async () => {
    await creditsCommand();
  });

// sr billing
program
  .command('billing')
  .description('Open the billing page in your browser')
  .action(() => {
    billingCommand();
  });

program.parseAsync(process.argv).catch((err: Error) => {
  console.error(`Error: ${err.message}`);
  process.exit(1);
});
