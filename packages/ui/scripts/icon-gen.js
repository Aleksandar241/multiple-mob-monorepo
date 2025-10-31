import { exec } from 'child_process';
import { existsSync, readdirSync, rmSync, statSync } from 'fs';
import { join } from 'path';

const iconsFolder = join(process.cwd(), 'src/icons');

if (existsSync(iconsFolder)) {
  const files = readdirSync(iconsFolder);

  files.forEach(file => {
    const filePath = join(iconsFolder, file);
    const isDir = statSync(filePath).isDirectory();

    if (isDir) {
      rmSync(filePath, { recursive: true, force: true });
      console.log(`Deleted folder: ${filePath}`);
    } else if (!file.endsWith('.stories.tsx')) {
      rmSync(filePath, { force: true });
      console.log(`Deleted file: ${filePath}`);
    }
  });
} else {
  console.log(`Folder does not exist: ${iconsFolder}`);
}

const svgrCommand = `
npx @svgr/cli \
--ext tsx \
--index-template src/assets/icons/config/index-template.ts \
--template src/assets/icons/config/icon-template.ts \
-- src/assets/icons
`;

exec(svgrCommand, (error, stdout, stderr) => {
  if (error) {
    console.error(`Error generating icons: ${error.message}`);
    return;
  }
  if (stderr) {
    console.error(`STDERR: ${stderr}`);
  }
  console.log(`STDOUT: ${stdout}`);
  console.log('Icons successfully generated!');

  const prettierCommand = `npx prettier --write "${iconsFolder}/**/*.{ts,tsx}"`;

  exec(prettierCommand, (prettierError, prettierStdout, prettierStderr) => {
    if (prettierError) {
      console.error(`Error running Prettier: ${prettierError.message}`);
      return;
    }
    if (prettierStderr) {
      console.error(`Prettier STDERR: ${prettierStderr}`);
    }
    console.log(`Prettier output:\n${prettierStdout}`);
    console.log('All icon files formatted with Prettier!');
  });
});
