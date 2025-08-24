import { describe, expect, it } from 'vitest';
import { hello } from './index.ts';

describe('hello', () => {
  it('should return "Hello, John Doe!"', () => {
    expect(hello()).toBe('Hello, John Doe!');
  });
});
