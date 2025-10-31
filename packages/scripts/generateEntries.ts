#!/usr/bin/env node
import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

const tsupConfigPath: string = path.join(process.cwd(), 'tsup.config.ts');
const srcDir: string = path.join(process.cwd(), 'src');

function findBarrels(dir: string, relativePath = ''): Record<string, string> {
  const entries: Record<string, string> = {};

  const indexPath: string = path.join(dir, 'index.ts');
  if (fs.existsSync(indexPath)) {
    let key: string =
      relativePath === '' ? 'index' : relativePath.replace(/\\/g, '/');
    if (key !== 'index') {
      key += '/index';
    }
    entries[key] = path.relative(process.cwd(), indexPath).replace(/\\/g, '/');
  }

  const files: string[] = fs.readdirSync(dir);
  files.forEach((file: string) => {
    const fullPath: string = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      Object.assign(
        entries,
        findBarrels(fullPath, path.join(relativePath, file)),
      );
    }
  });

  return entries;
}

const barrels: Record<string, string> = findBarrels(srcDir);

const args = process.argv.slice(2);
let readAllFolders: string[] = [];
let excludePatterns: string[] = [];

args.forEach(arg => {
  if (arg.startsWith('--read-all')) {
    const folders = arg.split('=')[1];
    if (folders) readAllFolders = folders.split(',').map(f => f.trim());
  }
  if (arg.startsWith('--exclude')) {
    excludePatterns = arg.split('=')[1]?.split(',') || '';
  }
});

const fileEntries: Record<string, string> = {};

readAllFolders.forEach(item => {
  const folderPath: string = path.join(srcDir, item);
  const files = fs.readdirSync(folderPath);
  files
    .filter(file => !excludePatterns.some(pattern => file.endsWith(pattern)))
    .forEach(item => {
      const indexPath: string = path.join(folderPath, item);
      if (fs.existsSync(indexPath)) {
        const relativePath = path
          .relative(srcDir, indexPath)
          .replace(/\\/g, '/');

        fileEntries[relativePath.split('.')[0]] = path
          .relative(process.cwd(), indexPath)
          .replace(/\\/g, '/');
      }
    });
});
const barrelsString = JSON.stringify({ ...barrels, ...fileEntries }, null, 2);

let tsupConfig: string = fs.readFileSync(tsupConfigPath, 'utf8');

tsupConfig = tsupConfig.replace(
  /entry:\s*\{[\s\S]*?\},/,
  `entry: ${barrelsString},`,
);

fs.writeFileSync(tsupConfigPath, tsupConfig);

try {
  execSync('pnpm prettier --write ./tsup.config.ts', {
    stdio: 'inherit',
  });
  console.log('✅ tsup.config.ts formatted with Prettier!');
} catch (err: unknown) {
  console.error('❌ Prettier formatting failed:', err);
}
