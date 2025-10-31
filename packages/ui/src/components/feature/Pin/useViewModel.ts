import { useEffect, useRef, useState } from 'react';

import { Keyboard } from 'react-native';

import { TextInput } from 'react-native-gesture-handler';

import { ViewModelProps } from './types';

export const useViewModel = ({ styles, match, onComplete }: ViewModelProps) => {
  const LENGTH = 4;
  const [value, setValue] = useState('');
  const [isError, setIsError] = useState(false);

  const inputRef = useRef<TextInput>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleChange = (text: string) => {
    const trimmed = text.slice(0, LENGTH);
    setValue(trimmed);

    const pinLength = trimmed.length;
    if (pinLength < LENGTH) {
      setIsError(false);
      return;
    }

    if (!match) {
      onComplete(trimmed);
      return Keyboard.dismiss();
    }

    if (trimmed !== match) {
      return setIsError(true);
    }

    onComplete(trimmed);
    return Keyboard.dismiss();
  };

  const styleBuilder = (index: number) =>
    index < value.length ? styles.active : styles.inactive;

  const onPress = () => inputRef?.current?.focus();

  const pins: { style: object }[] = Array.from(
    { length: Number(LENGTH) },
    (_, i) => ({
      style: styleBuilder(i),
    }),
  );

  return { LENGTH, pins, inputRef, isError, handleChange, onPress };
};
