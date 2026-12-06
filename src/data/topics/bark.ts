import type { Topic } from './types';

/**
 * Images are named by species code in public/quizzes/bark/: "pw.webp" is the specimen from the
 * Ontario Commercial Wood Species board, "pw2.webp" the loose pieces laid out on the lab table.
 * Each is cropped above the board's name card so the name never shows.
 */
const imgs = (...files: string[]) => files.map((f) => `${f}.webp`);

export const BARK: Topic = {
  id: 'bark',
  title: 'Bark ID',
  short: 'Bark',
  blurb: 'Ontario commercial trees by their bark: the specimens from the wood species board and the lab table, conifers and hardwoods.',
  question: 'Which tree is this bark from?',
  noun: 'bark sample',
  source: 'Dendrology: Ontario Commercial Wood Species board and lab bark samples',
  groups: {
    pines: 'Pines',
    conifers: 'Spruces, fir, hemlock, cedar & larch',
    maples: 'Maples & ashes',
    smooth: 'Birches & beech',
    others: 'Other hardwoods',
  },
  items: [
    // ---- Pines ----
    {
      id: 'white-pine', code: 'Pw', name: 'Eastern white pine', scientific: 'Pinus strobus', group: 'pines',
      images: imgs('pw'),
      tips: [
        'Dark grey-brown, deeply furrowed into broad, flat-topped ridges.',
        'Young bark smooth and grey-green.',
        'No red-orange plates like red pine.',
      ],
      lookalikes: ['red-pine', 'jack-pine', 'eastern-hemlock'],
    },
    {
      id: 'red-pine', code: 'Pr', name: 'Red pine', scientific: 'Pinus resinosa', group: 'pines',
      images: imgs('pr', 'pr2'),
      tips: [
        'Reddish-brown to orange, broken into large, flat, scaly plates.',
        'Flakes show red-orange underneath.',
      ],
      lookalikes: ['jack-pine', 'white-pine', 'tamarack'],
    },
    {
      id: 'jack-pine', code: 'Pj', name: 'Jack pine', scientific: 'Pinus banksiana', group: 'pines',
      images: imgs('pj'),
      tips: [
        'Dark grey-brown and rough, in small, thin, irregular scaly plates.',
        'Darker and finer-scaled than red pine, with no orange.',
      ],
      lookalikes: ['red-pine', 'black-spruce', 'white-pine'],
    },

    // ---- Spruces, fir, hemlock, cedar & larch ----
    {
      id: 'white-spruce', code: 'Sw', name: 'White spruce', scientific: 'Picea glauca', group: 'conifers',
      images: imgs('sw'),
      tips: [
        'Thin, light grey-brown, in small flat scales.',
        'Inner bark silvery-white to pinkish when a scale is lifted (black spruce: olive-green).',
      ],
      lookalikes: ['black-spruce', 'tamarack', 'balsam-fir'],
    },
    {
      id: 'black-spruce', code: 'Sb', name: 'Black spruce', scientific: 'Picea mariana', group: 'conifers',
      images: imgs('sb'),
      tips: [
        'Thin, grey-brown, in small flaky scales.',
        'Inner bark olive-green to yellowish when a scale is lifted (white spruce: whitish).',
      ],
      lookalikes: ['white-spruce', 'tamarack', 'jack-pine'],
    },
    {
      id: 'balsam-fir', code: 'Bf', name: 'Balsam fir', scientific: 'Abies balsamea', group: 'conifers',
      images: imgs('bf'),
      tips: [
        'Smooth grey to greenish-grey, covered in raised resin (pitch) blisters.',
        'Becomes scaly only on old trees.',
      ],
      lookalikes: ['white-spruce', 'beech', 'red-maple'],
    },
    {
      id: 'eastern-hemlock', code: 'He', name: 'Eastern hemlock', scientific: 'Tsuga canadensis', group: 'conifers',
      images: imgs('he'),
      tips: [
        'Dark cinnamon to reddish-brown, deeply furrowed into broad scaly ridges.',
        'Cut or scraped bark shows purplish-red inside.',
      ],
      lookalikes: ['white-pine', 'tamarack', 'red-pine'],
    },
    {
      id: 'white-cedar', code: 'Ce', name: 'Eastern white cedar', scientific: 'Thuja occidentalis', group: 'conifers',
      images: imgs('ce'),
      tips: [
        'Thin, fibrous and shreddy, peeling in long, narrow, interlacing strips.',
        'Grey to reddish-brown.',
      ],
      lookalikes: ['ironwood', 'tamarack'],
    },
    {
      id: 'tamarack', code: 'La', name: 'Tamarack', aka: 'Larch', scientific: 'Larix laricina', group: 'conifers',
      images: imgs('la'),
      tips: [
        'Thin and flaky, in small, roundish reddish-brown to grey scales.',
        'Reddish-purple underneath when the scales are flaked off.',
      ],
      lookalikes: ['black-spruce', 'white-spruce', 'eastern-hemlock'],
    },

    // ---- Maples & ashes ----
    {
      id: 'sugar-maple', code: 'Mh', name: 'Sugar maple', aka: 'Hard maple', scientific: 'Acer saccharum', group: 'maples',
      images: imgs('mh'),
      tips: [
        'Grey, in long, thick, irregular vertical plates that curl outward along one edge.',
        'Young bark smooth and grey-brown.',
      ],
      lookalikes: ['red-maple', 'black-cherry', 'red-oak'],
    },
    {
      id: 'red-maple', code: 'Mr', name: 'Red maple', scientific: 'Acer rubrum', group: 'maples',
      images: imgs('mr'),
      tips: [
        'Smooth, light grey on young trees and on much of the trunk.',
        'Older bark breaks into long, thin, scaly plates in patches.',
      ],
      lookalikes: ['sugar-maple', 'beech', 'red-oak'],
    },
    {
      id: 'striped-maple', code: 'Mp', name: 'Striped maple', scientific: 'Acer pensylvanicum', group: 'maples',
      images: imgs('mp'),
      tips: [
        'Thin, smooth stems with long vertical stripes (green and white on living trees, darker once dry).',
        'A small understorey tree: only ever thin stems, never a big log.',
      ],
      lookalikes: ['red-maple', 'balsam-fir'],
    },
    {
      id: 'black-ash', code: 'Ab', name: 'Black ash', scientific: 'Fraxinus nigra', group: 'maples',
      images: imgs('ab'),
      tips: [
        'Light grey, soft and corky, in small scaly ridges.',
        'Rub it: the corky scales crumble off under your thumb.',
        'No neat diamond pattern like white ash.',
      ],
      lookalikes: ['white-ash', 'ironwood', 'basswood'],
    },
    {
      id: 'white-ash', code: 'Aw', name: 'White ash', scientific: 'Fraxinus americana', group: 'maples',
      images: imgs('aw'),
      tips: [
        'Grey, with narrow interlacing ridges forming a regular diamond pattern.',
        'Ridges firm, not corky like black ash.',
      ],
      lookalikes: ['black-ash', 'white-elm', 'basswood'],
    },

    // ---- Birches & beech ----
    {
      id: 'white-birch', code: 'Bw', name: 'White birch', aka: 'Paper birch', scientific: 'Betula papyrifera', group: 'smooth',
      images: imgs('bw', 'bw2'),
      tips: [
        'Chalky white, peeling in papery sheets, with black horizontal lenticels.',
        'Young stems dark reddish-brown before turning white.',
      ],
      lookalikes: ['yellow-birch', 'poplar'],
    },
    {
      id: 'yellow-birch', code: 'By', name: 'Yellow birch', scientific: 'Betula alleghaniensis', group: 'smooth',
      images: imgs('by', 'by2'),
      tips: [
        'Yellowish-bronze to silvery-grey, peeling in thin, curly strips.',
        'Old bark breaks into ragged grey plates.',
        'Twigs smell of wintergreen when scratched.',
      ],
      lookalikes: ['white-birch', 'black-cherry', 'ironwood'],
    },
    {
      id: 'beech', code: 'Be', name: 'American beech', scientific: 'Fagus grandifolia', group: 'smooth',
      images: imgs('be', 'be2'),
      tips: [
        'Smooth, thin, light blue-grey ("elephant skin"), staying smooth even on old trees.',
      ],
      lookalikes: ['red-maple', 'balsam-fir', 'poplar'],
    },

    // ---- Other hardwoods ----
    {
      id: 'ironwood', code: 'Iw', name: 'Ironwood', aka: 'Hop-hornbeam', scientific: 'Ostrya virginiana', group: 'others',
      images: imgs('iw', 'iw2'),
      tips: [
        'Light grey-brown, in thin, narrow vertical strips that loosen at the ends (shreddy, like a scratching post).',
        'Usually a small, thin trunk.',
      ],
      lookalikes: ['black-ash', 'white-cedar', 'yellow-birch'],
    },
    {
      id: 'basswood', code: 'Bd', name: 'Basswood', scientific: 'Tilia americana', group: 'others',
      images: imgs('bd', 'bd2'),
      tips: [
        'Grey, with long, narrow, flat-topped ridges in fairly regular vertical furrows.',
        'Inner bark fibrous and stringy.',
      ],
      lookalikes: ['white-ash', 'white-elm', 'black-ash'],
    },
    {
      id: 'white-elm', code: 'Ew', name: 'White elm', aka: 'American elm', scientific: 'Ulmus americana', group: 'others',
      images: imgs('ew', 'ew2'),
      tips: [
        'Grey, deeply furrowed, with interlacing corky ridges.',
        'A cut ridge shows alternating layers of reddish-brown and white (like bacon).',
      ],
      lookalikes: ['white-ash', 'basswood', 'black-ash'],
    },
    {
      id: 'black-cherry', code: 'Cb', name: 'Black cherry', scientific: 'Prunus serotina', group: 'others',
      images: imgs('cb', 'cb2'),
      tips: [
        'Dark, broken into small, thick, curled-up scales ("burnt potato chips").',
        'Young bark smooth and reddish-brown with horizontal lenticels.',
      ],
      lookalikes: ['sugar-maple', 'yellow-birch', 'red-oak'],
    },
    {
      id: 'red-oak', code: 'Or', name: 'Red oak', scientific: 'Quercus rubra', group: 'others',
      images: imgs('or', 'or2'),
      tips: [
        'Ridges with smooth, shiny, flat-topped stripes ("ski tracks") running up the trunk.',
        'Young bark smooth and grey; inner bark reddish.',
      ],
      lookalikes: ['sugar-maple', 'white-ash', 'black-cherry'],
    },
    {
      id: 'poplar', code: 'Po', name: 'Poplar', aka: 'Trembling aspen & relatives', scientific: 'Populus spp.', group: 'others',
      images: imgs('po'),
      tips: [
        'Old bark grey, deeply furrowed into rough, flat-topped ridges.',
        'Young bark smooth, greenish-white to grey, with dark diamond-shaped scars.',
      ],
      lookalikes: ['white-ash', 'basswood', 'white-elm'],
    },
  ],
};
