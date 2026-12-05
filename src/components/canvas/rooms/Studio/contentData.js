/**
 * Studio Content Data (social profiles)
 *
 * Each item is shown on a monitor in the rotating tower. Clicking one opens a card with a link.
 * Platforms: 'instagram', 'facebook', 'x', 'github', 'linkedin' (add more in PLATFORM_CONFIG).
 */

export const PLATFORM_CONFIG = {
    instagram: { color: '#E1306C', accentColor: '#C13584', icon: '📷', label: 'Instagram', shape: 'phone' },
    facebook: { color: '#1877F2', accentColor: '#0e5fcc', icon: 'f', label: 'Facebook', shape: 'phone' },
    x: { color: '#000000', accentColor: '#14171A', icon: '𝕏', label: 'X', shape: 'monitor' },
    github: { color: '#24292f', accentColor: '#0d1117', icon: '</>', label: 'GitHub', shape: 'monitor' },
    linkedin: { color: '#0077B5', accentColor: '#005E93', icon: 'in', label: 'LinkedIn', shape: 'monitor' },
};

const social = (id, platform, title, url, description) => ({
    id, platform, title, url, description,
    date: 'Social profile',
    frontTexture: `/textures/studio/social_${platform}.webp`,
    paintedFrontTexture: `/textures/studio/social_${platform}_painted.webp`,
});

export const CONTENT_DATA = [
    social('social-instagram', 'instagram', 'Instagram', 'https://www.instagram.com/_ahsami1_', 'Follow me on Instagram: @_ahsami1_'),
    social('social-facebook', 'facebook', 'Facebook', 'https://www.facebook.com/amithsami110', 'Find me on Facebook.'),
    social('social-x', 'x', 'X', 'https://x.com/amitsami110', 'Follow me on X: @amitsami110'),
    social('social-github', 'github', 'GitHub', 'https://github.com/amitsami', 'My projects and open-source work live on GitHub.'),
    social('social-linkedin', 'linkedin', 'LinkedIn', 'https://www.linkedin.com/in/amit-hasan-sami-5128bb2a1', 'Connect with me on LinkedIn.'),
];

// Helper to get content by platform
export const getContentByPlatform = (platform) => {
    if (platform === 'all') return CONTENT_DATA;
    return CONTENT_DATA.filter(item => item.platform === platform);
};

// All items share the same date, so "latest" is simply the first one
export const getLatestContent = () => CONTENT_DATA[0];
