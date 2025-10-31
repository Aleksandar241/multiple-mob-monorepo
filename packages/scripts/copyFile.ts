import fs from 'fs';
import path from 'path';

export function copyFiles(from: string, to: string) {
  if (!fs.existsSync(from)) process.exit(1);

  fs.mkdirSync(to, { recursive: true });

  const files = fs.readdirSync(from);

  files.forEach(file => {
    const fromPath = path.join(from, file);
    const toPath = path.join(to, file);

    if (fs.lstatSync(fromPath).isFile()) {
      fs.copyFileSync(fromPath, toPath);
      console.log(`✅ ${file}`);
    }
  });
}
