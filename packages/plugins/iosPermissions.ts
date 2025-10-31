import { ConfigPlugin, withPodfile } from '@expo/config-plugins';
import { mergeContents } from '@expo/config-plugins/build/utils/generateCode';

type IOSPermissionPluginProps = {
  permissions: string[];
};

const withIOSPermission: ConfigPlugin<IOSPermissionPluginProps> = (
  config,
  props,
) => {
  return withPodfile(config, config => {
    const requireLine =
      'require File.join(File.dirname(`node --print "require.resolve(\'react-native-permissions/package.json\')"`), "scripts/setup.rb")';

    const requireRes = mergeContents({
      src: config.modResults.contents,
      tag: 'podfile-rn-permissions-require',
      newSrc: requireLine,
      anchor: "require 'json'",
      offset: -1,
      comment: '#',
    });

    const setupLine = `setup_permissions([${props.permissions
      .map(p => `'${p}'`)
      .join(', ')}])`;

    const setupRes = mergeContents({
      src: requireRes.contents,
      tag: 'podfile-notification-setup',
      newSrc: setupLine,
      anchor: 'prepare_react_native_project!',
      offset: 1,
      comment: '#',
    });

    config.modResults.contents = setupRes.contents;
    return config;
  });
};

export default withIOSPermission;
