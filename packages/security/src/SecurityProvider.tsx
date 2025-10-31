import React, { FC, PropsWithChildren } from 'react';

import { useSecurityCheck } from './hooks';

let Component: React.ComponentType = () => null;

export const setSecurityFallbackComponent = (
  FallbackSecurityComponent: React.ComponentType,
) => {
  Component = FallbackSecurityComponent;
};

export const SecurityProvider: FC<PropsWithChildren> = ({ children }) => {
  const isSecure = useSecurityCheck();

  if (!isSecure) {
    return <Component />;
  }
  return children;
};
