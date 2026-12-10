import Link from 'next/link';
import { CheckNotice } from '@/components/study/CheckNotice';
import { FieldDrill } from '@/components/study/FieldDrills';
import { StudyGuideTabs } from '@/components/study/StudyGuideTabs';
import { UtmExplorer } from '@/components/study/UtmExplorer';
import { FOREST_ENVIRONMENT_FINAL } from '@/data/study/forest-environment-final';
import { PLACES } from '@/data/study/remote-sensing';

export const metadata = { title: 'Forest Environment final exam review' };

export default function ForestEnvironmentFinalPage() {
  const guide = FOREST_ENVIRONMENT_FINAL;
  return (
    <div className="stack" style={{ gap: '1.5rem' }}>
      <div>
        <p className="eyebrow"><Link href="/courses">Courses</Link> · Forest Environment</p>
        <h1>Final exam review</h1>
        <p className="muted" style={{ margin: 0 }}>
          Everything on the final review: prisms, azimuths and declination, UTM and OBMs, FRI, compass offsets, terrain and
          gradients, maps, property boundaries and the NTS, plus DBH and heights for the field test. The exam is about 50
          multiple choice questions from week 9 on, you can’t go back to a question, and an equation sheet is supplied. The
          review doesn’t cover everything, so study the PowerPoints too. Pacing, tools and tree aging are in
          the <Link href="/courses/forest-environment">midterm review</Link>.
        </p>
        <CheckNotice guide={guide} />
      </div>
      <StudyGuideTabs
        guide={guide}
        extra={[
          { id: 'compass', label: 'Compass math', content: <FieldDrill kind="compass" /> },
          { id: 'gradient', label: 'Gradient math', content: <FieldDrill kind="gradient" /> },
          { id: 'field', label: 'Field test math', content: <div className="grid grid-2" style={{ alignItems: 'start' }}><FieldDrill kind="prism" /><FieldDrill kind="trees" /></div> },
          { id: 'utm', label: 'UTM zones', content: <UtmExplorer places={PLACES} /> },
        ]}
      />
    </div>
  );
}
