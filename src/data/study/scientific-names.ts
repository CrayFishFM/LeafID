/**
 * Scientific names for the course's "Principal Tree Species of Ontario" list, plus the plants
 * that are only in the lecture slides. Each row below makes a flashcard and a typed test question.
 */

import { SPECIES_SEED } from '../species';
import { BARK } from '../topics/bark';
import { CONIFERS } from '../topics/conifers';
import { typed, type SortDrill, type StudyCard, type StudyGuide } from './types';

interface Name {
  /** Ontario tree code; empty for plants that aren't on the list. */
  code: string;
  common: string;
  scientific: string;
  /** What the name means, or how to remember it. */
  hint: string;
  /** Other names to accept when typed. */
  also?: string[];
  check?: string;
}

const t = (code: string, common: string, scientific: string, hint: string, more: Pick<Name, 'also' | 'check'> = {}): Name =>
  ({ code, common, scientific, hint, ...more });

const GENERA = 'Genus only (spp.)';
const SLIDES = 'Trees in the slides';
const ID_QUIZZES = 'Leaf, conifer & bark ID trees';

const NAMES: Record<string, Name[]> = {
  // In the slides but not on the course list; the rest of the slides' trees are in SLIDE_CODES.
  [SLIDES]: [
    t('', 'Speckled alder', 'Alnus incana', 'incana = greyish-white, hoary. Also written Alnus incana ssp. rugosa, or Alnus rugosa in older books.', {
      also: ['Alnus incana ssp. rugosa', 'Alnus rugosa'],
    }),
    t('', 'Elderberry', 'Sambucus canadensis', 'canadensis = of Canada.'),
    t('', 'Showy mountain-ash', 'Sorbus decora', 'decora = decorative, showy.'),
    t('', 'Staghorn sumac', 'Rhus typhina', 'typhina = like Typha, the cattail.'),
    t('', 'Beaked hazel', 'Corylus cornuta', 'cornuta = horned, for the beaked husk. Witch-hazel is Hamamelis.'),
    t('', 'Hobblebush', 'Viburnum lantanoides', 'A viburnum. lantanoides = like lantana.', { also: ['Viburnum alnifolium'] }),
    t('', 'Swamp black currant', 'Ribes lacustre', 'lacustre = of lakes. Currants and gooseberries are Ribes.'),
    t('', 'Alternate-leaved dogwood', 'Cornus alternifolia', 'alterni + folia = alternate-leaved, just like the common name.'),
  ],
  Maples: [
    t('Mb', 'Black maple', 'Acer nigrum', 'nigrum = black. Also written Acer saccharum ssp. nigrum.', { also: ['Acer saccharum ssp. nigrum'] }),
    t('Mf', 'Freeman maple', 'Acer x freemanii', 'The x marks a hybrid (red × silver maple).', { also: ['Acer freemanii'] }),
    t('Mh', 'Hard (sugar) maple', 'Acer saccharum', 'saccharum = sugar. Silver maple is the longer saccharinum.'),
    t('Mm', 'Manitoba maple (box elder)', 'Acer negundo', 'The odd one out: negundo doesn’t describe a colour or place.'),
    t('Mt', 'Mountain maple', 'Acer spicatum', 'spicatum = spiked, for its upright flower clusters.'),
    t('Mn', 'Norway maple', 'Acer platanoides', 'platanoides = like Platanus (sycamore), for the leaves.'),
    t('Mr', 'Red (soft) maple', 'Acer rubrum', 'rubrum = red.'),
    t('Ms', 'Silver maple', 'Acer saccharinum', 'saccharinum = sugary. Don’t mix it up with saccharum (sugar maple).'),
    t('Mp', 'Striped maple', 'Acer pensylvanicum', 'pensylvanicum = of Pennsylvania, spelled with one n after the e.'),
  ],
  Oaks: [
    t('Obl', 'Black oak', 'Quercus velutina', 'velutina = velvety, for the hairy buds and young leaves.', {
      also: ['Quercus nigra'],
      check: 'The course list says Quercus nigra, but that is water oak, a southern US tree. Black oak is Quercus velutina. Ask which one your instructor wants; the test accepts both.',
    }),
    t('Ob', 'Bur oak', 'Quercus macrocarpa', 'macro + carpa = large fruit, for the big acorns.'),
    t('Och', 'Chinquapin (yellow) oak', 'Quercus muehlenbergii', 'Named after the botanist Muhlenberg.'),
    t('Op', 'Pin oak', 'Quercus palustris', 'palustris = of swamps.'),
    t('Or', 'Red oak', 'Quercus rubra', 'rubra = red.'),
    t('Os', 'Shumard’s oak', 'Quercus shumardii', 'Named after Shumard, like the common name.'),
    t('Osw', 'Swamp white oak', 'Quercus bicolor', 'bicolor = two colours: leaves dark above, pale below.'),
    t('Ow', 'White oak', 'Quercus alba', 'alba = white.'),
  ],
  'Birch family': [
    t('Bc', 'Cherry birch', 'Betula lenta', 'lenta = flexible, for the twigs.'),
    t('Bp', 'European white (weeping) birch', 'Betula pendula', 'pendula = hanging, like a pendulum: the weeping birch.'),
    t('Bg', 'Grey birch', 'Betula populifolia', 'populifolia = poplar-leaved.'),
    t('Bw', 'White (paper) birch', 'Betula papyrifera', 'papyrifera = paper-bearing.'),
    t('By', 'Yellow birch', 'Betula alleghaniensis', 'alleghaniensis = of the Allegheny Mountains.'),
    t('Bb', 'Blue-beech (American hornbeam)', 'Carpinus caroliniana', 'caroliniana = of Carolina. Not a true beech (Fagus).'),
    t('Iw', 'Ironwood (hop-hornbeam)', 'Ostrya virginiana', 'virginiana = of Virginia. Blue-beech is the Carolina one.'),
  ],
  'Ashes & elms': [
    t('Ab', 'Black ash', 'Fraxinus nigra', 'nigra = black.'),
    t('Aq', 'Blue ash', 'Fraxinus quadrangulata', 'quadrangulata = four-angled, for the square twigs.'),
    t('Ap', 'Pumpkin ash', 'Fraxinus profunda', 'profunda = deep, like “profound”.'),
    t('Ag', 'Red (green) ash', 'Fraxinus pennsylvanica', 'pennsylvanica = of Pennsylvania, with a double n.'),
    t('Aw', 'White ash', 'Fraxinus americana', 'americana = of America. White elm is americana too.'),
    t('Er', 'Red (slippery) elm', 'Ulmus rubra', 'rubra = red.'),
    t('Eu', 'Rock elm', 'Ulmus thomasii', 'Named after a person, Thomas.'),
    t('Ew', 'White (American) elm', 'Ulmus americana', 'americana = of America.'),
    t('Hk', 'Hackberry', 'Celtis occidentalis', 'occidentalis = western, meaning the New World.', {
      check: 'The course list spells it Celtix; the genus is Celtis.',
    }),
  ],
  'Hickories & walnuts': [
    t('Hl', 'Big shellbark hickory', 'Carya laciniosa', 'laciniosa = with flaps or shreds, for the bark.'),
    t('Hb', 'Bitternut (swamp) hickory', 'Carya cordiformis', 'cordiformis = heart-shaped.'),
    t('Hm', 'Mockernut hickory', 'Carya tomentosa', 'tomentosa = densely hairy, for the leaf undersides.'),
    t('Hp', 'Pignut hickory', 'Carya glabra', 'glabra = smooth, hairless.'),
    t('Hs', 'Shagbark hickory', 'Carya ovata', 'ovata = egg-shaped.'),
    t('Bn', 'Butternut', 'Juglans cinerea', 'cinerea = ash-grey, for the bark (think cinders).'),
    t('Wb', 'Black walnut', 'Juglans nigra', 'nigra = black.'),
  ],
  Poplars: [
    t('Pl', 'Largetooth aspen', 'Populus grandidentata', 'grandi + dentata = large-toothed.'),
    t('Pt', 'Trembling aspen', 'Populus tremuloides', 'tremuloides: think tremble.'),
    t('Pd', 'Eastern cottonwood', 'Populus deltoides', 'deltoides = triangular, like the Greek letter delta, for the leaves.'),
    t('Pb', 'Balsam poplar', 'Populus balsamifera', 'balsamifera = balsam-bearing.'),
    t('Pc', 'Carolina poplar', 'Populus x canadensis', 'The x marks a hybrid. Named Carolina, but canadensis = of Canada.', { also: ['Populus canadensis'] }),
    t('Pe', 'Silver (European white) poplar', 'Populus alba', 'alba = white.'),
  ],
  'Cherries & mountain-ash': [
    t('Cb', 'Black cherry', 'Prunus serotina', 'serotina = late, as it flowers and fruits late.'),
    t('Cc', 'Choke cherry', 'Prunus virginiana', 'virginiana = of Virginia.'),
    t('Cm', 'Mazzard cherry', 'Prunus avium', 'avium = of the birds (think aviary).'),
    t('Cp', 'Pin cherry', 'Prunus pensylvanica', 'pensylvanica = of Pennsylvania, with one n after the e.'),
    t('Cs', 'Sour (pie) cherry', 'Prunus cerasus', 'cerasus = the old Latin name for cherry.'),
    t('Ema', 'European mountain-ash', 'Sorbus aucuparia', 'aucuparia = for catching birds, which eat the berries. Not a true ash (Fraxinus).'),
  ],
  Pines: [
    t('Pn', 'Austrian (black) pine', 'Pinus nigra', 'nigra = black.'),
    t('Pj', 'Jack pine', 'Pinus banksiana', 'Named after the botanist Joseph Banks.'),
    t('Pp', 'Pitch pine', 'Pinus rigida', 'rigida = rigid, stiff.'),
    t('Pr', 'Red pine', 'Pinus resinosa', 'resinosa = full of resin. The r in resinosa goes with red.'),
    t('Ps', 'Scots pine', 'Pinus sylvestris', 'sylvestris = of the forest.'),
    t('Pw', 'Eastern white pine', 'Pinus strobus', 'strobus: think strobile, another word for a cone.'),
  ],
  Spruces: [
    t('Sb', 'Black spruce', 'Picea mariana', 'mariana = of Maryland. Not nigra.'),
    t('Sc', 'Colorado (blue) spruce', 'Picea pungens', 'pungens = sharp, for the prickly needles.'),
    t('Sk', 'Koyama spruce', 'Picea koyamai', 'Same as the common name.', { also: ['Picea koyamae'] }),
    t('Sn', 'Norway spruce', 'Picea abies', 'abies = fir, so the species name is the fir genus.'),
    t('Sr', 'Red spruce', 'Picea rubens', 'rubens = reddish.'),
    t('Sw', 'White spruce', 'Picea glauca', 'glauca = with a whitish-blue bloom, for the needles.'),
  ],
  'Other conifers': [
    t('Bf', 'Balsam fir', 'Abies balsamea', 'balsamea = balsam. Abies is the fir genus.'),
    t('He', 'Eastern hemlock', 'Tsuga canadensis', 'canadensis = of Canada.'),
    t('La', 'Eastern larch (tamarack)', 'Larix laricina', 'laricina = larch-like.'),
    t('Le', 'European larch', 'Larix decidua', 'decidua = deciduous: it drops its needles.'),
    t('Lj', 'Japanese larch', 'Larix leptolepis', 'lepto + lepis = thin scale. Newer books call it Larix kaempferi.', { also: ['Larix kaempferi'] }),
    t('Cr', 'Eastern red cedar', 'Juniperus virginiana', 'A juniper, not a true cedar. virginiana = of Virginia.'),
    t('Cw', 'Eastern white cedar', 'Thuja occidentalis', 'occidentalis = western, meaning the New World.'),
  ],
  'Other hardwoods': [
    t('Bd', 'Basswood', 'Tilia americana', 'americana = of America: our native linden.'),
    t('Bl', 'Big leaf linden', 'Tilia platyphyllos', 'platy + phyllos = broad leaf.'),
    t('Ll', 'Little leaf linden', 'Tilia cordata', 'cordata = heart-shaped, for the leaves.'),
    t('Be', 'American beech', 'Fagus grandifolia', 'grandi + folia = large-leaved.'),
    t('Cd', 'American chestnut', 'Castanea dentata', 'dentata = toothed, for the leaf edges.'),
    t('Hc', 'Horsechestnut', 'Aesculus hippocastanum', 'hippo + castanum = horse chestnut.'),
    t('Gb', 'Black gum', 'Nyssa sylvatica', 'sylvatica = of the woods.'),
    t('Cat', 'Northern catalpa (bean-tree)', 'Catalpa speciosa', 'speciosa = showy, for the flowers.'),
    t('Ct', 'Cucumber tree', 'Magnolia acuminata', 'A magnolia. acuminata = tapering to a point, for the leaf tip.'),
    t('Kk', 'Kentucky coffee tree', 'Gymnocladus dioicus', 'dioicus = dioecious: male and female trees.'),
    t('Lb', 'Black locust', 'Robinia pseudoacacia', 'pseudo + acacia = false acacia.'),
    t('Gt', 'Honey-locust', 'Gleditsia triacanthos', 'tri + acanthos = three-thorned. The code comes from the scientific name.'),
    t('Mo', 'Red mulberry', 'Morus rubra', 'rubra = red.'),
    t('Pa', 'Pawpaw', 'Asimina triloba', 'triloba = three-lobed, for the flower.'),
    t('Red', 'Redbud', 'Cercis canadensis', 'canadensis = of Canada.'),
    t('Ss', 'Sassafras', 'Sassafras albidum', 'The genus is the common name. albidum = whitish.'),
    t('Sy', 'Sycamore', 'Platanus occidentalis', 'occidentalis = western, meaning the New World.'),
    t('Tp', 'Tulip tree', 'Liriodendron tulipifera', 'tulipifera = tulip-bearing.'),
    t('Haz', 'American witch-hazel', 'Hamamelis virginiana', 'virginiana = of Virginia.'),
  ],
  [GENERA]: [
    t('AL', 'Alder', 'Alnus spp.', 'Alnus and alder both start with al. Elm is Ulmus.'),
    t('AX', 'Ash', 'Fraxinus spp.', 'The x in the code AX is also in Fraxinus.'),
    t('CE', 'Cedar', 'Thuja spp.', 'Eastern red cedar is the exception: it’s a Juniperus.'),
    t('CH', 'Cherry', 'Prunus spp.', 'Think prune: plums are Prunus too.'),
    t('EX', 'Elm', 'Ulmus spp.', 'Elm is Ulmus; alder is Alnus.'),
    t('Ht', 'Hawthorn', 'Crataegus spp.', 'Watch the spelling: -aegus.'),
    t('Hi', 'Hickory', 'Carya spp.', 'Walnut and butternut are Juglans.'),
    t('LO', 'Locust', 'Robinia spp.', 'Strictly, Robinia covers black locust only.', {
      check: 'The list uses Robinia spp. for “black and/or honey” locust, but honey-locust is in a different genus, Gleditsia.',
    }),
    t('MX', 'Maple', 'Acer spp.', 'All the maples, including Manitoba maple.'),
    t('AM', 'Mountain-ash', 'Sorbus spp.', 'Not a true ash (Fraxinus).'),
    t('OX', 'Oak', 'Quercus spp.', 'All the oaks.'),
    t('PX', 'Pine', 'Pinus spp.', 'Pine is Pinus; spruce is Picea.'),
    t('PO', 'Poplar', 'Populus spp.', 'Aspens and cottonwood too. Hybrid poplar (Ph) is listed as just Populus.'),
    t('SX', 'Spruce', 'Picea spp.', 'Spruce is Picea; pine is Pinus.'),
    t('Wi', 'Willow', 'Salix spp.', 'Think salicylic acid, first found in willow bark.'),
  ],
};

const genus = (n: Name) => n.scientific.split(' ')[0];
const ALL = Object.values(NAMES).flat();

/** Trees on the Leaf, Conifer and Bark ID quizzes, matched by scientific name. Ones not on the course list have no card. */
const ON_ID_QUIZZES = new Set([...SPECIES_SEED, ...CONIFERS.items, ...BARK.items].map((x) => x.scientific));

/** Trees on the course list that are also in the slides. The slides' Ce (white cedar) is Cw here. */
const SLIDE_CODES = new Set([
  'Mh', 'Mr', 'Ms', 'Mt', 'Mp', 'Mm', 'Or', 'Ow', 'Ob', 'Be', 'Ew', 'Iw', 'Bw', 'By', 'Bd', 'Aw', 'Ab', 'Bn', 'Wb', 'Pl', 'Pt', 'Pb',
  'Pd', 'Cb', 'Cp', 'Cc', 'Ht', 'Wi', 'Pw', 'Pr', 'Pj', 'Ps', 'Sw', 'Sb', 'Sr', 'La', 'Cw', 'He', 'Bf',
]);

function card(n: Name, section: string): StudyCard {
  const isGenus = section === GENERA;
  const label = isGenus ? `${n.common}, any or mixed (${n.code})` : n.code ? `${n.common} (${n.code})` : n.common;
  const q = `${label}: what is the ${isGenus ? 'genus' : 'scientific name'}?`;
  const accept = [n.scientific, ...(n.also ?? []), ...(isGenus ? [genus(n)] : [])];
  const near = ALL.map((o) => o.scientific).filter((s) => !accept.includes(s));
  // "spp." already ends in a full stop.
  const why = `${n.common} is ${n.scientific}${isGenus ? '' : '.'} ${n.hint}${n.check ? ` Check this: ${n.check}` : ''}`;
  const alsoIn = section === SLIDES ? [] : [
    ...(SLIDE_CODES.has(n.code) ? [SLIDES] : []),
    ...(ON_ID_QUIZZES.has(n.scientific) ? [ID_QUIZZES] : []),
  ];
  return {
    section, alsoIn, q, a: [n.scientific, n.hint], check: n.check,
    test: [typed(q, accept, why, near)],
  };
}

const genusSort = (id: string, title: string, bins: string[], codes: string[]): SortDrill => ({
  id, title, prompt: 'Put each tree in its genus.', bins,
  items: codes.map((code) => {
    const n = ALL.find((x) => x.code === code);
    if (!n || !bins.includes(genus(n))) throw new Error(`No bin for "${code}" in ${id}`);
    return { label: n.common, bin: genus(n) };
  }),
});

export const SCIENTIFIC_NAMES: StudyGuide = {
  id: 'dendrology-scientific-names',
  sections: [SLIDES, ID_QUIZZES, ...Object.keys(NAMES).filter((s) => s !== SLIDES)],
  allLabel: 'All trees',
  testBlurb: 'Type the scientific name of each tree. Small spelling slips are corrected and still count.',
  cards: Object.entries(NAMES).flatMap(([section, list]) => list.map((n) => card(n, section))),
  sorts: [
    genusSort('conifer-genera', 'Conifer genera', ['Pinus', 'Picea', 'Larix', 'Abies', 'Tsuga', 'Thuja', 'Juniperus'],
      ['Pj', 'Pw', 'Sn', 'Sw', 'La', 'Le', 'Bf', 'He', 'Cw', 'Cr']),
    genusSort('tricky-genera', 'Hardwoods with misleading names', ['Fraxinus', 'Sorbus', 'Fagus', 'Carpinus', 'Ostrya', 'Robinia', 'Gleditsia', 'Castanea', 'Aesculus'],
      ['Aw', 'Ema', 'Be', 'Bb', 'Iw', 'Lb', 'Gt', 'Cd', 'Hc']),
  ],
  ranks: [],
};
