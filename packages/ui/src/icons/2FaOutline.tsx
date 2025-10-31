import * as React from 'react';

import { Icon, IconProps } from '@/components/base';
import Svg, { Path } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';

const SVGIcon = (props: SvgProps) => (
  <Svg width={24} height={24} fill="none" viewBox="0 0 25 24" {...props}>
    <Path
      fill="currentColor"
      fillRule="evenodd"
      d="M9.75 3.5c0-.69.56-1.25 1.25-1.25h9c.69 0 1.25.56 1.25 1.25v17c0 .69-.56 1.25-1.25 1.25H5c-.69 0-1.25-.56-1.25-1.25v-7.451c0-.677.539-1.23 1.215-1.25l.855-.023a6 6 0 0 1-.069-.49c-.045-.484-.028-1.033.197-1.543.501-1.138 1.759-1.592 3.654-1.492l.148.01zm1.5 5.244c.61.417.9 1.045.984 1.7.056.433.024.89-.05 1.33l1.018.026a1.25 1.25 0 0 1 1.217 1.228l.126 7.222h5.205V3.75h-8.5zm1.795 11.506-.122-6.956-1.683-.044H6.76l-1.51.042v6.958zm-5.702-8.5h3.32c.088-.423.123-.804.083-1.116-.05-.39-.2-.615-.53-.75a2.1 2.1 0 0 0-.693-.135c-1.735-.091-2.098.362-2.202.599-.079.178-.11.434-.076.796q.029.289.098.606m5.978-6.938a.75.75 0 0 1 .75-.75h2.708a.75.75 0 0 1 0 1.5H14.07a.75.75 0 0 1-.75-.75Z"
      clipRule="evenodd"
    />
    <Path
      fill="currentColor"
      fillRule="evenodd"
      d="M6.75 17a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 0 1.5h-3a.75.75 0 0 1-.75-.75"
      clipRule="evenodd"
    />
  </Svg>
);
export const Icon2FaOutline = (props: Omit<IconProps, 'Icon'>) => {
  return <Icon {...props} color={props.color} Icon={SVGIcon} />;
};
