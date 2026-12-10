/**
 * Wildlife final test review. `n` follows the points on the Final Test REVIEW slides, in order (the
 * slides aren't numbered). Answers come from the raptor, nest, owl, songbird, ungulate and fur bearer
 * lectures; cards that were already on the midterm review are reused from there.
 */

import { FOREST_HEALTH_FINAL } from './forest-health-final';
import { mc, multi, order, tf, typed, type RankDrill, type SortDrill, type StudyCard, type StudyGuide } from './types';
import { WILDLIFE } from './wildlife';
import { raptorCards, wildlifePhotos } from './wildlife-photos';

const RAPTOR = 'Forest raptors';
const NESTS = 'Nests';
const OWLS = 'Owls & woodpeckers';
const BIRDS = 'Songbirds & game birds';
const SAR = 'Species at risk & invasives';
const MAMMALS = 'Deer, moose & fur bearers';
const PHOTOS = 'Photo ID';

const SAR_NOTE = 'This is the status given on the lecture slides. Species at risk lists get updated, so go with the slides for the test.';

/** Reuse a card from another review, filed under this one's numbering. */
function borrow(guide: StudyGuide, q: string, n: number, section: string): StudyCard {
  const card = guide.cards.find((c) => c.q === q);
  if (!card) throw new Error(`No "${q}" card in ${guide.id}`);
  return { ...card, n, section, extra: undefined };
}

const CARDS: StudyCard[] = [
  // ---- Forest raptors ----
  {
    n: 1, section: RAPTOR, q: 'Which forest raptors are buteos, accipiters, falcons and eagles?',
    a: [
      'Buteos: red-tailed, red-shouldered and broad-winged hawks.',
      'Accipiters: northern goshawk, Cooper’s hawk and sharp-shinned hawk.',
      'Falcons: peregrine falcon, American kestrel and merlin.',
      'Eagles: bald eagle and golden eagle.',
      'In none of these groups: osprey, northern harrier and turkey vulture.',
    ],
    test: [
      multi('Select the BUTEOS.', ['Red-tailed hawk', 'Broad-winged hawk', 'Red-shouldered hawk', 'Cooper’s hawk', 'Merlin', 'Northern goshawk'], [0, 1, 2], 'Red-tailed, red-shouldered and broad-winged.'),
      multi('Select the ACCIPITERS.', ['Northern goshawk', 'Cooper’s hawk', 'Sharp-shinned hawk', 'Red-shouldered hawk', 'American kestrel', 'Osprey'], [0, 1, 2], 'Goshawk, Cooper’s and sharp-shinned.'),
      multi('Select the FALCONS.', ['Peregrine', 'American kestrel', 'Merlin', 'Northern harrier', 'Broad-winged hawk', 'Sharp-shinned hawk'], [0, 1, 2], 'Peregrine, kestrel and merlin.'),
    ],
  },
  {
    n: 1, section: RAPTOR, q: 'How do you tell buteos, accipiters and falcons apart in flight?',
    a: [
      'Buteo: robust, long wide wings, short wide tail. Soars high in wide circles.',
      'Accipiter: short wide wings, long narrow tail. Flap, flap, glide.',
      'Falcon: streamlined, pointed wings. Fast, rowing wingbeats.',
    ],
    test: [
      mc('Long wide wings, a short wide tail, soaring in wide circles:', ['Buteo', 'Accipiter', 'Falcon', 'Harrier'], 0, 'Buteos are built to soar.'),
      mc('Short wide wings, a long narrow tail, and a flap-flap-glide flight:', ['Accipiter', 'Buteo', 'Falcon', 'Eagle'], 0, 'Accipiters steer through dense forest.'),
      mc('Pointed wings and a streamlined body:', ['Falcon', 'Accipiter', 'Buteo', 'Vulture'], 0, 'Falcons are built for speed.'),
    ],
  },
  {
    n: 6, section: RAPTOR, q: 'What are the key traits of the three buteos?',
    a: [
      'Red-tailed hawk: larger than a raven, red tail, dark belly band, “kee-eeeee-arr”. Open country and forest edge. The most common hawk in North America.',
      'Red-shouldered hawk: raven-sized, rusty shoulders, reddish barred breast, checkerboard underwing, “kee-aah”. Nests within about 250 m of water.',
      'Broad-winged hawk: crow-sized, bold black and white tail bands, white underwing with a black outline. The most common hawk in Ontario’s forests. Migrates to South America in kettles of thousands.',
    ],
    test: [
      mc('Which hawk has a dark belly band and hunts open country?', ['Red-tailed hawk', 'Broad-winged hawk', 'Red-shouldered hawk', 'Northern goshawk'], 0, 'Belly band and red tail.'),
      mc('Which is the most common hawk in Ontario’s FORESTS?', ['Broad-winged hawk', 'Red-tailed hawk', 'Sharp-shinned hawk', 'Red-shouldered hawk'], 0, 'Broad-winged. The red-tailed is the most common in North America, in open country.'),
      mc('Which hawk nests close to water and has a checkerboard underwing?', ['Red-shouldered hawk', 'Red-tailed hawk', 'Cooper’s hawk', 'Broad-winged hawk'], 0, 'Red-shouldered: nests within about 250 m of water.'),
      mc('A “kettle” is…', ['A flock of raptors spiralling up in a thermal', 'A pair of raptors at a nest', 'A hunting dive', 'A courtship flight'], 0, 'Broad-winged hawks migrate in kettles of thousands.'),
    ],
  },
  {
    n: 6, section: RAPTOR, q: 'What are the key traits of the three accipiters?',
    a: [
      'Northern goshawk: raven-sized, bold white eyebrow, dark cap, red-orange eye, fine grey bars. Attacks people near its nest. “Ki-ki-ki”.',
      'Cooper’s hawk: crow-sized, black cap with a lighter nape, long ROUNDED tail, “cak-cak-cak”. Eats mostly birds.',
      'Sharp-shinned hawk: blue jay-sized, SQUARED tail, “kik-kik-kik”. About 90% songbirds. Prefers conifers.',
    ],
    test: [
      mc('Which raptor has a bold white eyebrow and fiercely defends its nest?', ['Northern goshawk', 'Cooper’s hawk', 'Red-tailed hawk', 'Osprey'], 0, 'Northern goshawk.'),
      mc('Cooper’s and sharp-shinned hawks look alike. Which has the squared tail?', ['Sharp-shinned hawk', 'Cooper’s hawk', 'Both', 'Neither'], 0, 'Sharp-shinned: square and smaller. Cooper’s: rounded and larger.'),
      order('Put the accipiters in order of size, largest first.', ['Northern goshawk', 'Cooper’s hawk', 'Sharp-shinned hawk'], 'Raven-sized, crow-sized, jay-sized.'),
    ],
  },
  {
    n: 6, section: RAPTOR, q: 'What are the key traits of the three falcons?',
    a: [
      'Peregrine falcon: crow-sized, the largest of the three. Dark “sideburns”. Dives at up to 320 km/h. Nests on cliffs and skyscrapers. DDT nearly wiped it out.',
      'American kestrel: jay-sized and colourful, with two dark bars on each side of the face. Hovers. Nests in cavities and nest boxes.',
      'Merlin: jay-sized, heavily streaked. Takes over old crow and raven nests. Doesn’t hover.',
    ],
    test: [
      mc('Which falcon dives at up to 320 km/h and nests on cliffs and tall buildings?', ['Peregrine falcon', 'Merlin', 'American kestrel', 'Golden eagle'], 0, 'Peregrine falcon.'),
      mc('Which falcon uses old crow and raven nests?', ['Merlin', 'American kestrel', 'Peregrine falcon', 'None of them'], 0, 'Merlin. The kestrel uses cavities; the peregrine uses ledges.'),
      mc('Which pesticide caused the peregrine’s crash?', ['DDT', 'Glyphosate', 'Btk', 'Neem'], 0, 'DDT.'),
    ],
  },
  {
    n: 6, section: RAPTOR, q: 'What are the key traits of the eagles, osprey, harrier and turkey vulture?',
    a: [
      'Bald eagle: white head and tail (adults), 2.1–2.5 m wingspan, eats fish.',
      'Golden eagle: golden nape, feathered legs, nests on cliffs, eats mammals.',
      'Osprey: white head with a brown eye stripe, wings kinked in an M shape, dives feet first for fish.',
      'Northern harrier: owl-like face, white rump, glides low over fields, nests on the ground.',
      'Turkey vulture: bare red head, two-toned underwing, eats carrion. Vomits to defend itself.',
    ],
    test: [
      mc('Which raptor nests on the GROUND?', ['Northern harrier', 'Osprey', 'Merlin', 'Golden eagle'], 0, 'Northern harrier, in fields and marshes.'),
      mc('Which raptor flies with its wings kinked in an M?', ['Osprey', 'Bald eagle', 'Turkey vulture', 'Red-tailed hawk'], 0, 'Osprey.'),
      mc('Feathers all the way down the legs point to a…', ['Golden eagle', 'Bald eagle', 'Osprey', 'Turkey vulture'], 0, 'Golden eagle. Bald eagles have bare lower legs.'),
    ],
  },
  {
    n: 7, section: RAPTOR, q: 'Which raptor has an owl-like face?',
    a: ['Northern harrier: a round facial disk, which helps it hear prey as it flies low over fields.', 'Also look for the white rump patch.'],
    test: [
      mc('Which raptor has an owl-like face?', ['Northern harrier', 'Osprey', 'Northern goshawk', 'Merlin'], 0, 'Northern harrier: round facial disk and a white rump.'),
    ],
  },
  {
    n: 8, section: RAPTOR, q: 'Which raptor can flutter in one spot while hunting?',
    a: ['American kestrel: it hovers in place over fields, then drops on insects and mice.', 'The osprey also hovers over water before it dives, and red-tailed hawks hang in a strong wind.'],
    test: [
      mc('Which small falcon hovers in one spot over a field while hunting?', ['American kestrel', 'Merlin', 'Peregrine falcon', 'Sharp-shinned hawk'], 0, 'American kestrel. Merlins don’t hover.'),
    ],
  },
  {
    n: 9, section: RAPTOR, q: 'Which raptors like water and fish?',
    a: ['Osprey: almost only fish, in shallow water.', 'Bald eagle: mostly fish, near shorelines.', 'The red-shouldered hawk also nests near water, but it doesn’t live on fish.'],
    test: [
      multi('Which raptors live mainly on fish?', ['Osprey', 'Bald eagle', 'Golden eagle', 'Northern goshawk', 'Broad-winged hawk'], [0, 1], 'Osprey and bald eagle. Golden eagles eat mammals.'),
      tf('An osprey dives for fish feet first.', true, 'It hovers, then dives feet first.'),
    ],
  },
  {
    n: 11, section: RAPTOR, q: 'How do you tell an eagle from a turkey vulture in flight?',
    a: [
      'Eagle: very long, wide wings held FLAT, straight out from the body. A large head that shows well in front. Steady.',
      'Turkey vulture: wings held UP in a shallow V (dihedral), a small bare head, two-toned underwing (pale flight feathers), and it rocks from side to side.',
      'Careful: a golden eagle can also soar with a slight V.',
    ],
    test: [
      mc('A large dark bird glides with its wings in a V, rocking, with a tiny head. It is a…', ['Turkey vulture', 'Bald eagle', 'Golden eagle', 'Osprey'], 0, 'Dihedral wings and a small head.'),
      mc('How does a bald eagle hold its wings when it soars?', ['Flat, straight out', 'In a steep V', 'In an M', 'Folded back'], 0, 'Flat like a board.'),
      mc('From below, the turkey vulture’s wings look…', ['Two-toned: dark in front, pale behind', 'Completely white', 'Checkerboard patterned', 'White with a black outline'], 0, 'Dark lining with paler flight feathers.'),
    ],
  },

  // ---- Nests ----
  {
    n: 2, section: NESTS, q: 'How can you tell that a nest is active?',
    a: [
      'Whitewash (droppings) under the tree.',
      'Down feathers on the nest or under the tree.',
      'Bones and prey remains on the ground.',
      'Agitated adults calling or diving at you.',
      'Fresh green decoration, eggs or young.',
      'Raptors nest from about March to August.',
    ],
    test: [
      multi('Which are signs of an active nest?', ['Whitewash under the tree', 'Down on the nest', 'Agitated adults', 'Bones on the ground', 'Moss covering the nest'], [0, 1, 2, 3], 'Whitewash, down, bones and agitated adults.'),
      mc('“Whitewash” under a nest tree is…', ['Bird droppings', 'Paint from a tree marker', 'Fungus', 'Sap'], 0, 'Droppings: the birds are using the nest.'),
    ],
  },
  {
    n: 2, section: NESTS, q: 'How do you report a nest you find?',
    a: [
      '1. Record the GPS location.',
      '2. Mark the tree: a blue N or flagging tape.',
      '3. Take a picture.',
      '4. Fill out the nest form.',
      '5. Send it to the OMNRF.',
      'On Crown land you must report ALL stick nests. Nest AOCs can stay in place for up to 5 years.',
    ],
    test: [
      multi('What do you do when you find a stick nest on Crown land?', ['Take a GPS location', 'Mark the tree with a blue N or flagging', 'Take a picture', 'Fill out the form and send it in', 'Climb up to count the eggs'], [0, 1, 2, 3], 'Location, mark, picture, form, send.'),
      tf('On Crown land, only eagle and osprey nests need to be reported.', false, 'ALL stick nests must be reported.'),
      mc('A nest tree is marked with…', ['A blue N', 'An orange X', 'A yellow ring', 'A red H'], 0, 'A blue N, or flagging tape.'),
    ],
  },
  {
    section: NESTS, extra: true, q: 'What is the difference between an active, inactive and occupied nest?',
    a: [
      'Occupied: in use now (eggs, young, adults tending it, or fresh decoration).',
      'Active (bald eagle, osprey, great gray owl, goshawk, red-shouldered hawk): used at least once in the past 5 years.',
      'Inactive: documented as not used for the past 3 years.',
    ],
    check: 'From your stick nest AOC assignment and the Stand and Site Guide, not the review.',
    test: [
      mc('A red-shouldered hawk nest counts as “active” if it was used at least once in the past…', ['5 years', '1 year', '3 years', '10 years'], 0, 'Within the past 5 years.'),
      mc('Eggs, young or fresh green decoration mean a nest is…', ['Occupied', 'Inactive', 'Abandoned', 'A squirrel nest'], 0, 'Occupied: in use now.'),
    ],
  },
  {
    section: NESTS, extra: true, q: 'What AOC radius goes around an occupied nest of each common raptor?',
    a: [
      '200 m: barred owl.',
      '100 m: broad-winged hawk, Cooper’s hawk, great horned owl, long-eared owl, red-tailed hawk.',
      '50 m: common raven, merlin, sharp-shinned hawk.',
      'The limits on harvest apply during the critical breeding period, e.g. April 1 to July 31 for the broad-winged hawk.',
    ],
    check: 'From the Stand and Site Guide (Table 4.2e), which you used for the nest assignment, not the review.',
    test: [
      mc('What AOC radius goes around an occupied broad-winged hawk nest?', ['100 m', '50 m', '200 m', '300 m'], 0, '100 m.'),
      mc('Which occupied nest gets a 200 m AOC?', ['Barred owl', 'Merlin', 'Common raven', 'Red-tailed hawk'], 0, 'Barred owl.'),
    ],
  },
  {
    n: 3, section: NESTS, q: 'How do you recognize a great blue heron colony, and where do herons nest?',
    a: [
      'Many large stick nests close together, up to 40 or more.',
      'High in live or dead trees, out in the middle of a swamp or beaver pond, exposed to the sky.',
      'Colonies are very sensitive to disturbance.',
    ],
    test: [
      mc('You find 20 large stick nests in dead trees in a beaver pond. They are most likely…', ['A great blue heron colony', 'Osprey nests', 'Bald eagle nests', 'Crow nests'], 0, 'Herons nest together in colonies; ospreys and eagles don’t.'),
      mc('Where do herons usually nest?', ['In trees in the middle of a swamp or beaver pond', 'On the ground in fields', 'On cliffs', 'In cavities'], 0, 'Over water and exposed.'),
    ],
  },
  {
    n: 4, section: NESTS, q: 'How do you tell a raptor nest from a bear nest, squirrel nest or witches’ broom?',
    a: [
      'Raptor nest: a solid bowl or platform of sticks in a fork or on branches against the trunk, usually without dead leaves.',
      'Bear nest: only in mast trees (beech, oak). Large broken branches with the leaves still on, where the bear sat and fed.',
      'Squirrel nest (drey): a bulky ball of hardwood leaves and twigs.',
      'Witches’ broom: a deformity, not a nest. A dense mass of shoots all growing from one point, sometimes caused by a pathogen.',
    ],
    test: [
      mc('Large broken branches with dead leaves, high in a beech:', ['Bear nest', 'Red-tailed hawk nest', 'Squirrel nest', 'Witches’ broom'], 0, 'Bears pull in branches to eat the nuts.'),
      mc('A round, bulky ball of leaves and twigs:', ['Squirrel nest', 'Bear nest', 'Raptor nest', 'Witches’ broom'], 0, 'Squirrel nest.'),
      mc('A dense mass of live shoots growing from one point on a branch:', ['Witches’ broom', 'Squirrel nest', 'Sharp-shinned hawk nest', 'Bear nest'], 0, 'A deformity, not a nest.'),
      multi('In which trees would you expect a bear nest?', ['Beech', 'Oak', 'White spruce', 'Tamarack', 'Poplar'], [0, 1], 'Trees with nuts or acorns (mast).'),
    ],
  },
  {
    n: 12, section: NESTS, q: 'Osprey nest vs bald eagle nest: how do they differ?',
    a: [
      'Osprey: about 2.5 m × 1 m, at the VERY TOP and fully open to the sun. In a dead or dead-topped tree, hydro pole or platform, over or near water (86% are in dead trees).',
      'Bald eagle: about 3 m × 1 m, BELOW the top of the crown, with shade. In a living supercanopy pine or poplar near the shore. Decorated with green twigs and reused for 10 years or more.',
    ],
    test: [
      mc('A huge nest is at the very top of a dead tree beside a lake. Whose is it?', ['Osprey', 'Bald eagle', 'Great horned owl', 'Red-shouldered hawk'], 0, 'Osprey: on top and exposed, usually in a dead tree.'),
      mc('A huge nest is below the top of a living supercanopy white pine. Whose is it?', ['Bald eagle', 'Osprey', 'Great blue heron', 'Red-tailed hawk'], 0, 'Bald eagle: below the crown top, shaded, in a living tree.'),
      tf('A bald eagle pair can reuse the same nest for 10 years or more.', true, 'It keeps growing as they add to it.'),
    ],
  },
  {
    section: NESTS, extra: true, q: 'What does each hawk’s nest look like?',
    a: [
      'Red-tailed: 70–150 cm wide, bulky, thumb-size sticks, about 2/3 of the way up, near an edge or opening.',
      'Red-shouldered: 45–90 cm, solid, decorated with conifer (hemlock), in the lowest main fork, often beech or yellow birch.',
      'Broad-winged: 30–60 cm, small and loose, in the first main fork about halfway up, often birch.',
      'Northern goshawk: 45–100 cm wide and deep, large and shaggy, thumb-size sticks, below the canopy.',
      'Cooper’s: 60–75 cm, pencil-size sticks, like an upside-down haystack.',
      'Sharp-shinned: 45–65 cm, a shallow platform of straw-size twigs, hidden in a conifer.',
    ],
    test: [
      mc('A shallow platform of straw-size twigs, well hidden in a conifer:', ['Sharp-shinned hawk', 'Red-tailed hawk', 'Northern goshawk', 'Broad-winged hawk'], 0, 'Sharp-shinned hawks nest only in conifers.'),
      mc('A nest decorated with fresh hemlock in the lowest main fork of a beech:', ['Red-shouldered hawk', 'Osprey', 'Cooper’s hawk', 'Sharp-shinned hawk'], 0, 'Red-shouldered hawk.'),
      mc('A nest shaped like an upside-down haystack of pencil-size sticks:', ['Cooper’s hawk', 'Northern goshawk', 'Red-tailed hawk', 'Bald eagle'], 0, 'Cooper’s hawk.'),
      mc('A small, loose nest in the first main fork halfway up a birch:', ['Broad-winged hawk', 'Northern goshawk', 'Bald eagle', 'Red-tailed hawk'], 0, 'Broad-winged hawk.'),
    ],
  },
  {
    section: NESTS, extra: true, q: 'Raven nest vs crow nest: how do they differ?',
    a: [
      'Raven: large, 50–150 cm wide, thumb-size sticks, lined with hair and grass. Often on a cliff or tower as well as in trees.',
      'Crow: 30–75 cm, fine to medium twigs, shaped like an upside-down helmet, tight to the trunk in the upper third.',
    ],
    test: [
      mc('A nest lined with mammal hair, made of thumb-size sticks:', ['Common raven', 'American crow', 'Broad-winged hawk', 'Squirrel'], 0, 'Raven: larger, thicker sticks and hair.'),
    ],
  },
  {
    n: 5, section: NESTS, q: 'Which birds are cavity nesters?',
    a: [
      'Woodpeckers: ALL of them, and they dig the cavities themselves (primary cavity nesters).',
      'Owls: eastern screech-owl and barred owl; the great horned owl sometimes uses a natural cavity.',
      'American kestrel: old flicker and pileated holes, and nest boxes.',
      'Others: chimney swift (hollow trees), and wood duck, merganser and goldeneye.',
    ],
    test: [
      multi('Which nest in cavities?', ['Pileated woodpecker', 'Eastern screech-owl', 'American kestrel', 'Barred owl', 'Red-tailed hawk', 'Osprey'], [0, 1, 2, 3], 'Hawks and ospreys build stick nests.'),
      mc('Which RAPTOR in the falcon group nests in cavities?', ['American kestrel', 'Merlin', 'Peregrine falcon', 'None'], 0, 'American kestrel.'),
      mc('Which birds dig their own cavities?', ['Woodpeckers', 'Owls', 'Kestrels', 'Swifts'], 0, 'The others move into holes that already exist.'),
    ],
  },

  // ---- Owls & woodpeckers ----
  {
    n: 10, section: OWLS, q: 'Which owl sounds like “who cooks for you, who cooks for y’all”?',
    a: ['Barred owl.', 'It has dark eyes, no ear tufts and a whitish beak.'],
    test: [
      mc('“Who cooks for you, who cooks for y’all?” is the call of the…', ['Barred owl', 'Great horned owl', 'Great gray owl', 'Eastern screech-owl'], 0, 'Barred owl.'),
      mc('Which owl has dark (not yellow) eyes?', ['Barred owl', 'Great horned owl', 'Snowy owl', 'Great gray owl'], 0, 'Barred owl.'),
    ],
  },
  {
    n: 15, section: OWLS, q: 'Which owls nest in old red-tailed hawk nests or use cavities?',
    a: [
      'Great horned owl: old red-tailed hawk nests or natural cavities.',
      'Barred owl: cavities, or old red-shouldered hawk nests.',
      'Eastern screech-owl: cavities and nest boxes.',
      'Great gray owl: old hawk and raven nests.',
      'Owls don’t build their own stick nests. Snowy owls nest on the ground on the tundra.',
    ],
    test: [
      mc('Which owl is known for taking over old red-tailed hawk nests?', ['Great horned owl', 'Snowy owl', 'Eastern screech-owl', 'None; owls build their own'], 0, 'Great horned owl. It also uses natural cavities.'),
      mc('Which owl uses cavities or old RED-SHOULDERED hawk nests?', ['Barred owl', 'Snowy owl', 'Great gray owl', 'Great horned owl'], 0, 'Barred owl.'),
      tf('Owls build their own stick nests.', false, 'They use cavities or old nests.'),
    ],
  },
  {
    section: OWLS, extra: true, q: 'How do you tell the five owls apart?',
    a: [
      'Great horned: large, ear tufts, yellow eyes, white throat, “who-who-who, who-who”.',
      'Great gray: huge round face, white bow tie, no tufts. Hears prey under the snow.',
      'Barred: dark eyes, no tufts, streaked belly.',
      'Eastern screech: small, ear tufts, grey or red.',
      'Snowy: white. Open fields and airports in winter. The heaviest.',
    ],
    test: [
      multi('Which owls have ear tufts?', ['Great horned owl', 'Eastern screech-owl', 'Barred owl', 'Great gray owl', 'Snowy owl'], [0, 1], 'Great horned (large) and screech (small).'),
      mc('Which owl has a white “bow tie” and finds prey under the snow?', ['Great gray owl', 'Snowy owl', 'Barred owl', 'Great horned owl'], 0, 'Great gray owl.'),
    ],
  },
  {
    section: OWLS, extra: true, q: 'How do you tell the woodpeckers apart?',
    a: [
      'Pileated: crow-sized, black, red crest. Big rectangular holes.',
      'Downy: the smallest; its bill is much shorter than its head.',
      'Hairy: like a downy but larger; its bill is about as long as its head.',
      'Red-headed: the whole head is crimson; looks like a flying checkerboard.',
      'Northern flicker: brown with black spots, white rump. Eats ants on the ground.',
      'Yellow-bellied sapsucker: red forehead and throat. Horizontal rows of sap wells.',
    ],
    test: [
      mc('What is the best way to tell a hairy from a downy woodpecker?', ['Bill length compared to the head', 'Colour of the back', 'The red patch', 'The call of the young'], 0, 'Hairy: bill about as long as the head. Downy: much shorter.'),
      mc('Which woodpecker often feeds on ants on the ground?', ['Northern flicker', 'Pileated woodpecker', 'Downy woodpecker', 'Red-headed woodpecker'], 0, 'Northern flicker.'),
      mc('Horizontal rows of small holes are made by the…', ['Yellow-bellied sapsucker', 'Pileated woodpecker', 'Hairy woodpecker', 'Northern flicker'], 0, 'Sap wells.'),
    ],
  },
  {
    n: 23, section: OWLS, q: 'What is a keystone species? Give 2 examples.',
    a: [
      'A species that many others depend on: take it away and the ecosystem changes a lot. Its effect is large for how common it is.',
      'Pileated woodpecker: more than 30 species use its old cavities to nest, roost or den.',
      'Beaver: its dams make ponds and wetlands that fish, birds, amphibians and moose use.',
      'Since 2022, pileated nest cavities are protected by the Migratory Birds regulations.',
    ],
    test: [
      mc('A keystone species is one that…', ['Many other species depend on', 'Is the largest in the forest', 'Is endangered', 'Was introduced from another continent'], 0, 'Its effect on the ecosystem is large compared with its numbers.'),
      multi('Which two keystone species were covered?', ['Pileated woodpecker', 'Beaver', 'Wild turkey', 'Snow bunting', 'Wild pig'], [0, 1], 'Pileated woodpecker (cavities) and beaver (ponds).'),
      mc('Why is the pileated woodpecker a keystone species?', ['More than 30 species use its cavities', 'It is the most common woodpecker', 'It spreads tree seeds', 'It controls the deer population'], 0, 'It makes the large cavities other animals can’t dig.'),
    ],
  },

  // ---- Songbirds & game birds ----
  {
    n: 13, section: BIRDS, q: 'How do you tell a crow from a raven?',
    a: [
      'Raven: larger, WEDGE (diamond) tail, shaggy throat, heavy “Bowie knife” bill, deep CROAK. Often soars.',
      'Crow: smaller, SQUARE or rounded tail, smooth throat, thinner bill, CAW.',
    ],
    test: [
      mc('A large black bird with a wedge-shaped tail croaks as it flies over. It is a…', ['Common raven', 'American crow', 'Turkey vulture', 'Merlin'], 0, 'Wedge tail and croak = raven.'),
      multi('Which describe a RAVEN?', ['Wedge-shaped tail', 'Shaggy throat feathers', 'Heavy bill', 'Square tail', '“Caw” call'], [0, 1, 2], 'A square or rounded tail and a caw are the crow.'),
    ],
  },
  {
    n: 14, section: BIRDS, q: 'Which bird impales its food on hawthorn trees?',
    a: ['Loggerhead shrike.', 'It has no talons to hold prey, so it sticks insects, mice and small birds on hawthorn thorns or barbed wire.', 'It is endangered.'],
    test: [
      mc('Which bird impales its prey on hawthorn thorns?', ['Loggerhead shrike', 'Canada jay', 'American kestrel', 'Evening grosbeak'], 0, 'Loggerhead shrike. Barbed wire works too.'),
    ],
  },
  {
    n: 16, section: BIRDS, q: 'Where do game birds commonly nest?',
    a: [
      'On the GROUND, in a shallow scrape.',
      'Ruffed grouse: at the base of a tree or stump in deciduous or mixed forest.',
      'Spruce grouse: on the ground under conifers.',
      'Wild turkey: on the ground at the base of a tree or in brush.',
      'American woodcock: on the ground in young forest.',
    ],
    test: [
      mc('Where do grouse, turkeys and woodcock nest?', ['On the ground', 'In tree cavities', 'In stick nests high in trees', 'On cliffs'], 0, 'On the ground, so site preparation and harvest in spring can destroy nests.'),
      mc('Which grouse lives in conifer forest and has a red eyebrow?', ['Spruce grouse', 'Ruffed grouse', 'Both', 'Neither'], 0, 'Spruce grouse.'),
    ],
  },
  {
    n: 17, section: BIRDS, q: 'Where do Kirtland’s warblers breed and nest?',
    a: ['In large stands of YOUNG JACK PINE, on sandy soil. They nest on the ground under the low branches.', 'These stands come from fire, so fire suppression took away habitat. Endangered.'],
    test: [
      mc('Kirtland’s warbler nests in…', ['Young jack pine stands', 'Old-growth hemlock', 'Cattail marshes', 'Hollow trees'], 0, 'Young jack pine, which depends on fire or planting.'),
      mc('What is the main reason Kirtland’s warbler lost habitat?', ['Fire suppression', 'Acid rain', 'White-nose syndrome', 'Sap wells'], 0, 'Without fire, there is less young jack pine. Development also takes habitat.'),
    ],
  },
  {
    n: 18, section: BIRDS, q: 'Where do chimney swifts NATURALLY nest and roost?',
    a: ['In large hollow trees and caves, clinging to the vertical walls.', 'They switched to chimneys as old hollow trees were cut. Now old chimneys are being capped or replaced.'],
    test: [
      mc('Before there were chimneys, chimney swifts nested in…', ['Hollow trees and caves', 'Old hawk nests', 'Burrows', 'Dense conifers'], 0, 'Hollow trees and caves: vertical walls to cling to.'),
      tf('Chimney swifts perch on branches like most songbirds.', false, 'They cling to vertical walls.'),
    ],
  },
  {
    n: 19, section: BIRDS, q: 'What display sound do ruffed grouse make?',
    a: ['Drumming: the male beats his wings while standing on a log. It starts slowly and speeds up, like an engine starting.', 'It is not a call; the wings make the sound.'],
    test: [
      mc('The ruffed grouse’s display sound is called…', ['Drumming', 'Peenting', 'Bugling', 'Gobbling'], 0, 'Woodcock and nighthawks peent, elk bugle, turkeys gobble.'),
      mc('How does a ruffed grouse make its display sound?', ['Beating its wings', 'Hitting a tree with its bill', 'With its voice', 'Stamping its feet'], 0, 'Beating its wings on a log.'),
    ],
  },
  {
    n: 20, section: BIRDS, q: 'Which songbird has each of these calls?',
    a: [
      '“Cheeseburger, burger, burger”: black-capped chickadee (also “hey, sweetie” and “chick-a-dee-dee”).',
      '“Oh sweet Canada, Canada, Canada”: white-throated sparrow.',
      '“Here I am, where are you?”: red-eyed vireo.',
    ],
    test: [
      mc('“Cheeseburger, burger, burger” is the…', ['Black-capped chickadee', 'White-throated sparrow', 'Red-eyed vireo', 'Ovenbird'], 0, 'Chickadee.'),
      mc('“Oh sweet Canada, Canada, Canada” is the…', ['White-throated sparrow', 'Canada warbler', 'Canada jay', 'Song sparrow'], 0, 'White-throated sparrow.'),
      mc('“Here I am, where are you?” is the…', ['Red-eyed vireo', 'Robin', 'Eastern wood-pewee', 'Black-capped chickadee'], 0, 'Red-eyed vireo.'),
    ],
  },
  {
    section: BIRDS, extra: true, q: 'What are the other songs and calls from the lecture?',
    a: [
      'Ovenbird: “tea-cher, TEA-cher, TEA-CHER”, getting louder.',
      'Robin: “cheerily, cheer up”.',
      'Northern cardinal: “cheer, cheer, birdie, birdie”.',
      'Red-breasted nuthatch: “yank, yank”.',
      'Olive-sided flycatcher: “quick, three beers!”.',
      'Eastern wood-pewee: “pee-a-wee”.',
      'Common nighthawk and American woodcock: “peent”.',
      'Chickadee: the more “dees”, the bigger the threat.',
    ],
    test: [
      mc('“Quick, three beers!” is the…', ['Olive-sided flycatcher', 'Ovenbird', 'Northern cardinal', 'Red-breasted nuthatch'], 0, 'Olive-sided flycatcher.'),
      mc('“Tea-cher, TEA-cher, TEA-CHER” is the…', ['Ovenbird', 'Robin', 'Song sparrow', 'Red-eyed vireo'], 0, 'Ovenbird.'),
      mc('Extra “dees” at the end of a chickadee’s call mean…', ['A bigger threat nearby', 'Food has been found', 'It is mating season', 'Rain is coming'], 0, 'More dees, more danger.'),
    ],
  },

  // ---- Species at risk & invasives ----
  { ...borrow(WILDLIFE, 'Species at Risk Act: what is it, and what are the 4 levels?', 21, SAR) },
  {
    n: 21, section: SAR, q: 'Which raptors are species at risk, and why?',
    a: [
      'Golden eagle: ENDANGERED. Very few breeding pairs in Ontario.',
      'Bald eagle: SPECIAL CONCERN. DDT and habitat loss; recovering.',
      'Peregrine falcon: SPECIAL CONCERN. DDT thinned its eggshells; recovering.',
      'None of the owls in the lecture are at risk.',
    ],
    check: `${SAR_NOTE} The reasons for the two eagles are partly filled in.`,
    test: [
      mc('Which raptor is ENDANGERED?', ['Golden eagle', 'Bald eagle', 'Peregrine falcon', 'Osprey'], 0, 'Golden eagle.'),
      multi('Which raptors are SPECIAL CONCERN?', ['Bald eagle', 'Peregrine falcon', 'Golden eagle', 'Red-tailed hawk', 'Broad-winged hawk'], [0, 1], 'Bald eagle and peregrine falcon.'),
    ],
  },
  {
    n: 21, section: SAR, q: 'Which songbirds, game birds and woodpeckers are species at risk, and why?',
    a: [
      'ENDANGERED – Kirtland’s warbler: lost young jack pine (fire suppression, development).',
      'ENDANGERED – loggerhead shrike: grassland lost to crops, development and forest growing in.',
      'THREATENED – chimney swift: fewer flying insects; chimneys capped or replaced.',
      'THREATENED – eastern whip-poor-will: habitat loss, cars, pesticides, cats.',
      'SPECIAL CONCERN – red-headed woodpecker: dead trees removed, starlings take its cavities, collisions.',
      'SPECIAL CONCERN – common nighthawk: insecticides, fire suppression, agriculture.',
      'SPECIAL CONCERN – Canada warbler: forest loss on its South American wintering grounds.',
      'SPECIAL CONCERN – evening grosbeak (budworm control, collisions), eastern wood-pewee and olive-sided flycatcher (cause unclear).',
    ],
    check: SAR_NOTE,
    test: [
      multi('Which birds are ENDANGERED?', ['Kirtland’s warbler', 'Loggerhead shrike', 'Chimney swift', 'Canada warbler', 'Common nighthawk'], [0, 1], 'Kirtland’s warbler and loggerhead shrike.'),
      multi('Which birds are THREATENED?', ['Chimney swift', 'Eastern whip-poor-will', 'Loggerhead shrike', 'Evening grosbeak', 'Red-headed woodpecker'], [0, 1], 'Chimney swift and whip-poor-will.'),
      mc('Why is the loggerhead shrike at risk?', ['Loss of grassland', 'Loss of old-growth pine', 'White-nose syndrome', 'Overhunting'], 0, 'Grassland turned into crops, development or forest.'),
      mc('Which woodpecker is at risk?', ['Red-headed woodpecker', 'Pileated woodpecker', 'Downy woodpecker', 'Northern flicker'], 0, 'Special Concern on the slide.'),
      mc('Canada warblers are declining mainly because of…', ['Forest loss where they winter in South America', 'Capped chimneys', 'Competition with starlings', 'Lead poisoning'], 0, 'South American deforestation.'),
    ],
  },
  {
    n: 21, section: SAR, q: 'Which fur bearers and ungulates are species at risk, and why?',
    a: [
      'ENDANGERED – little brown myotis: white-nose syndrome (a fungus) and disturbed hibernacula.',
      'ENDANGERED – cougar: habitat loss and being killed by people.',
      'THREATENED – wolverine: needs huge remote areas; sensitive to roads and people.',
      'THREATENED – eastern (Algonquin) wolf: about 500 left; breeds with coyotes; hunting and trapping. Needs a genetic test to identify.',
      'Western species on the slides: plains bison (Threatened), wood bison (Special Concern), grizzly bear.',
      'Grey wolf: Not at Risk.',
    ],
    check: `${SAR_NOTE} The slides list the grizzly as Endangered and give caribou no status; elsewhere western grizzlies are Special Concern and boreal caribou are Threatened.`,
    test: [
      mc('Which disease is wiping out little brown myotis?', ['White-nose syndrome', 'Chronic wasting disease', 'Rabies', 'Distemper'], 0, 'A fungus that grows on hibernating bats.'),
      multi('Which are THREATENED?', ['Wolverine', 'Eastern (Algonquin) wolf', 'Little brown myotis', 'Grey wolf', 'Black bear'], [0, 1], 'The myotis is Endangered; the grey wolf is Not at Risk.'),
      multi('Which are ENDANGERED in Ontario?', ['Little brown myotis', 'Cougar', 'Wolverine', 'Lynx', 'Fisher'], [0, 1], 'Little brown myotis and cougar.'),
      tf('An eastern (Algonquin) wolf can be confirmed just by looking at it.', false, 'It takes a genetic test: it looks like a wolf–coyote cross.'),
    ],
  },
  {
    n: 21, section: SAR, q: 'Which plants and trees are species at risk, and why?',
    a: [
      'American ginseng: ENDANGERED. Dug up and sold, plus habitat loss.',
      'Butternut: ENDANGERED. Butternut canker, a fungus.',
      'Black ash: ENDANGERED in Ontario. Emerald ash borer.',
      'Kentucky coffee-tree: THREATENED. Few, scattered stands in southwestern Ontario.',
    ],
    check: 'The final lectures have no plant list. Your notes say the instructor may list some trees and ask which one is endangered or threatened, so these are filled in from general knowledge. Ask which plants she means.',
    test: [
      mc('Butternut is endangered mainly because of…', ['Butternut canker', 'Emerald ash borer', 'Beech bark disease', 'Overharvesting'], 0, 'A fungus.'),
      mc('Which forest plant is endangered because people dig it up to sell?', ['American ginseng', 'Trillium', 'Garlic mustard', 'Wintergreen'], 0, 'American ginseng.'),
      multi('Which trees are species at risk in Ontario?', ['Butternut', 'Black ash', 'Trembling aspen', 'Balsam fir', 'Sugar maple'], [0, 1], 'Butternut and black ash.'),
    ],
  },
  { ...borrow(WILDLIFE, 'Be able to identify/name the shoreline and aquatic bird SAR species.', 21, SAR) },
  { ...borrow(WILDLIFE, 'Be able to identify/name the reptile and amphibian SAR species.', 21, SAR) },
  {
    n: 22, section: SAR, q: 'Which invasive ANIMALS should you know?',
    a: [
      'Wild pig: the one in the final lectures. Rooting, erosion, disease, competition with deer and bears, crop damage.',
      'Round goby and sea lamprey: invasive fish in the Great Lakes, from the fish lecture.',
      'European starling: takes cavities from the red-headed woodpecker.',
    ],
    check: 'Only the wild pig is labelled INVASIVE in the final lectures. The starling is there as a competitor, and its being invasive is general knowledge.',
    test: [
      mc('Which ungulate in the lecture is invasive?', ['Wild pig', 'Elk', 'Caribou', 'Mountain goat'], 0, 'Wild pig. Elk were native and brought back.'),
      multi('What damage do wild pigs do?', ['Rooting up soil', 'Crop damage', 'Spreading disease', 'Competing with native wildlife', 'Girdling tree trunks'], [0, 1, 2, 3], 'Rooting, erosion, disease, competition and crop damage.'),
      mc('How do wild pigs mostly get to new areas?', ['People bring them in', 'They float down rivers', 'Birds carry them', 'They follow the moose'], 0, 'Mainly human introduction, then natural spread.'),
    ],
  },
  {
    n: 22, section: SAR, q: 'Which invasive PLANTS should you know, and how do invasives spread?',
    a: [
      'Forest: garlic mustard, dog-strangling vine, Japanese knotweed, European buckthorn.',
      'Wetland: phragmites, purple loosestrife.',
      'They spread by firewood, trail use, boating, gardening, ship ballast, released pets and canals.',
    ],
    check: 'The ways they spread are from your invasive species notes. The plant list is filled in from general knowledge and the Forest Health review.',
    test: [
      multi('Which are invasive plants in Ontario?', ['Garlic mustard', 'Dog-strangling vine', 'Phragmites', 'White trillium', 'American ginseng'], [0, 1, 2], 'Trillium and ginseng are native.'),
      multi('Which are ways invasive species spread?', ['Moving firewood', 'Boats and trailers', 'Garden plants', 'Ship ballast water', 'Prescribed burning'], [0, 1, 2, 3], 'All moved by people.'),
    ],
  },
  borrow(FOREST_HEALTH_FINAL, 'What is an invasive species?', 22, SAR),
  borrow(FOREST_HEALTH_FINAL, 'What ground-cover invasives were covered, and why are they a problem?', 22, SAR),

  // ---- Deer, moose & fur bearers ----
  {
    n: 24, section: MAMMALS, q: 'What is critical thermal cover for deer and moose?',
    a: [
      'Dense conifer cover that gets them through winter: it blocks wind, keeps nights warmer and catches snow so it is shallower underneath.',
      'Deer: conifer clumps with touching crowns, 10 m or taller, near food, often on south-facing slopes.',
      'Moose: move into dense conifer when snow is deeper than about 60 cm, and can hardly move past 90 cm.',
      'Moose also use shade and water to stay cool in summer.',
    ],
    test: [
      multi('What does winter conifer cover do for deer?', ['Blocks wind', 'Makes snow shallower', 'Keeps nights warmer', 'Grows new antlers'], [0, 1, 2], 'Less energy used to move and keep warm.'),
      mc('Moose are restricted to dense conifer when the snow is deeper than about…', ['60 cm', '10 cm', '30 cm', '150 cm'], 0, 'Restricted above 60 cm; confined above 90 cm.'),
      typed('Above what snow depth (cm) are moose confined?', ['90'], 'About 90 cm.'),
    ],
  },
  {
    n: 28, section: MAMMALS, q: 'Deer yards: which tree species are best to keep?',
    a: [
      'BEST: hemlock, red spruce, cedar.',
      'GOOD: white spruce, balsam fir, white pine, upland black spruce.',
      'POOR: lowland black spruce, red pine, jack pine.',
      'Keep clumps of 3–5 trees, 10 m or taller, with crowns that touch.',
      'Cedar and hemlock are also winter food.',
    ],
    test: [
      multi('Which trees are BEST to keep in a deer yard?', ['Hemlock', 'Cedar', 'Red spruce', 'Jack pine', 'Red pine', 'White birch'], [0, 1, 2], 'Dense crowns that catch snow.'),
      multi('Which conifers are POOR thermal cover?', ['Jack pine', 'Red pine', 'Hemlock', 'Cedar', 'Balsam fir'], [0, 1], 'Open crowns let the snow and wind through.'),
      mc('When marking in a deer yard, keep conifers…', ['In clumps of 3–5 with touching crowns', 'Evenly spaced and far apart', 'Only along the road', 'Only if under 5 m tall'], 0, 'Clumps catch the snow.'),
    ],
  },
  {
    section: MAMMALS, extra: true, q: 'How do antlers grow, and which ungulates grow them?',
    a: [
      'Antlers are shed and regrown every year. Growth starts in April or May, under velvet; the velvet dies around the fall equinox and is rubbed off.',
      'Deer, moose and elk: only males. Caribou: males AND females.',
      'Ungulate = hoofed animal.',
    ],
    test: [
      mc('In which species do FEMALES usually grow antlers?', ['Caribou', 'Moose', 'Elk', 'White-tailed deer'], 0, 'Caribou.'),
      tf('White-tailed bucks keep the same antlers for life.', false, 'They shed and regrow them every year.'),
      mc('An ungulate is…', ['A hoofed animal', 'A gnawing animal', 'A meat eater', 'A hibernating animal'], 0, 'Hoofed: deer, moose, elk, caribou, bison, pigs.'),
    ],
  },
  {
    section: MAMMALS, extra: true, q: 'What is chronic wasting disease (CWD)?',
    a: [
      'A fatal disease of the deer family, caused by prions (misfolded proteins).',
      'Signs: weight loss, tremors, drooling, drooping head, no fear of people.',
      'Not found in Ontario’s wild animals so far (more than 16,000 tested since 2002).',
    ],
    test: [
      mc('CWD is caused by…', ['Prions', 'A fungus', 'A virus', 'Ticks'], 0, 'Misfolded proteins. It is always fatal.'),
      tf('CWD has been confirmed in Ontario’s wild deer.', false, 'Not according to the lecture.'),
    ],
  },
  {
    section: MAMMALS, extra: true, q: 'What happened to elk in Ontario?',
    a: ['Wiped out in Ontario by the late 1800s.', 'Brought back in 1998–2001 in four areas, including Bancroft–North Hastings.', 'Limited hunting since 2011.'],
    test: [
      mc('Elk in Ontario were…', ['Wiped out, then reintroduced in 1998–2001', 'Never present', 'Always common', 'Introduced as an invasive'], 0, 'A native species brought back.'),
    ],
  },
  {
    n: 25, section: MAMMALS, q: 'Beaver dam vs beaver lodge vs muskrat house: what is the difference?',
    a: [
      'Beaver DAM: sticks and mud ACROSS moving water. It holds back the pond.',
      'Beaver LODGE: a dome of sticks and mud the beavers LIVE in, with underwater entrances and an air hole on top.',
      'MUSKRAT house: a smaller mound of cattails and bulrushes, with no logs. Muskrats don’t build dams.',
    ],
    test: [
      mc('What holds back the water to make a pond?', ['Beaver dam', 'Beaver lodge', 'Muskrat house', 'Otter slide'], 0, 'The dam. The lodge is the home.'),
      mc('A small mound of cattails and bulrushes in a marsh is a…', ['Muskrat house', 'Beaver lodge', 'Beaver dam', 'Heron nest'], 0, 'Plants, not logs.'),
      mc('How do beavers get into their lodge?', ['Through underwater entrances', 'Through a hole in the top', 'Through a door on the shore', 'From the dam'], 0, 'The top hole is only for air.'),
    ],
  },
  {
    section: MAMMALS, extra: true, q: 'Beaver vs muskrat: how do you tell the animals apart?',
    a: [
      'Beaver: the largest rodent in North America, with a wide, flat, paddle-shaped tail (flat from top to bottom). Slaps its tail as an alarm. Cuts about 216 trees a year.',
      'Muskrat: about 1 kg, with a long thin tail flattened from side to side.',
    ],
    test: [
      mc('A muskrat’s tail is…', ['Thin and flattened from side to side', 'Wide, flat and paddle-shaped', 'Bushy', 'Very short'], 0, 'The paddle tail is the beaver.'),
    ],
  },
  borrow(WILDLIFE, 'Aquatic areas: MAFAs and beaver habitat. What are they and how are they managed?', 25, MAMMALS),
  {
    n: 26, section: MAMMALS, q: 'Which animals have a seasonal fur colour change?',
    a: [
      'Snowshoe hare: brown in summer, white in winter.',
      'Long-tailed weasel: brown to white, WITH a black tail tip.',
      'Least weasel: brown to white, with NO black tail tip.',
      'No change: mink, marten, fisher and cottontail.',
    ],
    test: [
      multi('Which turn white in winter?', ['Snowshoe hare', 'Least weasel', 'Long-tailed weasel', 'Mink', 'Eastern cottontail', 'Fisher'], [0, 1, 2], 'The hare and the weasels.'),
      mc('A white weasel with a black tail tip is a…', ['Long-tailed weasel', 'Least weasel', 'Mink', 'Marten'], 0, 'The least weasel has no black tip.'),
      mc('Which rabbit or hare stays brown all winter?', ['Eastern cottontail', 'Snowshoe hare', 'Both', 'Neither'], 0, 'Cottontail.'),
    ],
  },
  {
    n: 27, section: MAMMALS, q: 'What are the rules for trapping in Ontario?',
    a: [
      'Complete the Fur Harvest, Fur Management and Conservation course.',
      'Hold a trapping licence. It names the area you can trap and your quotas.',
      'Trap only in open season, within your quotas.',
      'Only on the land on your licence; get the landowner’s WRITTEN permission on private land.',
      'Use certified humane traps.',
      'Report your harvest every year.',
      'The law is the Fish and Wildlife Conservation Act, 1997.',
    ],
    test: [
      multi('What do you need to trap in Ontario?', ['The fur harvest course', 'A trapping licence', 'Written permission on private land', 'Certified humane traps', 'A tree marking certificate'], [0, 1, 2, 3], 'Course, licence, permission and certified traps, plus a yearly report.'),
      mc('Which law covers trapping in Ontario?', ['Fish and Wildlife Conservation Act', 'Crown Forest Sustainability Act', 'Fisheries Act', 'Migratory Birds Convention Act'], 0, 'Fish and Wildlife Conservation Act, 1997.'),
      tf('Trappers must report their harvest every year.', true, 'It is used to set quotas.'),
    ],
  },
  {
    n: 29, section: MAMMALS, q: 'Tracking: what signs do animals leave?',
    a: [
      'Scrape: litter pawed down to bare soil by a buck in the rut.',
      'Rub: bark stripped off a small tree by a buck’s antlers.',
      'Browse: bitten twigs. Deer and moose have no upper front teeth, so they leave RAGGED, torn ends. Hares and rabbits leave a CLEAN, angled cut.',
      'Tracks: shape, number of toes, claw marks and pattern.',
      'Scat: pellets = plant eaters; rope-like with hair = meat eaters; seeds and berries = bears.',
      'Also: beds, trails, dens, slides, gnawed trees and claw marks.',
    ],
    check: 'The clean, angled cut for hares is general knowledge; the slides show moose and deer browse.',
    test: [
      mc('A patch of soil pawed bare under a low branch in fall is a deer…', ['Scrape', 'Rub', 'Bed', 'Yard'], 0, 'A rub is on a tree trunk.'),
      mc('Twigs bitten off with a ragged, torn end were browsed by…', ['Deer or moose', 'Snowshoe hare', 'Beaver', 'Porcupine'], 0, 'No upper front teeth, so they tear.'),
      mc('Rope-like scat full of hair came from a…', ['Wolf or coyote', 'Deer', 'Beaver', 'Grouse'], 0, 'A meat eater.'),
    ],
  },
  {
    n: 29, section: MAMMALS, q: 'How do you read tracks?',
    a: [
      'Stride: the distance from one track to the next. Straddle: the width of the trail.',
      'Cats (bobcat, lynx, cougar): 4 toes, round, NO claw marks.',
      'Dogs (fox, coyote, wolf): 4 toes, longer than wide, claw marks show.',
      'Weasel family (marten, fisher, otter, wolverine) and bears: 5 toes.',
      'Hares: the big hind feet land ahead of the small front feet.',
      'Ungulates: two toes (a split hoof).',
    ],
    test: [
      mc('Straddle is…', ['The width of the trail', 'The distance between tracks', 'The depth of a track', 'The number of toes'], 0, 'Stride is the distance between tracks.'),
      mc('A round track with 4 toes and no claw marks is from a…', ['Cat', 'Dog', 'Bear', 'Weasel'], 0, 'Cats pull in their claws.'),
      multi('Which leave 5-toed tracks?', ['Fisher', 'Black bear', 'Otter', 'Coyote', 'Bobcat'], [0, 1, 2], 'Dogs and cats show 4 toes.'),
    ],
  },
  {
    section: MAMMALS, extra: true, q: 'Lynx vs bobcat: how do you tell them apart?',
    a: [
      'Lynx: long ear tufts, huge furry feet, tail tip black all the way around. Deep snow; eats mostly snowshoe hare, so their numbers rise and fall together.',
      'Bobcat: short tufts, smaller feet, spotted coat, tail tip black on top only. Not good in deep snow.',
    ],
    test: [
      mc('Which cat has huge feet and depends on snowshoe hare?', ['Canada lynx', 'Bobcat', 'Cougar', 'All three'], 0, 'Lynx.'),
    ],
  },
  {
    section: MAMMALS, extra: true, q: 'Marten vs fisher: how do you tell them apart?',
    a: [
      'Marten: smaller, golden brown, large ears, orange throat patch. Old conifer forest.',
      'Fisher: larger, dark brown, small rounded ears. One of the few animals that hunts porcupines, and it rarely eats fish.',
    ],
    test: [
      mc('Which animal hunts porcupines?', ['Fisher', 'Marten', 'River otter', 'Mink'], 0, 'Fisher.'),
      mc('Which one has an orange throat patch and needs old conifer forest?', ['Marten', 'Fisher', 'Wolverine', 'Mink'], 0, 'Marten.'),
    ],
  },
  {
    section: MAMMALS, extra: true, q: 'Black bear vs grizzly: how do you tell them apart?',
    a: [
      'Black bear: no hump, straight face, shorter curved claws. The only bear in this part of Ontario. About 75% of its food is plants.',
      'Grizzly: shoulder hump, dished face, long claws. Western Canada.',
      'Colour doesn’t work: black bears can be brown or blond.',
    ],
    test: [
      mc('A shoulder hump and dished face mean a…', ['Grizzly bear', 'Black bear', 'Wolverine', 'Polar bear'], 0, 'Grizzly.'),
      tf('You can always tell the two bears apart by colour.', false, 'Black bears come in brown and blond too.'),
    ],
  },
  {
    section: MAMMALS, extra: true, q: 'How is radio telemetry used on wildlife?',
    a: [
      'A transmitter on the animal sends a signal to an antenna and receiver, to find it, map its range and follow migration.',
      'Triangulation: take bearings from two or more spots; the animal is where they cross.',
      'The tag should weigh no more than 5% of the animal’s body weight.',
      'Motus: a network of towers that tracks small tagged birds and bats.',
    ],
    test: [
      typed('A tag should weigh no more than what percent of the animal’s body weight?', ['5'], '5% or less.'),
      mc('Finding an animal from bearings taken at two or more places is…', ['Triangulation', 'Stratification', 'Declination', 'Pacing'], 0, 'The animal is where the bearings cross.'),
    ],
  },

  // ---- Photo ID ----
  ...raptorCards(PHOTOS),
  ...wildlifePhotos(PHOTOS),
];

const SORTS: SortDrill[] = [
  {
    id: 'raptor-groups', title: 'Raptor groups', prompt: 'Put each raptor in its group.', bins: ['Buteo', 'Accipiter', 'Falcon', 'None of these'],
    items: [
      { label: 'Red-tailed hawk', bin: 'Buteo' }, { label: 'Red-shouldered hawk', bin: 'Buteo' }, { label: 'Broad-winged hawk', bin: 'Buteo' },
      { label: 'Northern goshawk', bin: 'Accipiter' }, { label: 'Cooper’s hawk', bin: 'Accipiter' }, { label: 'Sharp-shinned hawk', bin: 'Accipiter' },
      { label: 'Peregrine', bin: 'Falcon' }, { label: 'American kestrel', bin: 'Falcon' }, { label: 'Merlin', bin: 'Falcon' },
      { label: 'Osprey', bin: 'None of these' }, { label: 'Northern harrier', bin: 'None of these' }, { label: 'Turkey vulture', bin: 'None of these' },
    ],
  },
  {
    id: 'sar-status', title: 'Species at risk', prompt: 'What status does the lecture give each species?', bins: ['Endangered', 'Threatened', 'Special Concern', 'Not at risk'],
    items: [
      { label: 'Golden eagle', bin: 'Endangered' }, { label: 'Kirtland’s warbler', bin: 'Endangered' }, { label: 'Loggerhead shrike', bin: 'Endangered' },
      { label: 'Little brown myotis', bin: 'Endangered' }, { label: 'Cougar', bin: 'Endangered' },
      { label: 'Chimney swift', bin: 'Threatened' }, { label: 'Eastern whip-poor-will', bin: 'Threatened' }, { label: 'Wolverine', bin: 'Threatened' }, { label: 'Eastern (Algonquin) wolf', bin: 'Threatened' },
      { label: 'Bald eagle', bin: 'Special Concern' }, { label: 'Peregrine falcon', bin: 'Special Concern' }, { label: 'Red-headed woodpecker', bin: 'Special Concern' },
      { label: 'Common nighthawk', bin: 'Special Concern' }, { label: 'Canada warbler', bin: 'Special Concern' }, { label: 'Evening grosbeak', bin: 'Special Concern' }, { label: 'Eastern wood-pewee', bin: 'Special Concern' }, { label: 'Olive-sided flycatcher', bin: 'Special Concern' },
      { label: 'Grey wolf', bin: 'Not at risk' }, { label: 'Pileated woodpecker', bin: 'Not at risk' },
    ],
  },
  {
    id: 'nest-sites', title: 'Where do they nest?', prompt: 'Put each bird where it nests.', bins: ['Cavity or hollow tree', 'Stick nest', 'On the ground'],
    items: [
      { label: 'Pileated woodpecker', bin: 'Cavity or hollow tree' }, { label: 'American kestrel', bin: 'Cavity or hollow tree' }, { label: 'Eastern screech-owl', bin: 'Cavity or hollow tree' }, { label: 'Chimney swift', bin: 'Cavity or hollow tree' },
      { label: 'Osprey', bin: 'Stick nest' }, { label: 'Great blue heron', bin: 'Stick nest' }, { label: 'Red-tailed hawk', bin: 'Stick nest' }, { label: 'Common raven', bin: 'Stick nest' }, { label: 'Great gray owl', bin: 'Stick nest' },
      { label: 'Ruffed grouse', bin: 'On the ground' }, { label: 'Wild turkey', bin: 'On the ground' }, { label: 'Northern harrier', bin: 'On the ground' }, { label: 'Kirtland’s warbler', bin: 'On the ground' }, { label: 'American woodcock', bin: 'On the ground' },
    ],
  },
  {
    id: 'thermal-cover', title: 'Deer yard trees', prompt: 'How good is each tree as winter cover for deer?', bins: ['Best', 'Good', 'Poor'],
    items: [
      { label: 'Hemlock', bin: 'Best' }, { label: 'Red spruce', bin: 'Best' }, { label: 'Cedar', bin: 'Best' },
      { label: 'White spruce', bin: 'Good' }, { label: 'Balsam fir', bin: 'Good' }, { label: 'White pine', bin: 'Good' }, { label: 'Upland black spruce', bin: 'Good' },
      { label: 'Lowland black spruce', bin: 'Poor' }, { label: 'Red pine', bin: 'Poor' }, { label: 'Jack pine', bin: 'Poor' },
    ],
  },
  {
    id: 'winter-coat', title: 'Winter coats', prompt: 'Does it turn white in winter?', bins: ['Turns white', 'Stays dark'],
    items: [
      { label: 'Snowshoe hare', bin: 'Turns white' }, { label: 'Least weasel', bin: 'Turns white' }, { label: 'Long-tailed weasel', bin: 'Turns white' },
      { label: 'Mink', bin: 'Stays dark' }, { label: 'Eastern cottontail', bin: 'Stays dark' }, { label: 'Marten', bin: 'Stays dark' }, { label: 'Fisher', bin: 'Stays dark' },
    ],
  },
];

const RANKS: RankDrill[] = [
  {
    id: 'report-nest', title: 'Report a nest', prompt: 'Put the steps in order.',
    order: ['Record the GPS location', 'Mark the tree with a blue N or flagging', 'Take a picture', 'Fill out the form', 'Send it to the OMNRF'],
    explain: 'In practice the first three all happen at the tree; the point is not to miss any of them.',
  },
  {
    id: 'nest-size', title: 'Nest size', prompt: 'Put the nests in order, widest first.',
    order: ['Bald eagle', 'Osprey', 'Red-tailed hawk', 'Sharp-shinned hawk'],
    explain: 'About 3 m, 2.5 m, 70–150 cm and 45–65 cm.',
  },
];

export const WILDLIFE_FINAL: StudyGuide = {
  id: 'wildlife-final', sections: [RAPTOR, NESTS, OWLS, BIRDS, SAR, MAMMALS, PHOTOS], allLabel: 'All topics',
  cards: CARDS, sorts: SORTS, ranks: RANKS,
};
