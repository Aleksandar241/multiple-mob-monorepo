import { ConfigPlugin, withProjectBuildGradle } from '@expo/config-plugins';
import { mergeContents } from '@expo/config-plugins/build/utils/generateCode';
import { existsSync } from 'fs';
import path from 'path';

import { findPackage } from './findPackage';

const notifeeSetup: ConfigPlugin = expoConfig => {
  return withProjectBuildGradle(expoConfig, config => {
    const currentDir = config.modRequest.projectRoot;

    const notfieeFolder = findPackage('@notifee/react-native', currentDir);

    const repoFolder = path.join(notfieeFolder, 'android', 'libs');

    if (!existsSync(repoFolder)) {
      throw new Error(`Repo folder not found in ${repoFolder}`);
    }
    const relativePath = path
      .relative(currentDir, repoFolder)
      .replace(/\\/g, '/');

    const notifeeAndroidWorkaroundCode = `
      maven { 
        url uri("$rootDir/../${relativePath}")
      }`;

    const { contents } = mergeContents({
      newSrc: notifeeAndroidWorkaroundCode,
      tag: 'notifeeAndroidWorkaround',
      src: config.modResults.contents,
      anchor: /maven\s*\{\s*url\s*'https:\/\/www\.jitpack\.io'\s*\}/,
      comment: '//',
      offset: 1,
    });

    config.modResults.contents = contents;

    return config;
  });
};

export default notifeeSetup;
