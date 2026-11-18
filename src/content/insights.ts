import type { Insight, SectionHeading } from '@/types/content';
export const insightsPage: SectionHeading = { eyebrow: 'KNOWLEDGE & RESEARCH', title: 'Explore impurity science, one question at a time.', description: 'Explore questions, terminology and perspectives in pharmaceutical impurity science.' };
export const insightsUI = { all: 'All topics', search: 'Search insights', placeholder: 'Search by topic or title...', empty: 'No topics match your search.', reset: 'Clear filters', cta: 'Explore All Insights', artLabel: 'PERSPECTIVES', featured: 'FEATURED PERSPECTIVE', open: 'Explore this topic', close: 'Close outline', };
export const insights: Insight[] = [
    { id: 'understanding', title: 'Understanding Pharmaceutical Impurities: A Practical Introduction', topic: 'Impurity fundamentals', summary: 'An introduction to the questions, terminology and context behind impurity investigations.', readingTime: '6 min read' },
    { id: 'degradation', title: 'What Are Degradation Products in Pharmaceutical Formulations?', topic: 'Degradation', summary: 'Explore how to frame questions about degradation-related observations.', readingTime: '4 min read' },
    { id: 'nitrosamines', title: 'An Introduction to Nitrosamine-Related Impurity Questions', topic: 'Nitrosamines', summary: 'A starting point for focused research questions and technical conversations.', readingTime: '5 min read' },
];
