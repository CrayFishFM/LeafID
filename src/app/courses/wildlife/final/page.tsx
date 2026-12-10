import Link from 'next/link';
import { CheckNotice } from '@/components/study/CheckNotice';
import { StudyGuideTabs } from '@/components/study/StudyGuideTabs';
import { WILDLIFE_FINAL } from '@/data/study/wildlife-final';

export const metadata = { title: 'Wildlife final test review' };

export default function WildlifeFinalPage() {
  const guide = WILDLIFE_FINAL;
  return (
    <div className="stack" style={{ gap: '1.5rem' }}>
      <div>
        <p className="eyebrow"><Link href="/courses">Courses</Link> · Wildlife</p>
        <h1>Final test review</h1>
        <p className="muted" style={{ margin: 0 }}>
          Every point on the final review: forest raptors, nests, owls and woodpeckers, songbirds and game birds, species at
          risk and invasives, deer, moose, fur bearers and tracking. Photo ID has the lecture pictures to name. For more photo
          practice, use the <Link href="/quizzes/raptors">forest raptor</Link>,{' '}
          <Link href="/quizzes/waterbirds">water bird</Link> and <Link href="/quizzes/herps">reptile &amp; amphibian</Link>{' '}
          quizzes; for the laws, AOCs and lakes, see the <Link href="/courses/wildlife">midterm review</Link>.
        </p>
        <CheckNotice guide={guide} />
      </div>
      <StudyGuideTabs guide={guide} />
    </div>
  );
}
