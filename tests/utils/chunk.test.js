import { describe, it, expect } from 'vitest';
import { chunk } from '../../src/utils/chunk.js';

describe('chunk', () => {
  it('splits evenly divisible arrays', () => {
    expect(chunk([1, 2, 3, 4], 2)).toEqual([[1, 2], [3, 4]]);
  });

  it('keeps a shorter final chunk when division is uneven', () => {
    expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
  });

  it('returns an empty array for an empty input', () => {
    expect(chunk([], 3)).toEqual([]);
  });

  it('returns a single chunk when size is larger than the array', () => {
    expect(chunk([1, 2, 3], 10)).toEqual([[1, 2, 3]]);
  });

  it('returns a single chunk when size equals the array length', () => {
    expect(chunk([1, 2, 3], 3)).toEqual([[1, 2, 3]]);
  });

  it('supports size 1', () => {
    expect(chunk(['a', 'b', 'c'], 1)).toEqual([['a'], ['b'], ['c']]);
  });

  it('does not mutate the input array', () => {
    const input = [1, 2, 3, 4, 5];
    const copy = [...input];
    const result = chunk(input, 2);
    expect(input).toEqual(copy);
    expect(input).toHaveLength(5);
    result[0].push(99);
    expect(input).toEqual(copy);
  });

  it('returns new arrays, not the input itself', () => {
    const input = [1, 2];
    const [first] = chunk(input, 5);
    expect(first).not.toBe(input);
  });

  it('throws TypeError for non-array items', () => {
    expect(() => chunk('abc', 2)).toThrow(TypeError);
    expect(() => chunk(null, 2)).toThrow(TypeError);
    expect(() => chunk(undefined, 2)).toThrow(TypeError);
    expect(() => chunk({ length: 2 }, 2)).toThrow(TypeError);
    expect(() => chunk(123, 2)).toThrow(TypeError);
  });

  it.each([0, -1, 1.5, '2', NaN, Infinity, null, undefined])(
    'throws RangeError for invalid size %s',
    (size) => {
      expect(() => chunk([1, 2, 3], size)).toThrow(RangeError);
    },
  );

  it('validates size even for an empty array', () => {
    expect(() => chunk([], 0)).toThrow(RangeError);
  });
});
