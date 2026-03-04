import React from 'react';
import { render } from '@testing-library/react-native';
import { ClockHand } from './ClockHand';
import colors from '../../constants/colors';

describe('ClockHand', () => {
  it('renders with given angle, length, width and color', () => {
    const { toJSON } = render(
      <ClockHand angle={90} length={50} width={2} color={colors.background} />
    );
    expect(toJSON()).toBeTruthy();
  });
});
