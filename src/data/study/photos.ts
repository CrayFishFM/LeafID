/** Photo ID cards shared by the final reviews. Images live in public/study/<course>/<file>.jpg. */

import { mc, type StudyCard } from './types';

export interface Photo {
  file: string;
  /** The answer. */
  name: string;
  /** What the photo shows, without giving the answer away. */
  alt: string;
  /** The first clue is also the explanation in the practice test. */
  clues: string[];
  wrong: [string, string, string];
  /** Asked instead of the guide's default question. */
  ask?: string;
  check?: string;
  /** Flashcard only: in the lecture, but not on the review. */
  noTest?: boolean;
}

export const studyImage = (course: string, file: string, alt: string) => ({ src: `/study/${course}/${file}.jpg`, alt });

/** One card per photo. Known cards are remembered by question, so each is numbered: add new photos at the end. */
export const photoCards = (course: string, photos: Photo[], section: string, question: string): StudyCard[] =>
  photos.map(({ file, name, alt, clues, wrong, ask = question, check, noTest }, i) => {
    const q = `Photo ${i + 1}: ${ask}`;
    return { section, extra: true, q, a: [`${name}.`, ...clues], check, image: studyImage(course, file, alt), test: noTest ? undefined : [mc(q, [name, ...wrong], 0, clues[0])] };
  });
