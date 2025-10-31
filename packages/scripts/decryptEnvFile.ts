#!/usr/bin/env node
import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

const ENV = process.env.CONFIG_ENV || 'dev';
const ENV_DIR = process.cwd();
const sourceFile = path.join(ENV_DIR, `.env.${ENV}`);
const targetFile = path.join(ENV_DIR, '.env');

if (!fs.existsSync(sourceFile)) throw new Error(`${sourceFile} not found`);

fs.copyFileSync(sourceFile, targetFile);

execSync(`npx dotenvx decrypt -f ${targetFile}`, {
  encoding: 'utf-8',
});

console.log(`Decrypted ${sourceFile} -> ${targetFile}`);
