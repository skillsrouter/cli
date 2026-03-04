import { createInterface } from 'readline';
import { writeConfig, readConfig } from '../lib/config.js';
import { success, error } from '../lib/output.js';

export async function loginCommand(): Promise<void> {
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const apiKey = await new Promise<string>((resolve) => {
    rl.question('Enter your SkillsRouter API key (sk_...): ', (answer) => {
      rl.close();
      resolve(answer.trim());
    });
  });

  if (!apiKey) {
    error('API key cannot be empty.');
    process.exit(1);
  }

  if (!apiKey.startsWith('sk_')) {
    error('Invalid API key format. Keys should start with "sk_".');
    process.exit(1);
  }

  const existing = readConfig();
  writeConfig({
    ...existing,
    apiKey,
    apiUrl: existing.apiUrl ?? 'https://api.skillsrouter.sh',
  });

  success('✓ Logged in successfully');
}
