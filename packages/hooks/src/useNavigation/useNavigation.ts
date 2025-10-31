import { RouteProp, useRoute } from '@react-navigation/native';
import {
  useFocusEffect as useRNFocusEffect,
  usePathname as useRNPathname,
  useRouter as useRNRouter,
} from 'expo-router';

type WithRedirect<T = object> = T & {
  redirectScreen?: string;
};
export const usePathname = useRNPathname;

export const useRouter = useRNRouter;

export const useFocusEffect = useRNFocusEffect;

export const useRouteParam = <T extends object = object>() => {
  const route = useRoute<RouteProp<Record<string, WithRedirect<T>>, string>>();
  const { redirectScreen, ...params } = (route.params ?? {}) as WithRedirect<T>;

  return {
    params: params as T,
    redirectScreen,
  };
};
