export interface CTALink {
    label: string;
    href: string;
}
export interface SocialLink extends CTALink {
    platform: string;
}
export interface SiteConfig {
    name: string;
    shortName: string;
    wordmark: string;
    tagline: string;
    description: string;
    email: string;
    phone: string;
    address: string;
    url: string;
    socials: SocialLink[];
    copyrightName: string;
}
export interface NavigationItem extends CTALink {
    children?: NavigationItem[];
}
export interface SectionHeading {
    eyebrow: string;
    title: string;
    description?: string;
}
export interface ExpertiseItem {
    id: string;
    title: string;
    summary: string;
    description: string;
    topics: string[];
    draft: boolean;
}
export interface Insight {
    id: string;
    title: string;
    topic: string;
    summary: string;
    readingTime: string;
    draft: boolean;
}
export interface ContactFields {
    name: string;
    company: string;
    email: string;
    phone: string;
    interest: string;
    message: string;
}
