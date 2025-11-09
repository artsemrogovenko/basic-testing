// Uncomment the code below and write your tests
import { simpleCalculator, Action } from './index';

describe('simpleCalculator tests', () => {
  test('should add two numbers', () => {
    const add = { a: 1, b: 2, action: Action.Add };
    expect(simpleCalculator(add)).toBe(3);
  });

  test('should subtract two numbers', () => {
    const subtract = { a: 1, b: 2, action: Action.Subtract };
    expect(simpleCalculator(subtract)).toBe(-1);
  });

  test('should multiply two numbers', () => {
    const multiply = { a: 6, b: 2, action: Action.Multiply };
    expect(simpleCalculator(multiply)).toBe(12);
  });

  test('should divide two numbers', () => {
    const divide = { a: 6, b: 2, action: Action.Divide };
    expect(simpleCalculator(divide)).toBe(3);
  });

  test('should exponentiate two numbers', () => {
    const exponentiate = { a: 6, b: 2, action: Action.Exponentiate };
    expect(simpleCalculator(exponentiate)).toBe(36);
  });

  test('should return null for invalid action', () => {
    const invalid = { a: 6, b: 2, action: '%' };
    expect(simpleCalculator(invalid)).toBeNull();
  });

  test('should return null for invalid arguments', () => {
    const invalid = { a: 'abc', b: 2, action: 2 };
    expect(simpleCalculator(invalid)).toBeNull();
  });
});
