import type { SectionHeading } from '@/types/content';

export type ApparatusCategory = 'Chromatography' | 'Spectroscopy' | 'Mass spectrometry' | 'Sample preparation';
export interface Apparatus {
  id: string;
  name: string;
  category: ApparatusCategory;
  summary: string;
  description: string;
  topics: string[];
}

export const apparatusPage: SectionHeading = {
  eyebrow: 'THE INSTRUMENT INDEX',
  title: 'A closer look at the tools of investigation.',
  description: 'Explore apparatus by technique, name or research question. A considered index for a growing scientific collection.',
};
export const apparatusContent = {
  preview: {
    eyebrow: 'APPARATUS & INSTRUMENTATION',
    title: 'The right question. The right instrument.',
    description: 'An organised view of the collection, from separation techniques to sample preparation. Find a starting point by technique, then discuss its relevance to your investigation.',
  },
  plannedCount: '600+',
  plannedLabel: 'apparatus planned for the collection',
  cta: { label: 'Explore the instrument index', href: '/apparatus' },

  searchLabel: 'Search apparatus',
  searchPlaceholder: 'Try “chromatography” or “HPLC”…',
  categoryLabel: 'Filter by technique',
  all: 'All techniques',
  loading: 'Opening the instrument index…',
  resultLabel: 'instruments',
  detail: 'Instrument overview',
  enquiry: 'Ask about this instrument',
  empty: 'No instruments match this search.',
  reset: 'Reset search',
  previous: 'Previous',
  next: 'Next',
  page: 'Page',
  of: 'of',
  columns: { instrument: 'Instrument', technique: 'Technique', overview: 'Overview' },
};

// Sample editorial records only. Replace with the verified inventory; do not generate fake stock.
export const apparatus: Apparatus[] = [
  { id: 'AV-001', name: 'HPLC system', category: 'Chromatography', summary: 'Liquid-phase separation', description: 'High-performance liquid chromatography separates components in a liquid mixture for analytical investigation.', topics: ['HPLC', 'Separation', 'Impurity profiling'] },
  { id: 'AV-002', name: 'UHPLC system', category: 'Chromatography', summary: 'High-pressure liquid chromatography', description: 'Ultra-high-performance liquid chromatography supports high-resolution separation of complex mixtures.', topics: ['UHPLC', 'Liquid chromatography'] },
  { id: 'AV-003', name: 'Gas chromatograph', category: 'Chromatography', summary: 'Gas-phase separation', description: 'Gas chromatography separates volatile components for analysis.', topics: ['GC', 'Separation'] },
  { id: 'AV-004', name: 'LC–MS system', category: 'Mass spectrometry', summary: 'Liquid chromatography–mass spectrometry', description: 'Liquid chromatography coupled with mass spectrometry combines separation with mass-based detection.', topics: ['LC-MS', 'Mass analysis'] },
  { id: 'AV-005', name: 'GC–MS system', category: 'Mass spectrometry', summary: 'Gas chromatography–mass spectrometry', description: 'Gas chromatography coupled with mass spectrometry combines volatile compound separation with mass-based detection.', topics: ['GC-MS', 'Mass analysis'] },
  { id: 'AV-006', name: 'UV–visible spectrophotometer', category: 'Spectroscopy', summary: 'Optical absorption measurements', description: 'UV–visible spectrophotometry measures light absorption across ultraviolet and visible wavelengths.', topics: ['UV', 'Visible', 'Optical analysis'] },
  { id: 'AV-007', name: 'FTIR spectrometer', category: 'Spectroscopy', summary: 'Infrared spectroscopy', description: 'Fourier-transform infrared spectroscopy examines infrared absorption to investigate molecular features.', topics: ['FTIR', 'Infrared'] },
  { id: 'AV-008', name: 'Fluorescence spectrometer', category: 'Spectroscopy', summary: 'Fluorescence measurements', description: 'Fluorescence spectroscopy measures light emitted after excitation.', topics: ['Fluorescence', 'Optical analysis'] },
  { id: 'AV-009', name: 'Analytical balance', category: 'Sample preparation', summary: 'Sample weighing', description: 'An analytical balance measures small quantities of material during laboratory preparation.', topics: ['Weighing', 'Preparation'] },
  { id: 'AV-010', name: 'Laboratory centrifuge', category: 'Sample preparation', summary: 'Sample separation and preparation', description: 'A laboratory centrifuge separates components using centrifugal force.', topics: ['Centrifugation', 'Preparation'] },
  { id: 'AV-011', name: 'Ultrasonic bath', category: 'Sample preparation', summary: 'Ultrasonic sample preparation', description: 'An ultrasonic bath uses sound waves to support mixing, dissolution and cleaning.', topics: ['Sonication', 'Preparation'] },
  { id: 'AV-012', name: 'Solid-phase extraction unit', category: 'Sample preparation', summary: 'Sample extraction and clean-up', description: 'Solid-phase extraction supports sample concentration and clean-up before analysis.', topics: ['SPE', 'Extraction', 'Preparation'] },
];
