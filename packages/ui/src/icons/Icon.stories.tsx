import React, { useMemo, useState } from 'react';

import { StyleSheet, TextInput, View } from 'react-native';

import { appThemes } from '@/theme/colors';
import { action } from '@storybook/addon-actions';
import type { Meta, StoryObj } from '@storybook/react';

import * as Icons from './index';

const meta: Meta<any> = {
  title: 'Icons',
  component: Icons.Icon2FaOutline,
  argTypes: {
    color: {
      options: Object.keys(appThemes.light.colors),
      control: { type: 'select' },
    },
  },
  render: args => {
    const entries = useMemo(() => Object.entries(Icons), []);
    const [search, setSearch] = useState('');

    const onPress = (name: string) => {
      action('onPress')(name);
      navigator.clipboard.writeText(name);
    };

    const filtered = search
      ? entries.filter(([name]) =>
          name.toLowerCase().includes(search.toLowerCase()),
        )
      : entries;

    return (
      <>
        <TextInput
          onChangeText={setSearch}
          style={styles.textInput}
          placeholder="Search icons..."
        />
        <View style={styles.iconsWrapper}>
          {filtered.map(([name, Component]) => (
            <View key={name} style={styles.iconWrapper}>
              <Component
                width={args?.width ?? 24}
                height={args?.height ?? 24}
                color={args?.color ?? 'textPrimary'}
                onPress={() => onPress(name)}
              />
            </View>
          ))}
        </View>
      </>
    );
  },
};
export default meta;

type Story = StoryObj<typeof meta>;

export const Main: Story = {
  args: {
    color: 'textPrimary',
  },
  parameters: {
    docs: {
      description: {
        story: 'Gallery of all icons (click to copy name).',
      },
    },
  },
};

const styles = StyleSheet.create({
  textInput: {
    borderRadius: 4,
    borderWidth: 2,
    marginBottom: 20,
    padding: 4,
    width: '30%',
  },
  iconsWrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  iconWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 8,
  },
});
