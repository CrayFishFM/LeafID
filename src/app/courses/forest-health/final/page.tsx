import Link from 'next/link';
import { CheckNotice } from '@/components/study/CheckNotice';
import { StudyGuideTabs } from '@/components/study/StudyGuideTabs';
import { FOREST_HEALTH_FINAL } from '@/data/study/forest-health-final';

export const metadata = { title: 'Forest Health final test review' };

export default function ForestHealthFinalPage() {
  const guide = FOREST_HEALTH_FINAL;
  return (
    <div className="stack" style={{ gap: '1.5rem' }}>
      <div>
        <p className="eyebrow"><Link href="/courses">Courses</Link> · Forest Health</p>
        <h1>Final test review</h1>
        <p className="muted" style={{ margin: 0 }}>
          Material from the midterm onwards: conifer defects, white pine blister rust, tree vigour and potential, forest
          insects, surveys and control, and invasive species. The test is multiple choice. To identify conifer defects
          from photos, use the <Link href="/quizzes/conifer-defects">conifer defect quiz</Link> and its{' '}
          <Link href="/quizzes/conifer-defects/study">study guide</Link>.
        </p>
        <CheckNotice guide={guide} />
      </div>
      <StudyGuideTabs guide={guide} />
    </div>
  );
}
