import React, { FC } from 'react';

import { FlatList, ListRenderItem, TextInput, View } from 'react-native';

import { Pressable } from '@/components/base/Pressable';
import { StyleSheet } from '@/theme';

import { PinProps } from './types';
import { useViewModel } from './useViewModel';

export const Pin: FC<PinProps> = ({ ...props }) => {
  const { inputRef, LENGTH, onPress, pins, isError, handleChange } =
    useViewModel({
      ...props,
      styles,
    });

  const renderItem: ListRenderItem<{ style: object }> = ({ item }) => (
    <View style={[styles.pin, item.style, isError && styles.error]} />
  );

  return (
    <Pressable onPress={onPress} style={styles.container}>
      <FlatList
        data={pins}
        horizontal
        contentContainerStyle={styles.flatListContent}
        renderItem={renderItem}
        scrollEnabled={false}
        showsHorizontalScrollIndicator={false}
      />
      <TextInput
        ref={inputRef}
        onChangeText={handleChange}
        keyboardType="number-pad"
        maxLength={LENGTH}
        style={styles.hiddenInput}
        autoFocus
      />
    </Pressable>
  );
};

const styles = StyleSheet.create(({ colors }) => ({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    flex: 1,
  },
  flatListContent: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    width: '100%',
  },
  pin: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  active: {
    backgroundColor: colors.primary,
  },
  inactive: {
    backgroundColor: colors.secondary,
  },
  hiddenInput: {
    position: 'absolute',
    opacity: 0,
    width: 0,
    height: 0,
  },
  error: {
    borderWidth: 2,
    borderColor: 'red',
  },
}));
