// @ts-nocheck
const path = require('path');

const defaultIndexTemplate = filePaths => {
  const exportEntries = filePaths.map(({ path: filePath }) => {
    const basename = path.basename(filePath, path.extname(filePath));
    return `export * from './${basename}'`;
  });
  return exportEntries.join('\n');
};

module.exports = defaultIndexTemplate;
