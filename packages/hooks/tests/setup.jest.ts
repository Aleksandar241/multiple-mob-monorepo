jest.useFakeTimers();

jest.mock('expo-router', () => ({
  useFocusEffect: (callback: () => any) => callback(), 
  NavigationContext: {
    Provider: ({ children }: { children: React.ReactNode }) => children,
  },
}));
