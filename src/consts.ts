// Site-wide constants. Change the title/description/url here whenever you rebrand.

export const SITE_TITLE = 'Susan Testerman';
export const SITE_DESCRIPTION =
	'Susan Testerman on health, wellness, aesthetics, beauty, and lifestyle — a quiet journal written one Sunday at a time.';

// Short tagline used on the homepage hero.
export const SITE_TAGLINE = 'Slow reads for well-lived weeks.';

// The author's name shown in the footer and post bylines.
export const AUTHOR_NAME = 'Susan Testerman';

// Monogram shown in the header/footer brand circle.
export const BRAND_MONOGRAM = 'ST';

// Creator-handle subtitle shown under the site title in the header.
// Keeps continuity for Pinterest/IG visitors arriving from @the.sparkle.np.
export const BRAND_HANDLE = 'the sparkle np';

// Google AdSense publisher ID. Looks like "ca-pub-1234567890123456".
// Leave as an empty string until you're approved — the ad script won't load.
export const ADSENSE_PUBLISHER_ID = '';

// Google Analytics 4 Measurement ID (optional). Looks like "G-XXXXXXXXXX".
export const GA_MEASUREMENT_ID = '';

// The categories shown in the nav and used in post frontmatter.
export const CATEGORIES = [
	{ slug: 'wellness', label: 'Wellness', description: 'Habits, hormones, and quiet daily care.' },
	{ slug: 'beauty', label: 'Beauty', description: 'Skincare, makeup, and the small rituals.' },
	{ slug: 'aesthetics', label: 'Aesthetics', description: 'Treatments, tweaks, and the honest take.' },
	{ slug: 'lifestyle', label: 'Lifestyle', description: 'Home, travel, food, and the in-between days.' },
] as const;

export type CategorySlug = (typeof CATEGORIES)[number]['slug'];
