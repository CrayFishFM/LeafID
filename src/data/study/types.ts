/**
 * A course study guide: flashcards for every review question, a multiple-choice practice test,
 * and sorting / ordering drills. Course-specific drills (scale, UTM…) are added by the page.
 */

export interface StudyCard {
  /** Question number on the review sheet, if it has one. */
  n?: number;
  /** Which section (week or topic) the card belongs to; one of the guide's `sections`. */
  section: string;
  /** Other sections that include this card too. */
  alsoIn?: string[];
  q: string;
  a: string[];
  /** Shown as "Check this": filled in from other notes or not spelled out in the lecture. */
  check?: string;
  /** A personal-opinion question: the answer is an example, not the answer. */
  opinion?: boolean;
  /** Not a question on the review sheet but covered in the lecture. */
  extra?: boolean;
  /** A picture shown with the question on the flashcard and in the practice test. */
  image?: { src: string; alt: string };
  /** Practice test questions on this card. Cards without any (opinion cards, photo-only topics) stay flashcards only. */
  test?: TestQuestion[];
}

/** Whether a card shows up under a section filter ('all' for every card). */
export const inSection = (c: StudyCard, section: string) => section === 'all' || c.section === section || !!c.alsoIn?.includes(section);

/**
 * A practice test question:
 * - mc: pick one; `answer` is an index into `choices`.
 * - tf: true or false.
 * - multi: select all that apply; `answers` are indexes into `choices`.
 * - type: type the answer; matched ignoring case, spaces and punctuation, and a near miss (a typo
 *   or two, more for longer answers) is corrected to the answer. `near` lists wrong answers that are
 *   only a typo or two away, so they aren't corrected. A numeric answer matches any typed number
 *   with the same value ("900 cm²" for 900, "1:10,000" for 10000), with no typo allowance.
 * - order: put `order` (the right order) back in order.
 */
export type TestQuestion =
  | { kind: 'mc'; q: string; choices: string[]; answer: number; why: string }
  | { kind: 'tf'; q: string; answer: boolean; why: string }
  | { kind: 'multi'; q: string; choices: string[]; answers: number[]; why: string }
  | { kind: 'type'; q: string; accept: string[]; why: string; near?: string[] }
  | { kind: 'order'; q: string; order: string[]; why: string };

export const mc = (q: string, choices: string[], answer: number, why: string): TestQuestion => ({ kind: 'mc', q, choices, answer, why });
export const tf = (q: string, answer: boolean, why: string): TestQuestion => ({ kind: 'tf', q, answer, why });
export const multi = (q: string, choices: string[], answers: number[], why: string): TestQuestion =>
  ({ kind: 'multi', q, choices, answers, why });
export const typed = (q: string, accept: string[], why: string, near?: string[]): TestQuestion => ({ kind: 'type', q, accept, why, near });
export const order = (q: string, items: string[], why: string): TestQuestion => ({ kind: 'order', q, order: items, why });

/**
 * A reused card without some of its practice test questions, for when a review only covers part of
 * it. With no questions listed, the card becomes flashcard only.
 */
export function withoutTests(card: StudyCard, ...drop: string[]): StudyCard {
  const missing = drop.find((q) => !card.test?.some((t) => t.q === q));
  if (missing) throw new Error(`No "${missing}" test question on "${card.q}"`);
  return { ...card, test: drop.length ? card.test?.filter((t) => !drop.includes(t.q)) : undefined };
}

export interface SortDrill {
  id: string;
  title: string;
  prompt: string;
  bins: string[];
  items: { label: string; bin: string }[];
}

/** Put items in order; `order` is the right answer, first / most important at the top. */
export interface RankDrill {
  id: string;
  title: string;
  prompt: string;
  order: string[];
  /** Shown after checking. */
  explain: string;
}

export interface StudyGuide {
  id: string;
  sections: string[];
  /** "All weeks", "All topics"… */
  allLabel: string;
  /** Describes the practice test, when it doesn't use the usual mix of question types. */
  testBlurb?: string;
  /** Flashcards, each with its practice test questions. */
  cards: StudyCard[];
  sorts: SortDrill[];
  ranks: RankDrill[];
}
