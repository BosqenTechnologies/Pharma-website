import { pageVisuals } from '@/content/visuals';
import { insightsPage } from '@/content/insights';
import { PageHero } from '@/components/ui/primitives';
import { InsightsExplorer } from '@/components/sections/insights-explorer';
import { CollaborationCTA } from '@/components/sections/home-sections';
export default function Insights() { return <><PageHero data={insightsPage} image={pageVisuals.insights}/><section className="section"><div className="container"><InsightsExplorer /></div></section><CollaborationCTA /></>; }
