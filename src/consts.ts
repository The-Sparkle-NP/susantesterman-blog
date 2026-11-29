// Site-wide constants. Change the title/description/url here whenever you rebrand.

export const SITE_TITLE = 'Susan Testerman';
export const SITE_DESCRIPTION =
	'Perimenopause, skincare, and honest wellness for women 40+ from a Nurse Practitioner in Kansas City.';

// Short tagline used on the homepage hero.
export const SITE_TAGLINE = 'Perimenopause. Skincare. Honest wellness.';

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
// Labels are Pinterest-search phrases, slugs stay unchanged (don't break URLs).
export const CATEGORIES = [
	{ slug: 'wellness', label: 'Perimenopause', description: 'What your 30s and 40s actually feel like.' },
	{ slug: 'beauty', label: 'Skincare 40+', description: 'Honest routines, no $400 serums.' },
	{ slug: 'aesthetics', label: 'Botox + fillers', description: 'The injector take, no brochure voice.' },
	{ slug: 'lifestyle', label: 'Honest wellness', description: 'The quiet daily stuff that actually works.' },
] as const;

// Creator-handle social links (sidebar icons on homepage).
export const SOCIALS = {
	instagram: 'https://instagram.com/the.sparkle.np',
	pinterest: 'https://pinterest.com/thesparklenp',
	tiktok: 'https://tiktok.com/@susanlynn21',
} as const;

export type CategorySlug = (typeof CATEGORIES)[number]['slug'];
