import { homedir } from 'os';
import { join } from 'path';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'fs';
import type { Config } from '../types.js';

const CONFIG_DIR = join(homedir(), '.skillsrouter');
const CONFIG_FILE = join(CONFIG_DIR, 'config.json');

const DEFAULT_API_URL = 'https://api.skillsrouter.sh';

export function readConfig(): Config {
  if (!existsSync(CONFIG_FILE)) {
    return {};
  }
  try {
    const raw = readFileSync(CONFIG_FILE, 'utf-8');
    return JSON.parse(raw) as Config;
  } catch {
    return {};
  }
}

export function writeConfig(config: Config): void {
  if (!existsSync(CONFIG_DIR)) {
    mkdirSync(CONFIG_DIR, { recursive: true });
  }
  writeFileSync(CONFIG_FILE, JSON.stringify(config, null, 2), 'utf-8');
}

export function getApiKey(): string {
  const config = readConfig();
  const key = config.apiKey ?? process.env['SR_API_KEY'];
  if (!key) {
    console.error('No API key found. Run `sr login` to authenticate.');
    process.exit(1);
  }
  return key;
}

export function getApiUrl(): string {
  const config = readConfig();
  return config.apiUrl ?? process.env['SR_API_URL'] ?? DEFAULT_API_URL;
}
