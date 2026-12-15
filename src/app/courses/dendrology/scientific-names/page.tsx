import Link from 'next/link';
import { CheckNotice } from '@/components/study/CheckNotice';
import { StudyGuideTabs } from '@/components/study/StudyGuideTabs';
import { SCIENTIFIC_NAMES } from '@/data/study/scientific-names';

export const metadata = { title: 'Scientific names of Ontario trees' };

export default function ScientificNamesPage() {
  const guide = SCIENTIFIC_NAMES;
  return (
    <div className="stack" style={{ gap: '1.5rem' }}>
      <div>
        <p className="eyebrow"><Link href="/courses">Courses</Link> · Dendrology</p>
        <h1>Scientific names</h1>
        <p className="muted" style={{ margin: 0 }}>
          The principal tree species of Ontario, with their tree codes and what each name means. Pick one group at a
          time, just the trees on the leaf, conifer and bark ID quizzes, or the whole list.
        </p>
        <CheckNotice guide={guide} />
      </div>
      <StudyGuideTabs guide={guide} />
    </div>
  );
}
