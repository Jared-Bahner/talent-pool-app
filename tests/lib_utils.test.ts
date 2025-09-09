import { describe, it, expect } from 'vitest';
import { cn, formatCurrency } from '@/lib/utils';

describe('utils', () => {
  it('cn joins classes', () => {
    expect(cn('a', false && 'b', 'c')).toBe('a c');
  });
  it('formatCurrency formats USD by default', () => {
    expect(formatCurrency(12.5)).toContain('$');
  });
});


