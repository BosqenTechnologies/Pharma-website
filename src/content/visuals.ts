export interface EditorialImage {
  src: string;
  alt: string;
  caption: string;
  position?: string;
}
const preparation: EditorialImage = {
  src: '/images/research-pipette.png',
  alt: 'Illustrative close-up of laboratory sample preparation with a micropipette and vials',
  caption: 'Careful preparation. Considered questions.',
  position: '60% center',
};
const observation: EditorialImage = {
  src: '/images/research-vial.png',
  alt: 'Illustrative sample vial beside analytical laboratory equipment',
  caption: 'A closer look at the evidence.',
  position: '75% center',
};
const instrumentation: EditorialImage = {
  src: '/images/research-instrument.png',
  alt: 'Illustrative chromatography instrument with sample vials and precision tubing',
  caption: 'The tools behind an analytical question.',
  position: '65% center',
};
export const pageVisuals = {
  about: preparation,
  expertise: observation,
  insights: preparation,
  apparatus: instrumentation,
  contact: observation,
  aboutStory: { ...instrumentation, caption: 'A research mindset, grounded in the question.' },
  aboutCollaboration: { ...preparation, caption: 'Different perspectives. A shared investigation.' },
};
export const expertiseVisuals: Record<string, EditorialImage> = {
  identification: observation,
  profiling: instrumentation,
  'root-cause': preparation,
  degradation: { ...observation, position: '100% center' },
  nitrosamines: { ...preparation, position: '35% center' },
  recommendations: instrumentation,
};
export const insightVisuals: Record<string, EditorialImage> = {
  understanding: observation,
  degradation: preparation,
  nitrosamines: instrumentation,
};
export const visualCopy = {
  note: 'Illustrative imagery · Not photographs of company facilities',
  apparatus: {
    eyebrow: 'EXPLORE BY TECHNIQUE',
    title: 'Start with the analytical question.',
    description: 'Use the index to narrow a technique or an instrument, then discuss the configuration and information your investigation may need.',
    categories: ['Chromatography', 'Mass spectrometry', 'Spectroscopy', 'Sample preparation'],
  },
  contact: {
    title: 'A useful starting point',
    items: ['The observed impurity or analytical concern', 'The product context and information available', 'The technical question you want to explore'],
  },
};
