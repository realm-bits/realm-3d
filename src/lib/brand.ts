import { assetUrl } from '@/lib/realm'

/**
 * Lab logos in public/images/logos/.
 * - `full`: the complete lockup (symbol + wordmark), as supplied.
 * - `mark`: the same file cropped to the symbol only, for small placements like the header.
 */
const LOGOS = {
  logo1: {
    full: assetUrl('images/logos/logo1.svg'),
    mark: assetUrl('images/logos/logo1-mark.svg'),
  },
  logo2: {
    full: assetUrl('images/logos/logo2.svg'),
    mark: assetUrl('images/logos/logo2-mark.svg'),
  },
} as const

/** Switch the site's logo here ('logo1' | 'logo2'). */
export const ACTIVE_LOGO: keyof typeof LOGOS = 'logo1'

export const logo = LOGOS[ACTIVE_LOGO]
