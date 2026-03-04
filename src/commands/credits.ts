import { getCredits } from '../lib/api.js';
import { bold, error } from '../lib/output.js';

export async function creditsCommand(): Promise<void> {
  try {
    const data = await getCredits();

    console.log();
    console.log(`${bold('Balance:')}  ${data.balance} credits`);
    console.log();
    console.log('Buy more credits: https://skillsrouter.sh/dashboard/billing');
    console.log();
  } catch (err) {
    error(`Failed to get credits: ${(err as Error).message}`);
    process.exit(1);
  }
}
