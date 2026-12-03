/* eslint-disable @next/next/no-img-element -- static photos are pre-sized */
import Link from 'next/link';
import { CourseCard } from '@/components/CourseCard';
import { discordEnabled, getSession } from '@/lib/auth';
import { verificationRule } from '@/lib/community';
import { courseCards } from '@/lib/courses';
import { getLeaf } from '@/lib/leaf';
import { libraryPhotos } from '@/lib/photos';
import { getProgress } from '@/lib/progress';
import { suggestionsFor } from '@/lib/suggestions';

// One photo per course: a red oak in fall, an artist's conk and a pumpkinseed.
const HERO = [
  { key: 'lib:Or/7.jpg', label: 'Tree ID' },
  { src: '/quizzes/defects/31.webp', label: 'Defects', className: 'hero-defect' },
  { src: '/quizzes/fish/03.webp', label: 'Fish', className: 'hero-fish' },
];

const STEPS = [
  { title: 'Pick a course', body: 'Each one is built from the course material.' },
  { title: 'Study the guide', body: 'Field guides, flashcards and worked examples.' },
  { title: 'Practise', body: 'What you miss comes back more often, and every answer explains why.' },
  { title: 'Check your progress', body: 'See your accuracy, mix-ups and what to study next.' },
];

export default async function Home(props: PageProps<'/'>) {
  const { deleted } = await props.searchParams;
  const session = await getSession();
  const [leaf, photos, courses, progress] = await Promise.all([
    getLeaf(),
    libraryPhotos(),
    courseCards(session?.user.id),
    session ? getProgress(session.user.id) : null,
  ]);
  const tip = progress && progress.total > 0 ? suggestionsFor(leaf, progress)[0] : null;
  const hero = HERO.map((h) => ({ ...h, src: h.key ? photos.find((p) => p.key === h.key)?.url : h.src })).filter((h) => h.src);

  return (
    <div className="stack" style={{ gap: '2.5rem' }}>
      {deleted && <div className="notice">Your account and all its data have been deleted.</div>}
      <section className="hero">
        <div className="stack">
          <p className="eyebrow">Study tools for forestry students</p>
          <h1>Your field kit for forestry school.</h1>
          <p className="lead">
            Photo quizzes, flashcards and practice tests for your courses, all in one place. The quizzes adapt to
            what you get wrong.
          </p>
          <div className="row">
            <Link href="/courses" className="btn btn-primary">Browse courses</Link>
            {session ? (
              <Link href="/progress" className="btn">See my progress</Link>
            ) : (
              <Link href="/quiz" className="btn">Start with tree ID — no account needed</Link>
            )}
          </div>
        </div>
        <div className="hero-photos" aria-hidden>
          {hero.map((h) => (
            <figure className="hero-tile" key={h.label}>
              <div className={`photo ${h.className ?? ''}`}><img src={h.src} alt="" /></div>
              <figcaption>{h.label}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {session && tip && (
        <section className="card suggestion">
          <p className="eyebrow">{session.user.isAnonymous ? 'Tree ID: your next step' : `Tree ID: your next step, ${session.user.name}`}</p>
          <h3>{tip.title}</h3>
          <p className="muted">{tip.body}</p>
          {tip.href && <Link href={tip.href} className="btn btn-sm">{tip.cta}</Link>}
        </section>
      )}

      <section className="stack">
        <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <p className="eyebrow">Courses</p>
            <h2 style={{ margin: 0 }}>What&apos;s in the kit</h2>
          </div>
          <Link href="/courses" className="btn btn-sm btn-ghost">All courses →</Link>
        </div>
        <div className="grid grid-2">
          {courses.map((c) => <CourseCard key={c.id} course={c} />)}
        </div>
      </section>

      <section className="home-info">
        <div className="card stack">
          <p className="eyebrow" style={{ margin: 0 }}>How it works</p>
          <ol className="steps-compact">
            {STEPS.map((step) => (
              <li key={step.title}><strong>{step.title}.</strong> <span className="muted">{step.body}</span></li>
            ))}
          </ol>
          <p className="small muted" style={{ margin: 0 }}>
            Anyone can <Link href="/community">upload a leaf photo</Link>; once verified {verificationRule()}, it joins
            everyone&apos;s tree ID questions.
          </p>
        </div>
        <div className="card stack">
          <p className="eyebrow" style={{ margin: 0 }}>Guest or account?</p>
          {session && !session.user.isAnonymous ? (
            <p style={{ margin: 0 }}>You&apos;re signed in as <strong>{session.user.name}</strong>. Your progress is saved to your account on every device.</p>
          ) : (
            <>
              <p style={{ margin: 0 }}>
                Everything works without an account. As a guest, progress is saved in this browser for 30 days after
                your last visit. An account keeps it for good, on every device
                {discordEnabled ? ' (email and password, or Discord)' : ''}, and anything you did as a guest moves over.
              </p>
              <div className="row">
                <Link href="/sign-up" className="btn btn-primary btn-sm">Create a free account</Link>
                <Link href="/sign-in" className="btn btn-sm">Sign in</Link>
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
