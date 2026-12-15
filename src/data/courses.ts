/**
 * The courses the site is organised by. Each links to its quizzes and study material; a
 * quiz topic (src/data/topics) belongs to the course that lists it in `topics`.
 */
export interface CourseLink {
  label: string;
  href: string;
}

/** One unit of a course (a quiz topic or a review), with its practice and study links. */
export interface CourseUnit {
  name: string;
  links: CourseLink[];
}

export interface Course {
  id: string;
  title: string;
  /** A short line on what the course covers here. */
  subject: string;
  blurb: string;
  /** Quiz topic ids from src/data/topics. */
  topics?: string[];
  /** The main thing to do. */
  primary: CourseLink;
  /** Everything else, grouped by unit. */
  units?: CourseUnit[];
  /** A library leaf photo key for the card, for courses without quiz photos. */
  photo?: string;
}

const quiz = (name: string, id: string, extra: CourseLink[] = []): CourseUnit => ({
  name,
  links: [{ label: 'Practise', href: `/quizzes/${id}` }, ...extra, { label: 'Guide', href: `/quizzes/${id}/study` }],
});

export const COURSES: Course[] = [
  {
    id: 'dendrology',
    title: 'Dendrology',
    subject: 'Tree, conifer, twig & bark ID',
    blurb: 'The Ontario tree list by leaf, needle, cone, winter twig and bark, with a key for a leaf in hand and a scientific names test.',
    topics: ['conifers', 'twigs', 'bark'],
    primary: { label: 'Practise leaf ID', href: '/quiz' },
    units: [
      { name: 'Leaf ID', links: [{ label: 'Practise', href: '/quiz' }, { label: 'Field guide', href: '/learn' }, { label: 'Key', href: '/learn/key' }] },
      { name: 'Scientific names', links: [{ label: 'Practice test', href: '/courses/dendrology/scientific-names#test' }, { label: 'Flashcards', href: '/courses/dendrology/scientific-names#cards' }] },
      quiz('Conifers', 'conifers'),
      quiz('Twigs', 'twigs'),
      quiz('Bark', 'bark'),
    ],
  },
  {
    id: 'forest-health',
    title: 'Forest Health',
    subject: 'Defects, pests & test reviews',
    blurb: 'Identify and rate hardwood and conifer defects (AGS / UGS), plus the midterm and final test reviews.',
    topics: ['defects', 'conifer-defects'],
    primary: { label: 'Final test review', href: '/courses/forest-health/final' },
    units: [
      { name: 'Test reviews', links: [{ label: 'Final', href: '/courses/forest-health/final' }, { label: 'Midterm', href: '/courses/forest-health' }] },
      quiz('Hardwood defects', 'defects', [{ label: 'Rate only', href: '/quizzes/defects/grade' }]),
      quiz('Conifer defects & cavities', 'conifer-defects', [{ label: 'Rate only', href: '/quizzes/conifer-defects/grade' }]),
    ],
  },
  {
    id: 'wildlife',
    title: 'Wildlife',
    subject: 'Fish, birds, herps & reviews',
    blurb: 'Ontario fish, water birds, reptiles and amphibians and forest raptors by photo, plus midterm and final reviews.',
    topics: ['fish', 'waterbirds', 'herps', 'raptors'],
    primary: { label: 'Final test review', href: '/courses/wildlife/final' },
    units: [
      { name: 'Test reviews', links: [{ label: 'Final', href: '/courses/wildlife/final' }, { label: 'Midterm', href: '/courses/wildlife' }] },
      quiz('Fish', 'fish'),
      quiz('Water birds', 'waterbirds', [{ label: 'Duck pairs', href: '/quizzes/waterbirds/pairs' }]),
      quiz('Reptiles & amphibians', 'herps'),
      quiz('Raptors', 'raptors'),
    ],
  },
  {
    id: 'forest-environment',
    title: 'Forest Environment',
    subject: 'Midterm & final reviews',
    blurb: 'Pacing, maps and UTM, compassing, DBH and heights, prisms, terrain, gradients and the NTS, with math drills.',
    primary: { label: 'Final exam review', href: '/courses/forest-environment/final' },
    units: [
      { name: 'Test reviews', links: [{ label: 'Final', href: '/courses/forest-environment/final' }, { label: 'Midterm', href: '/courses/forest-environment' }] },
    ],
  },
  {
    id: 'ecology',
    title: 'Ecology',
    subject: 'Midterm & final reviews',
    blurb: 'Forest regions, shade tolerance, tree physiology, succession, CODIT, natural disturbances and renewal.',
    primary: { label: 'Final test review', href: '/courses/ecology/final' },
    units: [
      { name: 'Test reviews', links: [{ label: 'Final', href: '/courses/ecology/final' }, { label: 'Midterm', href: '/courses/ecology' }] },
    ],
    photo: 'lib:Pt/1.jpg',
  },
  {
    id: 'remote-sensing',
    title: 'Remote Sensing',
    subject: 'Landforms, imagery & test reviews',
    blurb: 'Landforms, wetlands, plots, drones and LiDAR, with scale problems and UTM zones, plus the midterm review.',
    primary: { label: 'Final test review', href: '/courses/remote-sensing/final' },
    units: [
      { name: 'Test reviews', links: [{ label: 'Final', href: '/courses/remote-sensing/final' }, { label: 'Midterm', href: '/courses/remote-sensing' }] },
    ],
  },
];
