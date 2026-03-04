import React from 'react';
import { render } from '@testing-library/react-native';
import { ClockFace } from './ClockFace';

describe('ClockFace', () => {
  it('renders 60 ticks and children', () => {
    const { toJSON } = render(
      <ClockFace size={200}>
        <></>
      </ClockFace>
    );
    const tree = toJSON();
    expect(tree).toBeTruthy();
    const countViews = (node: unknown): number => {
      if (!node || typeof node !== 'object') return 0;
      const n = node as { children?: unknown[] };
      return 1 + (Array.isArray(n.children) ? n.children.reduce((s, c) => s + countViews(c), 0) : 0);
    };
    expect(countViews(tree)).toBeGreaterThan(60);
  });
});
