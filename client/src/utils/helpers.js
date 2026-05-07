export const COLLEGES = [
  'AVCOE',
  'JSPM',
  'PCCOE',
  'COEP',
  'MIT-WPU',
  'DY Patil',
];

export const CATEGORIES = [
  'Engineering',
  'Medical',
  'Arts',
  'Science',
  'Commerce',
  'Law',
  'Management',
  'Stationary',
  'Other',
];

export const CONDITIONS = ['New', 'Like New', 'Good', 'Fair'];

export const getConditionBadgeClass = (condition) => {
  switch (condition) {
    case 'New':
      return 'badge-new';
    case 'Like New':
      return 'badge-like-new';
    case 'Good':
      return 'badge-good';
    case 'Fair':
      return 'badge-fair';
    default:
      return 'badge';
  }
};

export const formatPrice = (price) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price);
};

export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

export const timeAgo = (date) => {
  const seconds = Math.floor((new Date() - new Date(date)) / 1000);
  const intervals = [
    { label: 'year', seconds: 31536000 },
    { label: 'month', seconds: 2592000 },
    { label: 'week', seconds: 604800 },
    { label: 'day', seconds: 86400 },
    { label: 'hour', seconds: 3600 },
    { label: 'minute', seconds: 60 },
  ];

  for (const interval of intervals) {
    const count = Math.floor(seconds / interval.seconds);
    if (count >= 1) {
      return `${count} ${interval.label}${count > 1 ? 's' : ''} ago`;
    }
  }
  return 'just now';
};

export const getDefaultAvatar = (name) => {
  const initials = name
    ?.split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
  return initials || '??';
};
