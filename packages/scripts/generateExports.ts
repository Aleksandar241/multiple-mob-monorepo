#!/usr/bin/env node
import fs from 'fs';
import path from 'path';

const rootDir = process.cwd();
const srcDir = path.join(rootDir, 'src');
const packageJsonPath = path.join(rootDir, 'package.json');

function findBarrels(dir: string, relativePath = ''): Record<string, string> {
  const entries: Record<string, string> = {};
  const indexPath = path.join(dir, 'index.ts');
  if (fs.existsSync(indexPath)) {
    const key =
      relativePath === '' ? 'index' : relativePath.replace(/\\/g, '/');
    entries[key] = path.relative(rootDir, indexPath).replace(/\\/g, '/');
  }
  const files = fs.readdirSync(dir);
  files.forEach(file => {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      Object.assign(
        entries,
        findBarrels(fullPath, path.join(relativePath, file)),
      );
    }
  });
  return entries;
}

const barrels = findBarrels(srcDir);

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

const pkg = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
const exportsField: Record<string, any> = {};
const typesVersions: Record<string, Record<string, string[]>> = { '*': {} };

Object.entries(barrels).forEach(([key, value]) => {
  if (key.startsWith('_')) {
    exportsField[`./${key}`] = null;
    return;
  }
  const exportKey = key === 'index' ? '.' : `./${key}`;
  const distPath = key === 'index' ? './dist/index' : `./dist/${key}/index`;

  exportsField[exportKey] = {
    import: `${distPath}.mjs`,
    require: `${distPath}.cjs`,
  };

  const typesKey = key === 'index' ? '.' : `${key}`;
  const typesPath = key === 'index' ? 'dist/index' : `dist/${key}/index`;
  typesVersions['*'][typesKey] = [`${typesPath}.d.ts`];
});

Object.entries(fileEntries).forEach(([key, value]) => {
  if (key.startsWith('_')) {
    exportsField[`./${key}`] = null;
    return;
  }

  const exportKey = key === 'index' ? '.' : `./${key}`;
  const distPath = key === 'index' ? './dist/index' : `./dist/${key}`;

  exportsField[exportKey] = {
    import: `${distPath}.mjs`,
    require: `${distPath}.cjs`,
  };

  const typesKey = key === 'index' ? '.' : `${key}`;
  const typesPath = key === 'index' ? 'dist/index' : `dist/${key}`;
  typesVersions['*'][typesKey] = [`${typesPath}.d.ts`];
});

pkg.exports = exportsField;
pkg.typesVersions = typesVersions;
fs.writeFileSync(packageJsonPath, JSON.stringify(pkg, null, 2));
console.log('✅ package.json exports and typesVersions updated!');
