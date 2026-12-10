import Link from 'next/link';
import { CheckNotice } from '@/components/study/CheckNotice';
import { CruiseLineDrill, ScaleDrill } from '@/components/study/ScaleDrills';
import { StudyGuideTabs } from '@/components/study/StudyGuideTabs';
import { UtmExplorer } from '@/components/study/UtmExplorer';
import { PLACES } from '@/data/study/remote-sensing';
import { REMOTE_SENSING_FINAL } from '@/data/study/remote-sensing-final';

export const metadata = { title: 'Remote Sensing final test review' };

export default function RemoteSensingFinalPage() {
  const guide = REMOTE_SENSING_FINAL;
  return (
    <div className="stack" style={{ gap: '1.5rem' }}>
      <div>
        <p className="eyebrow"><Link href="/courses">Courses</Link> · Remote Sensing</p>
        <h1>Final test review</h1>
        <p className="muted" style={{ margin: 0 }}>
          All 48 points on the final review: field plots, water and wetlands, landforms, human-made features, drones and
          LiDAR, and the midterm material that comes back. Photo ID has course images to name. For the rest of the midterm,
          see the <Link href="/courses/remote-sensing">midterm review</Link>.
        </p>
        <CheckNotice guide={guide} />
      </div>
      <StudyGuideTabs
        guide={guide}
        extra={[
          { id: 'scale', label: 'Scale & cruise lines', content: <div className="grid grid-2" style={{ alignItems: 'start' }}><ScaleDrill /><CruiseLineDrill /></div> },
          { id: 'utm', label: 'UTM zones', content: <UtmExplorer places={PLACES} /> },
        ]}
      />
    </div>
  );
}
