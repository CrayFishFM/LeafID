/**
 * The courses the site is organised by. Each links to its quizzes and study material; a
 * quiz topic (src/data/topics) belongs to the course that lists it in `topics`.
 */
export interface CourseLink {
  label: string;
  href: string;
}

export interface Course {
  id: string;
  title: string;
  /** What the course's material on this site covers. */
  subject: string;
  blurb: string;
  /** Quiz topic ids from src/data/topics. */
  topics?: string[];
  /** The main thing to do, then the rest. */
  links: CourseLink[];
  /** A library leaf photo key for the card, for courses without quiz photos. */
  photo?: string;
}

export const COURSES: Course[] = [
  {
    id: 'dendrology',
    title: 'Dendrology',
    subject: 'Tree ID by leaf, twig & conifer ID',
    blurb: 'The Ontario tree ID list: leaf features, look-alikes and an adaptive photo quiz, plus a key for a leaf in hand, conifer ID by needles and cones, and winter twig ID.',
    topics: ['conifers', 'twigs'],
    links: [
      { label: 'Practise leaf ID', href: '/quiz' },
      { label: 'Field guide', href: '/learn' },
      { label: 'Leaf key', href: '/learn/key' },
      { label: 'Practise conifer ID', href: '/quizzes/conifers' },
      { label: 'Conifer study guide', href: '/quizzes/conifers/study' },
      { label: 'Practise twig ID', href: '/quizzes/twigs' },
      { label: 'Twig study guide', href: '/quizzes/twigs/study' },
    ],
  },
  {
    id: 'forest-health',
    title: 'Forest Health',
    subject: 'Final & midterm reviews, hardwood & conifer defects, cavity trees',
    blurb: 'Name the hardwood or conifer defect from a photo and rate it (minor, moderate or major; AGS or UGS), identify cavity trees, plus a midterm review (fungi, other defects, tree marking, cavity and mast trees) and a final test review (conifer defects, blister rust, tree vigour, insects, pest control, invasives).',
    topics: ['defects', 'conifer-defects'],
    links: [
      { label: 'Final test review', href: '/courses/forest-health/final' },
      { label: 'Midterm review', href: '/courses/forest-health' },
      { label: 'Identify & rate defects', href: '/quizzes/defects' },
      { label: 'Rate only', href: '/quizzes/defects/grade' },
      { label: 'Defect guide', href: '/quizzes/defects/study' },
      { label: 'Conifer defects & cavity trees', href: '/quizzes/conifer-defects' },
      { label: 'Rate conifer defects only', href: '/quizzes/conifer-defects/grade' },
      { label: 'Conifer defect guide', href: '/quizzes/conifer-defects/study' },
    ],
  },
  {
    id: 'forest-environment',
    title: 'Forest Environment',
    subject: 'Midterm review',
    blurb: 'Pacing and chaining, maps and UTM, compassing, DBH and Suunto heights, tools, tree aging and prisms: flashcards, a practice test and math drills.',
    links: [{ label: 'Open the study guide', href: '/courses/forest-environment' }],
  },
  {
    id: 'ecology',
    title: 'Ecology',
    subject: 'Midterm review',
    blurb: 'Forest regions, shade tolerance and silviculture, tree physiology, reproduction and succession: flashcards, a practice test and drills.',
    links: [{ label: 'Open the study guide', href: '/courses/ecology' }],
    photo: 'lib:Pt/1.jpg',
  },
  {
    id: 'wildlife',
    title: 'Wildlife',
    subject: 'Midterm review, fish, water birds, reptiles & amphibians, raptors',
    blurb: 'Ontario fish from the fish ID practice quiz, water birds (ducks as drake and hen, herons, cranes and shorebirds), the turtles, snakes, salamanders and frogs from the amphibians and reptiles lecture, and forest raptors perched and in flight.',
    topics: ['fish', 'waterbirds', 'herps', 'raptors'],
    links: [
      { label: 'Midterm review', href: '/courses/wildlife' },
      { label: 'Practise fish ID', href: '/quizzes/fish' },
      { label: 'Fish study guide', href: '/quizzes/fish/study' },
      { label: 'Practise water bird ID', href: '/quizzes/waterbirds' },
      { label: 'Male & female ducks', href: '/quizzes/waterbirds/pairs' },
      { label: 'Water bird study guide', href: '/quizzes/waterbirds/study' },
      { label: 'Practise reptile & amphibian ID', href: '/quizzes/herps' },
      { label: 'Reptile & amphibian study guide', href: '/quizzes/herps/study' },
      { label: 'Practise raptor ID', href: '/quizzes/raptors' },
      { label: 'Raptor study guide', href: '/quizzes/raptors/study' },
    ],
  },
  {
    id: 'remote-sensing',
    title: 'Remote Sensing',
    subject: 'Midterm review',
    blurb: 'Every midterm review question as flashcards, plus scale problems, UTM zones, GIS sorting and a practice test.',
    links: [{ label: 'Open the study guide', href: '/courses/remote-sensing' }],
  },
];
