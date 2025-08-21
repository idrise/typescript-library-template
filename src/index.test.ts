import { describe, expect, it } from 'vitest';
import { hello } from './index.js';

describe('hello', () => {
  it('should return "Hello, world!"', () => {
    expect(hello()).toBe('Hello, world!');
  });
});
