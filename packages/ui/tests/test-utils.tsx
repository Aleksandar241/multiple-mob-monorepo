import React, {
  FC,
  JSXElementConstructor,
  PropsWithChildren,
  ReactElement,
} from 'react';

import { RenderOptions, render } from '@testing-library/react-native';

const Wrapper: FC<PropsWithChildren> = ({ children }) => {
  return <>{children}</>;
};

const customRender = (
  ui: ReactElement<any, string | JSXElementConstructor<any>>,
  options?: RenderOptions,
) => render(ui, { wrapper: Wrapper, ...options });

export * from '@testing-library/react-native';

export { customRender as render };
