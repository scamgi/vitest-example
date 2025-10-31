// src/math.test.js
import { describe, expect, it } from 'vitest';
import { add } from './math';

// Group related tests together
describe('add function', () => {
  // Define an individual test case
  it('should correctly add two positive numbers', () => {
    // Assert that the function output matches the expected value
    expect(add(1, 2)).toBe(3);
  });

  it('should handle zero correctly', () => {
    expect(add(5, 0)).toBe(5);
  });
});