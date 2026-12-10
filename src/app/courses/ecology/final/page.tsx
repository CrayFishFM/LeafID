import Link from 'next/link';
import { CheckNotice } from '@/components/study/CheckNotice';
import { ShadeTable } from '@/components/study/ShadeTable';
import { StudyGuideTabs } from '@/components/study/StudyGuideTabs';
import { ECOLOGY_FINAL } from '@/data/study/ecology-final';

export const metadata = { title: 'Ecology final test review' };

export default function EcologyFinalPage() {
  const guide = ECOLOGY_FINAL;
  return (
    <div className="stack" style={{ gap: '1.5rem' }}>
      <div>
        <p className="eyebrow"><Link href="/courses">Courses</Link> · Ecology</p>
        <h1>Final test review</h1>
        <p className="muted" style={{ margin: 0 }}>
          All 38 review questions, from five lectures: site and tree associations, CODIT, crowns, branches and leaves,
          natural disturbances, and harvesting and renewing a forest. For forest regions, tree physiology and succession, see
          the <Link href="/courses/ecology">midterm review</Link>.
        </p>
        <CheckNotice guide={guide} />
      </div>
      <StudyGuideTabs
        guide={guide}
        extra={[{ id: 'shade', label: 'Shade tolerance table', content: <ShadeTable /> }]}
      />
    </div>
  );
}
