import { describe, expect, it } from 'vitest';
import { quoteFor } from '../../../lib/pricing';
import { describeQuote, recommendedNote } from './quote-copy';

const quote = quoteFor('PROFESSIONAL', 'TIER_1', 'PORTRAIT', 2);

describe('describeQuote (ADR-0023)', () => {
  it('photos: the exact total with GST and delivered photos', () => {
    expect(describeQuote('PHOTO', quote, 'PROFESSIONAL')).toEqual({
      label: 'You pay',
      price: '₹10,030',
      lines: ['₹8,500 + ₹1,530 GST, 120 delivered photos'],
      priced: true,
    });
  });

  it('photos + video: the photo price, then the tier video rate, reels and raw footage (ADR-0034)', () => {
    const copy = describeQuote('BOTH', quote, 'PROFESSIONAL');
    expect(copy.label).toBe('Photos');
    expect(copy.price).toBe('₹10,030');
    expect(copy.lines).toEqual([
      '₹8,500 + ₹1,530 GST, 120 delivered photos',
      '+ videographer ₹5,000/hr + GST, priced in the app before you pay',
      'Reels ₹3,000 each, or ₹2,000 each from 5 reels; raw footage ₹1,000 a booking',
    ]);
  });

  it.each([
    ['BASIC', '₹2,000/hr'],
    ['SEMI_PRO', '₹3,000/hr'],
    ['EXPERT', '₹5,000/hr'],
  ] as const)('offers video on %s at %s', (tier, rate) => {
    const copy = describeQuote('BOTH', quoteFor(tier, 'TIER_1', 'PORTRAIT', 2), tier);
    expect(copy.lines[1]).toContain(rate);
  });
});

describe('recommendedNote', () => {
  const basic = { code: 'BASIC', label: 'Basic' } as const;
  const professional = { code: 'PROFESSIONAL', label: 'Professional' } as const;

  it('names the recommended tier in words', () => {
    const realEstate = { label: 'Real Estate', recommended: 'PROFESSIONAL' } as const;
    expect(recommendedNote(realEstate, [basic, professional])).toBe(
      'Recommended for real estate shoots: Professional',
    );
  });

  it('says nothing when the tier is not on offer', () => {
    const food = { label: 'Food', recommended: 'BASIC' } as const;
    expect(recommendedNote(food, [professional])).toBeUndefined();
  });
});
