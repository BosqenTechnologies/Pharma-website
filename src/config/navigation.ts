import type { NavigationItem, CTALink } from '@/types/content';
export const navigation: NavigationItem[] = [
    { label: 'Home', href: '/' }, { label: 'About', href: '/about' },
    { label: 'Expertise', href: '/expertise' }, { label: 'Apparatus', href: '/apparatus' }, { label: 'Insights', href: '/insights' },
    { label: 'Contact', href: '/contact' },
];
export const navigationCTA: CTALink = { label: 'Discuss a Challenge', href: '/contact' };
