#!/usr/bin/env node
import { config } from '@dotenvx/dotenvx';
import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

const ENV_DIR = process.cwd();
const keysPath = path.join(ENV_DIR, '.env.keys');

if (fs.existsSync(keysPath)) {
  config({ path: keysPath });
}

const files = fs
  .readdirSync(ENV_DIR)
  .filter(
    f => f.startsWith('.env.') && f !== '.env.keys' && f !== '.env.local',
  );

for (const file of files) {
  try {
    console.log(`Encrypting ${file}...`);
    const env = file.split('.env.')[1].toUpperCase();
    const keyName = `DOTENV_PRIVATE_KEY_${env}`;
    const DOTENVX_KEY = process.env[keyName];

    if (!DOTENVX_KEY) {
      execSync(`npx dotenvx encrypt -f ${file}`, { stdio: 'inherit' });
    } else {
      execSync(`npx dotenvx encrypt -f ${file}`, {
        stdio: 'inherit',
        env: { ...process.env, DOTENVX_KEY },
      });
    }
  } catch (err) {
    console.error(`Failed to encrypt ${file}`, err);
  }
}

console.log('All env files encrypted.');
