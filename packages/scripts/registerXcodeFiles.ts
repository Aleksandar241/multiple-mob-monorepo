import fs from 'fs';
import path from 'path';
//@ts-ignore
import xcode from 'xcode';

export const registerIosFiles = (sourceFolder: string) => {
  const iosRoot = path.resolve('./ios');

  if (!fs.existsSync(iosRoot)) {
    console.error('iOS folder not found');
    process.exit(1);
  }

  const xcodeProjFolder = fs
    .readdirSync(iosRoot)
    .find(name => name.endsWith('.xcodeproj'));

  if (!xcodeProjFolder) {
    console.error('No .xcodeproj folder found inside ios');
    process.exit(1);
  }

  const files = fs
    .readdirSync(sourceFolder)
    .filter(file => fs.statSync(path.join(sourceFolder, file)).isFile());

  const projectPath = path.join(iosRoot, xcodeProjFolder, 'project.pbxproj');
  const proj = xcode.project(projectPath);
  proj.parseSync();

  let resourcesGroup = proj.pbxGroupByName('Resources');
  if (!resourcesGroup) {
    resourcesGroup = proj.addPbxGroup([], 'Resources', 'Resources');
  }

  files.forEach(file => {
    const relativePath = path.relative(iosRoot, path.join(sourceFolder, file));
    proj.addResourceFile(relativePath, {
      target: proj.getFirstTarget().uuid,
      parent: resourcesGroup.uuid,
    });
  });

  fs.writeFileSync(projectPath, proj.writeSync());
};
