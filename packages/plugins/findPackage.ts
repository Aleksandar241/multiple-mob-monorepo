import path from 'path';

export function findPackage(pkgName: string, fromDir: string): string {
  try {
    const pkgJsonPath = require.resolve(`${pkgName}/package.json`, {
      paths: [fromDir],
    });
    return path.dirname(pkgJsonPath);
  } catch {
    throw new Error(`Package ${pkgName} not found from ${fromDir}`);
  }
}
