import { ViewStyle } from 'react-native';

type Props = {
  match?: string;
  onComplete: (value: string) => void;
};

export type ViewModelProps<T extends number = 4> = {
  styles: { active: ViewStyle; inactive: ViewStyle };
} & Props;

export type PinProps = Props;
