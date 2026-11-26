import { formatRupees } from '../lib/money';
import {
  BOOKABLE_TIERS,
  type BookableTier,
  MAX_REELS,
  RAW_FOOTAGE_PAISE,
  REEL_BULK_PAISE,
  REEL_PAISE,
  REELS_BULK_FROM,
  VIDEOGRAPHER_FROM_PAISE,
  VIDEOGRAPHER_PER_HOUR_PAISE,
} from './rate-card';
import { TIERS } from './tiers';

/**
 * Every video price the site says (ADR-0034), built from the rate card so no component retypes a
 * number. GST is exclusive (OD-01), as for photos.
 */

const rupees = formatRupees;

/** "₹2,000/hr" for the booking's tier. */
export const videoRatePerHour = (tier: BookableTier): string =>
  `${rupees(VIDEOGRAPHER_PER_HOUR_PAISE[tier])}/hr`;

/** "₹2,000 an hour on Basic, ₹3,000 on Semi-Pro, ₹5,000 on Professional and Expert". */
function hourlyByTier(): string {
  const rates = [...new Set(BOOKABLE_TIERS.map((tier) => VIDEOGRAPHER_PER_HOUR_PAISE[tier]))];
  return rates
    .map((rate, i) => {
      const labels = BOOKABLE_TIERS.filter((t) => VIDEOGRAPHER_PER_HOUR_PAISE[t] === rate).map(
        (t) => TIERS[t].label,
      );
      return `${rupees(rate)}${i === 0 ? ' an hour' : ''} on ${labels.join(' and ')}`;
    })
    .join(', ');
}

/** "Reels ₹3,000 each, or ₹2,000 each from 5 reels" */
export const REELS_PRICE = `Reels ${rupees(REEL_PAISE)} each, or ${rupees(REEL_BULK_PAISE)} each from ${REELS_BULK_FROM} reels`;
export const RAW_FOOTAGE_PRICE = `raw footage ${rupees(RAW_FOOTAGE_PAISE)} a booking`;

/** The picker line under a photos + video quote. */
export const VIDEO_EXTRAS_LINE = `${REELS_PRICE}; ${RAW_FOOTAGE_PRICE}`;

/** Short form for leads and the footer. */
export const VIDEO_FROM = `a videographer add-on from ${rupees(VIDEOGRAPHER_FROM_PAISE)}/hr`;

/** The one full answer to "Do you shoot video?", on the home page and category pages. */
export const VIDEO_FAQ_ANSWER =
  `Yes, on every tier. Book the videographer add-on: a second person shooting video beside your ` +
  `photographer, ${hourlyByTier()}. ${REELS_PRICE}, up to ${MAX_REELS}; the raw footage is ` +
  `${rupees(RAW_FOOTAGE_PAISE)} a booking. Both need the videographer. Prices exclude GST and ` +
  `the app shows the full quote before you pay.`;
