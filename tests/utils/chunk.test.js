import { describe, it, expect } from 'vitest';
import { chunk } from '../../src/utils/chunk.js';

describe('chunk', () => {
  it('splits an array into groups of the given size', () => {
    expect(chunk([1, 2, 3, 4], 2)).toEqual([[1, 2], [3, 4]]);
  });

  it('puts the remainder in a smaller final chunk', () => {
    expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
  });

  it('returns an empty array for an empty input', () => {
    expect(chunk([], 3)).toEqual([]);
  });

  it('returns a single chunk when size exceeds the length', () => {
    expect(chunk([1, 2, 3], 10)).toEqual([[1, 2, 3]]);
  });

  it('returns a single chunk when size equals the length', () => {
    expect(chunk([1, 2, 3], 3)).toEqual([[1, 2, 3]]);
  });

  it('supports size 1', () => {
    expect(chunk(['a', 'b', 'c'], 1)).toEqual([['a'], ['b'], ['c']]);
  });

  it('does not mutate the input and returns new arrays', () => {
    const input = [1, 2, 3];
    const result = chunk(input, 2);
    expect(input).toEqual([1, 2, 3]);
    result[0].push(99);
    expect(input).toEqual([1, 2, 3]);
  });

  it('preserves element references', () => {
    const a = { id: 1 };
    const b = { id: 2 };
    const [[first, second]] = chunk([a, b], 2);
    expect(first).toBe(a);
    expect(second).toBe(b);
  });

  it.each([
    ['null', null],
    ['undefined', undefined],
    ['a string', 'abc'],
    ['an object', { length: 2 }],
    ['a number', 5],
  ])('throws TypeError when items is %s', (_label, value) => {
    expect(() => chunk(value, 2)).toThrow(TypeError);
    expect(() => chunk(value, 2)).toThrow('items must be an array');
  });

  it.each([
    ['zero', 0],
    ['negative', -1],
    ['a non-integer', 1.5],
    ['NaN', NaN],
    ['Infinity', Infinity],
    ['a numeric string', '2'],
    ['null', null],
    ['undefined', undefined],
  ])('throws RangeError when size is %s', (_label, size) => {
    expect(() => chunk([1, 2, 3], size)).toThrow(RangeError);
    expect(() => chunk([1, 2, 3], size)).toThrow('size must be a positive integer');
  });

  it('validates items before size', () => {
    expect(() => chunk('nope', 0)).toThrow(TypeError);
  });
});
