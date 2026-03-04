/**
 * Jest setup for React Native Testing Library
 */

jest.mock('@shopify/flash-list', () => {
  // Require inside the factory to avoid Jest's "out-of-scope variables" restriction
  const React = require('react');
  const { FlatList } = require('react-native');

  const FlashList = React.forwardRef((props, ref) =>
    React.createElement(FlatList, { ...props, ref }),
  );

  return { FlashList };
});

