import { describe, it, expect } from 'vitest';
import { maskEmail } from '../../src/utils/maskEmail.js';

describe('maskEmail', () => {
  it('masks the middle of a normal local part', () => {
    expect(maskEmail('kunal@example.com')).toBe('k***l@example.com');
  });

  it('uses a fixed three asterisks regardless of local part length', () => {
    expect(maskEmail('abc@example.com')).toBe('a***c@example.com');
    expect(maskEmail('abcdefghijklmnopqrstuvwxyz@example.com')).toBe('a***z@example.com');
  });

  it('does not leak the middle characters of the local part', () => {
    const masked = maskEmail('secretname@example.com');
    expect(masked).toBe('s***e@example.com');
    expect(masked).not.toContain('ecretnam');
  });

  it('keeps the domain intact, including subdomains', () => {
    expect(maskEmail('john@mail.sub.example.co.uk')).toBe('j***n@mail.sub.example.co.uk');
  });

  it('preserves case', () => {
    expect(maskEmail('Alice@Example.COM')).toBe('A***e@Example.COM');
  });

  it('handles a two-character local part', () => {
    expect(maskEmail('ab@example.com')).toBe('a*@example.com');
  });

  it('handles a one-character local part', () => {
    expect(maskEmail('a@example.com')).toBe('a*@example.com');
  });

  it('handles a three-character local part (shortest fully "long" case)', () => {
    expect(maskEmail('xyz@example.com')).toBe('x***z@example.com');
  });

  it('keeps special characters such as + and . at the ends or middle', () => {
    expect(maskEmail('first.last+tag@example.com')).toBe('f***g@example.com');
    expect(maskEmail('.dot.@example.com')).toBe('.***.@example.com');
  });

  it('returns an empty string when "@" is missing', () => {
    expect(maskEmail('kunal.example.com')).toBe('');
    expect(maskEmail('plainstring')).toBe('');
  });

  it('returns an empty string when the local part is empty', () => {
    expect(maskEmail('@example.com')).toBe('');
  });

  it('returns an empty string when the domain is empty', () => {
    expect(maskEmail('kunal@')).toBe('');
  });

  it('returns an empty string for just "@" or an empty string', () => {
    expect(maskEmail('@')).toBe('');
    expect(maskEmail('')).toBe('');
  });

  it('returns an empty string for null, undefined and non-string input without throwing', () => {
    expect(maskEmail(undefined)).toBe('');
    expect(maskEmail(null)).toBe('');
    expect(maskEmail(12345)).toBe('');
    expect(maskEmail({})).toBe('');
  });

  it('only uses the text before the second "@" as the domain (current behavior)', () => {
    // Documents existing behavior: anything after a second "@" is dropped.
    expect(maskEmail('ab@c@d.com')).toBe('a*@c');
  });
});
