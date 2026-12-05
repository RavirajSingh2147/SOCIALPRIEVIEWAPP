export const PLATFORMS = [
  {
    key: 'instagram',
    label: 'Instagram',
    group: 'Photo',
    frame: 'browser',
    accent: '#E1306C',
    nameLimit: 30,
    usernameLimit: 30,
    bioLimit: 150,
    hasFeed: true,
    hasHighlights: true
  },
  {
    key: 'tiktok',
    label: 'TikTok',
    group: 'Video',
    frame: 'browser',
    accent: '#25F4EE',
    nameLimit: 30,
    usernameLimit: 24,
    bioLimit: 80,
    hasFeed: true
  },
  {
    key: 'x',
    label: 'X',
    group: 'Text',
    frame: 'browser',
    accent: '#1D9BF0',
    nameLimit: 50,
    usernameLimit: 15,
    bioLimit: 160
  },
  {
    key: 'threads',
    label: 'Threads',
    group: 'Text',
    frame: 'browser',
    accent: '#E7E9EF',
    nameLimit: 30,
    usernameLimit: 30,
    bioLimit: 150
  },
  {
    key: 'facebook',
    label: 'Facebook',
    group: 'Profile',
    frame: 'browser',
    accent: '#1877F2',
    nameLimit: 50,
    usernameLimit: 30,
    bioLimit: 101
  },
  {
    key: 'facebook-page',
    label: 'Facebook Page',
    group: 'Profile',
    frame: 'browser',
    accent: '#1877F2',
    nameLimit: 75,
    usernameLimit: 30,
    bioLimit: 255
  },
  {
    key: 'linkedin',
    label: 'LinkedIn',
    group: 'Professional',
    frame: 'browser',
    accent: '#0A66C2',
    nameLimit: 50,
    usernameLimit: 30,
    bioLimit: 220,
    hasAbout: true,
    hasFeatured: true
  },
  {
    key: 'linkedin-company',
    label: 'LinkedIn Company',
    group: 'Professional',
    frame: 'browser',
    accent: '#0A66C2',
    nameLimit: 100,
    usernameLimit: 30,
    bioLimit: 120
  },
  {
    key: 'youtube',
    label: 'YouTube',
    group: 'Video',
    frame: 'browser',
    accent: '#FF0000',
    nameLimit: 30,
    usernameLimit: 30,
    bioLimit: 1000,
    hasThumbnails: true
  }
]

export const DEFAULT_ENABLED = PLATFORMS.map(p => p.key)
