import { ConfigPlugin, withAppBuildGradle } from '@expo/config-plugins';
import { mergeContents } from '@expo/config-plugins/build/utils/generateCode';

const withRNConfig: ConfigPlugin = (config, app) => {
  config = withAppBuildGradle(config, config => {
    const content = `apply from: project(':react-native-config').projectDir.getPath() + "/dotenv.gradle"
`;
    const res = mergeContents({
      src: config.modResults.contents,
      tag: 'rn-config-app-gradle-setup',
      newSrc: content,
      anchor: 'apply plugin: "com.android.application"',
      offset: 2,
      comment: '//',
    });

    config.modResults.contents = res.contents;

    return config;
  });

  return config;
};

export default withRNConfig;
