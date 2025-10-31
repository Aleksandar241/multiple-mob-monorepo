import { useRef } from 'react';

import { View } from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import {
  INITIAL_VIEWPORTS,
  MINIMAL_VIEWPORTS,
} from '@storybook/addon-viewport';
import type { Preview } from '@storybook/react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { Screen } from '../src/components/base/Screen';
import { changeTheme } from '../src/theme';
import './preview.css';

const containerStyles = {
  padding: 20,
};

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    viewport: {
      viewports: {
        ...INITIAL_VIEWPORTS,
        ...MINIMAL_VIEWPORTS,
      },
    },
  },
  decorators: [
    (Story, context) => {
      const prev = useRef(context.userGlobals.backgrounds);
      const curr = context.userGlobals.backgrounds;

      if (prev.current !== curr) {
        changeTheme();
      }

      return (
        <SafeAreaProvider>
          <NavigationContainer>
            <Screen>
              <View style={containerStyles}>
                <Story />
              </View>
            </Screen>
          </NavigationContainer>
        </SafeAreaProvider>
      );
    },
  ],
};

export default preview;
