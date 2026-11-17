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
  note: 'Illustrative inventory for design review. Actual instruments, specifications and availability will be confirmed with the team.',
  searchLabel: 'Search apparatus',
  searchPlaceholder: 'Try “chromatography” or “HPLC”…',
  categoryLabel: 'Filter by technique',
  all: 'All techniques',
  loading: 'Opening the instrument index…',
  resultLabel: 'sample entries',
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
  { id: 'AV-001', name: 'HPLC system', category: 'Chromatography', summary: 'Liquid-phase separation', description: 'Sample catalogue entry for a high-performance liquid chromatography system. Manufacturer, detector configuration and technical specifications can be added to the verified record.', topics: ['HPLC', 'Separation', 'Impurity profiling'] },
  { id: 'AV-002', name: 'UHPLC system', category: 'Chromatography', summary: 'High-pressure liquid chromatography', description: 'Sample entry for an ultra-high-performance liquid chromatography system. Column compatibility, detector options and operating specifications are pending inventory confirmation.', topics: ['UHPLC', 'Liquid chromatography'] },
  { id: 'AV-003', name: 'Gas chromatograph', category: 'Chromatography', summary: 'Gas-phase separation', description: 'Sample gas chromatography entry. Inlet, detector and sampling configuration belong in the final instrument record.', topics: ['GC', 'Separation'] },
  { id: 'AV-004', name: 'LC–MS system', category: 'Mass spectrometry', summary: 'Liquid chromatography–mass spectrometry', description: 'Sample instrument record for an LC–MS configuration. The actual analyser, ionisation options and service scope will be added from the approved inventory.', topics: ['LC-MS', 'Mass analysis'] },
  { id: 'AV-005', name: 'GC–MS system', category: 'Mass spectrometry', summary: 'Gas chromatography–mass spectrometry', description: 'Sample record for a GC–MS system. Model, analyser configuration and available sampling accessories remain to be confirmed.', topics: ['GC-MS', 'Mass analysis'] },
  { id: 'AV-006', name: 'UV–visible spectrophotometer', category: 'Spectroscopy', summary: 'Optical absorption measurements', description: 'Sample entry for a UV–visible spectrophotometer. Wavelength range, cell accessories and instrument details can be specified in the verified catalogue.', topics: ['UV', 'Visible', 'Optical analysis'] },
  { id: 'AV-007', name: 'FTIR spectrometer', category: 'Spectroscopy', summary: 'Infrared spectroscopy', description: 'Sample FTIR record. Sampling accessories, spectral range and manufacturer details will come from the final instrument inventory.', topics: ['FTIR', 'Infrared'] },
  { id: 'AV-008', name: 'Fluorescence spectrometer', category: 'Spectroscopy', summary: 'Fluorescence measurements', description: 'Sample spectroscopy record. Excitation and emission ranges, accessories and specifications are to be confirmed.', topics: ['Fluorescence', 'Optical analysis'] },
  { id: 'AV-009', name: 'Analytical balance', category: 'Sample preparation', summary: 'Sample weighing', description: 'Sample balance record. Capacity, readability and installation details can be included once the inventory is supplied.', topics: ['Weighing', 'Preparation'] },
  { id: 'AV-010', name: 'Laboratory centrifuge', category: 'Sample preparation', summary: 'Sample separation and preparation', description: 'Sample centrifuge entry. Rotor configuration, capacity and operating specifications require inventory confirmation.', topics: ['Centrifugation', 'Preparation'] },
  { id: 'AV-011', name: 'Ultrasonic bath', category: 'Sample preparation', summary: 'Ultrasonic sample preparation', description: 'Sample apparatus record. Bath capacity, frequency and temperature controls can be recorded with the actual unit details.', topics: ['Sonication', 'Preparation'] },
  { id: 'AV-012', name: 'Solid-phase extraction unit', category: 'Sample preparation', summary: 'Sample extraction and clean-up', description: 'Sample extraction apparatus entry. Manifold configuration, accessories and compatibility should be added from the approved equipment list.', topics: ['SPE', 'Extraction', 'Preparation'] },
];
