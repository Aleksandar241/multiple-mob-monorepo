import React from 'react';

import { render } from 'test-utils';

import { Text } from './Text.view';

describe('Text', () => {
  it('should render the Text component', () => {
    const { getByTestId } = render(<Text testID="text" />);
    const component = getByTestId('text');
    expect(component).toBeDefined();
  });

  it('should render the Text with text', () => {
    const { getByText } = render(<Text text="common" />);
    const component = getByText('common');
    expect(component).toBeDefined();
  });

  it('should render the Text empty string if both children and text are not defined', () => {
    const { getByText } = render(<Text />);
    const component = getByText('');

    expect(component).toBeDefined();
  });
});
