// Uncomment the code below and write your tests
import { simpleCalculator, Action } from './index';

const testCases = [
  { a: 1, b: 2, action: Action.Add, expected: 3 },
  { a: 2, b: 2, action: Action.Add, expected: 4 },
  { a: 3, b: 2, action: Action.Add, expected: 5 },

  { a: 6, b: 2, action: Action.Divide, expected: 3 },
  { a: 10, b: 2, action: Action.Divide, expected: 5 },
  { a: 2, b: 0, action: Action.Divide, expected: Infinity },

  { a: 2, b: 3, action: Action.Exponentiate, expected: 8 },
  { a: 2, b: 2, action: Action.Exponentiate, expected: 4 },
  { a: 3, b: 2, action: Action.Exponentiate, expected: 9 },

  { a: 1, b: 2, action: Action.Multiply, expected: 2 },
  { a: 2, b: 2, action: Action.Multiply, expected: 4 },
  { a: 10, b: 2, action: Action.Multiply, expected: 20 },

  { a: 10, b: 2, action: Action.Subtract, expected: 8 },
  { a: 8, b: 2, action: Action.Subtract, expected: 6 },
  { a: 3, b: 2, action: Action.Subtract, expected: 1 },

  { a: 1, b: 'abc', action: '', expected: null },
  { a: 2, b: 'abv', action: Action.Subtract, expected: null },
  { a: 3, b: 2, action: '$', expected: null },
];

describe('simpleCalculator', () => {
  // This test case is just to run this test suite, remove it when you write your own tests
  test('should blah-blah', () => {
    expect(true).toBe(true);
  });
  // Consider to use Jest table tests API to test all cases above
  test.each(testCases)(
    'should return calculation matching with $expected',
    ({ a, b, action, expected }) => {
      const result = simpleCalculator({ a, b, action });
      expect(result).toBe(expected);
    },
  );
});
