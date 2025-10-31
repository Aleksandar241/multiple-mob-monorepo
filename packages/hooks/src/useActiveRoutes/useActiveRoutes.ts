import { useNavigationState } from '@react-navigation/native';

export const useActiveRoutes = (exclude: string[] = []) => {
  return useNavigationState(state => {
    const routes = state?.routes ?? [];
    return routes.filter(route => !exclude.includes(route.name));
  });
};
