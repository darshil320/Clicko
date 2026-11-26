import type { ShootMedia } from '../../../content/moments';
import type { BookableTier } from '../../../content/rate-card';
import { VIDEO_EXTRAS_LINE, videoRatePerHour } from '../../../content/video';
import type { Quote } from '../../../lib/pricing';
import type { PickerCategory, PickerTier } from './types';

export interface QuoteCopy {
  readonly label: string;
  /** A rupee total when `priced`; otherwise where the price will come from. */
  readonly price: string;
  readonly lines: readonly string[];
  readonly priced: boolean;
}

/** The videographer line for the chosen tier; ADR-0034 offers video on every tier. */
export const videographerLine = (tier: BookableTier): string =>
  `+ videographer ${videoRatePerHour(tier)} + GST, priced in the app before you pay`;

/**
 * What the picker says for each kind of shoot (ADR-0023, ADR-0034). Photo prices are exact from
 * the rate card; video is the videographer add-on, quoted by the tier's hourly rate with reels and
 * raw footage beside it, and priced in full in the app before payment.
 */
export function describeQuote(media: ShootMedia, quote: Quote, tier: BookableTier): QuoteCopy {
  const photoLine = `${quote.base} + ${quote.gst} GST, ${quote.frames} delivered photos`;
  if (media === 'BOTH') {
    return {
      label: 'Photos',
      price: quote.total,
      lines: [photoLine, videographerLine(tier), VIDEO_EXTRAS_LINE],
      priced: true,
    };
  }
  return { label: 'You pay', price: quote.total, lines: [photoLine], priced: true };
}

/**
 * The tier we recommend for a category, said in words under the tier control (DESIGN.md
 * §Accessibility: never meaning by colour alone).
 */
export function recommendedNote(
  category: Pick<PickerCategory, 'label' | 'recommended'>,
  tiers: readonly Pick<PickerTier, 'code' | 'label'>[],
): string | undefined {
  const tier = tiers.find((t) => t.code === category.recommended);
  return tier ? `Recommended for ${category.label.toLowerCase()} shoots: ${tier.label}` : undefined;
}
