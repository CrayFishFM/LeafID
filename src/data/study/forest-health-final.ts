/**
 * Forest Health final test review (FOR7322), from the final test review slides and the lectures from the
 * midterm onwards: Conifer Defects, White Pine Blister Rust, Tree Vigour and Quality Potential, Intro to
 * Forest Entomology, and Pest Management and Control. The test is multiple choice.
 */
import { mc, multi, order, tf, typed, type RankDrill, type SortDrill, type StudyCard, type StudyGuide } from './types';

const CONIFER = 'Conifer defects';
const RUST = 'White pine blister rust';
const VIGOUR = 'Tree vigour & potential';
const INSECTS = 'Insects';
const CONTROL = 'Surveys & control';
const INVASIVE = 'Invasive species';

const CARDS: StudyCard[] = [
  // ---- Conifer defects ----
  {
    section: CONIFER, q: 'What do major, moderate and minor conifer defects mean?',
    a: [
      'Major: reduces quality potential; the tree will degrade rapidly. Always UGS.',
      'Moderate: reduces quality potential; the tree will degrade slowly. AGS or UGS.',
      'Minor: the tree will maintain quality over the cutting cycle. AGS.',
    ],
    test: [
      mc('A conifer with a MAJOR defect will…', ['Maintain quality over the cutting cycle', 'Degrade slowly', 'Degrade rapidly', 'Improve after release'], 2, 'Major = degrades rapidly = UGS.'),
      mc('A conifer with a MODERATE defect will…', ['Degrade rapidly', 'Degrade slowly', 'Maintain quality over the cutting cycle', 'Die within a year'], 1, 'Moderate = degrades slowly; can be AGS or UGS.'),
      mc('A conifer with only MINOR defects is…', ['Always UGS', 'AGS: it maintains quality over the cutting cycle', 'Marked for removal', 'A cavity tree'], 1, 'Minor defects: the tree keeps its quality over the cutting cycle.'),
      typed('What does UGS stand for?', ['Unacceptable Growing Stock'], 'Unacceptable Growing Stock. AGS = Acceptable Growing Stock.', ['Acceptable Growing Stock']),
    ],
  },
  {
    section: CONIFER, q: 'Which conifer defects are MAJOR?',
    a: [
      'Root rots: Fomes root rot, shoestring root rot (Armillaria), tomentosus root rot.',
      'Stem rots: velvet-top fungus, red ring rot.',
      'White pine blister rust (on the main stem).',
      'Barrelling (butt flare): an unusual change in lower-bole taper.',
      'Wounds larger than 1000 cm².',
    ],
    test: [
      multi('Select all the MAJOR conifer defects.', ['Fomes root rot', 'White pine weevil', 'Red ring rot', 'Barrelling (butt flare)', 'Lightning injury', 'Velvet-top fungus'], [0, 2, 3, 5], 'Root rots, velvet-top, red ring rot, barrelling and blister rust on the stem are major. Weevil and lightning are moderate.'),
      mc('Barrelling (butt flare) is…', ['A minor defect', 'An unusual change in lower-bole taper; a major defect', 'Caused by white pine weevil', 'A cavity tree'], 1, 'Barrelling = unusual lower-bole taper, a sign of internal rot. Major.'),
      mc('Which root rot shows white mycelial felt under the bark?', ['Tomentosus root rot', 'Shoestring root rot (Armillaria)', 'Red ring rot', 'Velvet-top'], 1, 'Armillaria (shoestring root rot) forms white mycelial felt (fans) under the bark.'),
      mc('An above-ground symptom of Fomes root rot is…', ['Fading crowns', 'Church-door scar', 'Crooked leader', 'Burls'], 0, 'Fading crowns are an above-ground symptom of advanced root decay.'),
    ],
  },
  {
    section: CONIFER, q: 'Which conifer defects are MODERATE?',
    a: [
      'White pine weevil; pine engraver beetle (Ips pini); feeding damage (porcupine, sapsucker).',
      'Broken or dead top / crown dieback (UGS if more than 50% of the crown is lost).',
      'Lightning injury; fire scar (“church door” on one side); root wounds; mechanical damage (smaller than 1000 cm²); lean > 10°.',
      'White pine blister rust only on the side branches.',
    ],
    test: [
      multi('Select all the MODERATE conifer defects.', ['White pine weevil', 'Pine engraver beetle', 'Tomentosus root rot', 'Lean > 10°', 'Sweep', 'Fire scar'], [0, 1, 3, 5], 'Tomentosus is major; sweep is minor.'),
      mc('A conifer with a broken or dead top becomes UGS when…', ['Any of the crown is lost', 'More than 25% of the crown is lost', 'More than 50% of the crown is lost', 'Never'], 2, 'UGS if more than 50% of the crown is lost.'),
      mc('A conifer fire scar typically looks like…', ['A “church door” on one side of the stem', 'White felt under the bark', 'Spindle-shaped swellings on branches', 'A crooked leader'], 0, '“Church door” scar on one side. Moderate.'),
      mc('Lean in a conifer becomes a moderate defect when it is more than…', ['5°', '10°', '20°', '45°'], 1, 'Lean > 10° is moderate.'),
      mc('A stem wound on a conifer is MAJOR when larger than…', ['100 cm²', '500 cm²', '1000 cm²', '5000 cm²'], 2, '> 1000 cm² (about 32 × 32 cm) is major; smaller is moderate.'),
      tf('Mechanical damage can be a problem in plantations.', true, 'Moderate defect; common from equipment in plantations.'),
    ],
  },
  {
    section: CONIFER, q: 'Which conifer defects are MINOR?',
    a: ['Burls, crook and sweep. The tree maintains quality over the cutting cycle (AGS).'],
    test: [
      multi('Select all the MINOR conifer defects.', ['Burl', 'Crook', 'Sweep', 'Red ring rot', 'Lightning injury'], [0, 1, 2], 'Burl, crook and sweep are minor.'),
    ],
  },
  {
    section: CONIFER, q: 'How does white pine weevil affect white pine, and how do you avoid it?',
    a: [
      'Larvae kill the leader, so a side branch takes over: crooked, forked stems. Moderate defect.',
      'Weevils prefer leaders in full sunlight. Do not clearcut white pine: grow it under a shelterwood (partial sunlight).',
    ],
    test: [
      mc('To reduce white pine weevil damage, white pine should be grown…', ['In a clearcut, full sunlight', 'Under a shelterwood, partial sunlight', 'Only on wet sites', 'With Ribes nearby'], 1, 'Do not clearcut white pine; shelterwood-grown pine has fewer weeviled leaders.'),
      mc('White pine weevil is a…', ['Major defect', 'Moderate defect', 'Minor defect', 'Not a defect'], 1, 'Moderate.'),
    ],
  },

  // ---- White pine blister rust ----
  {
    section: RUST, q: 'What is white pine blister rust?',
    a: [
      'An invasive fungus (Cronartium ribicola) native to Asia, first found in Ontario in 1914.',
      'Attacks five-needle pines; in Ontario, eastern white pine. All ages are susceptible.',
      'Lower branches are most prone to infection; younger trees are at greatest risk of death.',
    ],
    test: [
      mc('White pine blister rust is caused by…', ['An insect', 'A fungus', 'A bacterium', 'A virus'], 1, 'The fungus Cronartium ribicola.'),
      mc('White pine blister rust is native to…', ['Ontario', 'Europe', 'Asia', 'South America'], 2, 'Native to Asia; reached Ontario (via Europe) by 1914.'),
      mc('Which trees does blister rust attack?', ['Two-needle pines', 'Five-needle pines', 'Spruce and fir', 'All conifers'], 1, 'Five-needle pines, e.g. eastern white pine.'),
      tf('Younger white pine are at greater risk of being killed by blister rust.', true, 'The needles are close to the main stem, so infections reach the stem quickly.'),
    ],
  },
  {
    section: RUST, q: 'How does white pine blister rust spread?',
    a: [
      'It cannot spread pine to pine. It needs an alternate host: Ribes (currants and gooseberries).',
      'Spores from pine cankers (aeciospores) blow to Ribes leaves in spring; they can travel hundreds of km.',
      'In late summer and fall, Ribes leaves release basidiospores that infect pine needles (they only travel a few km).',
      'The fungus grows from the needle into the branch, then towards the main stem. Blisters appear 3–6 years after infection.',
    ],
    test: [
      mc('The alternate host of white pine blister rust is…', ['Ribes (currants and gooseberries)', 'Red oak', 'Balsam fir', 'Raspberry'], 0, 'Ribes spp.'),
      tf('White pine blister rust can spread directly from pine to pine.', false, 'It must pass through Ribes first.'),
      mc('White pines are infected by blister rust in…', ['Early spring', 'Mid-winter', 'Late summer and early fall', 'Only in drought years'], 2, 'Basidiospores from Ribes infect pine needles in late summer / early fall.'),
      mc('White pine blister rust spores (from Ribes) get into a white pine through its…', ['Roots', 'Needles', 'Pruning wounds', 'Cones'], 1, 'Needles: basidiospores from Ribes enter through the stomata, then the fungus grows into the twig and branch.'),
    ],
  },
  {
    section: RUST, q: 'Which sites are high risk for blister rust?',
    a: [
      'Wet, low-lying areas: cool temperatures and high humidity form dew, which spores need to germinate.',
      'Young trees below the canopy (cooler, moister microclimate).',
      'To avoid it, plant on south or southwest facing, mid or upper slopes, dry rather than moist, with no Ribes.',
    ],
    test: [
      mc('Which site is at HIGHEST risk for blister rust?', ['A dry, south-facing upper slope', 'A wet, low-lying area', 'A sandy ridge top', 'A windy open field'], 1, 'Cool, moist, low areas: dew helps spores germinate.'),
      multi('Select the site traits that LOWER blister rust risk.', ['South or southwest facing', 'Mid or upper slope', 'Dry', 'Ribes nearby', 'Low, wet hollow'], [0, 1, 2], 'Plant on south/southwest, mid or upper slopes, dry sites, without Ribes.'),
    ],
  },
  {
    section: RUST, q: 'How do you tell blister rust on young vs mature white pine?',
    a: [
      'Young pine: honey-yellow to brownish fruiting bodies (blisters), excess resin flow, flagging. Usually killed.',
      'Mature pine: chlorotic foliage, flagging, dead top, resin running down the bole, stem constriction. Survives unless the trunk is girdled.',
    ],
    test: [
      mc('Which symptom is typical of blister rust on MATURE white pine?', ['Honey-yellow blisters on a seedling stem', 'Dead top and resin running down the bole', 'White felt under the bark', 'Church-door scar'], 1, 'Mature: chlorotic foliage, flagging, dead top, resin run, stem constriction.'),
      mc('Seedlings and young pine infected with blister rust usually…', ['Recover', 'Die', 'Grow faster', 'Only lose a few needles'], 1, 'Seedlings are usually killed: the infection reaches the main stem quickly.'),
      typed('A branch whose needles have all turned red or brown and died is called ____.', ['flagging', 'flag', 'flagged'], 'Flagging.'),
      tf('An older white pine survives blister rust as long as the trunk is not infected.', true, 'The tree dies when a canker girdles the trunk.'),
      mc('A blister rust canker usually looks like…', ['A spindle-shaped swelling with heavy resin', 'A burl', 'A frost crack', 'A conk'], 0, 'Spindle-shaped, resinous cankers, often chewed by rodents at the margin.'),
    ],
  },
  {
    section: RUST, q: 'How is white pine blister rust prevented and controlled?',
    a: [
      'Young plantation: prune healthy trees to 2.5 m (99% of infections happen within 2.5 m of the ground); prune infected branches; remove trees infected on the main bole; clear brush, including Ribes.',
      'Prune a branch only if the canker is more than 10 cm from the main stem; within 10 cm, pruning will not save the stem.',
      'Tending: thinning and clearing increase wind circulation, drying the stand and reducing dew.',
      'Mature forest: tree markers mark infected trees for removal at harvest.',
      'Also: resistant stock, and no shipping of pine nursery stock from infected areas. Removing Ribes rarely works (it regrows from roots; birds spread seed).',
    ],
    test: [
      mc('To protect a young white pine plantation from blister rust, prune the lower branches of healthy trees up to…', ['1 m', '2.5 m', '5 m', '10 m'], 1, '2.5 m: 99% of infections happen within 2.5 m of the ground.'),
      mc('A blister rust canker on a branch is worth pruning off if it is more than ___ from the main stem.', ['1 cm', '10 cm', '1 m', '2.5 m'], 1, 'More than 10 cm. Closer than that, the fungus will still reach the stem.'),
      mc('Tending a stand reduces blister rust mainly by…', ['Adding nutrients', 'Increasing wind circulation, so the stand is drier', 'Attracting woodpeckers', 'Shading the pine'], 1, 'Better air flow dries the stand; spores need moisture.'),
      mc('In a mature forest, a white pine with blister rust on the stem is…', ['Pruned to 2.5 m', 'Marked for removal and cut at harvest', 'Left as a mast tree', 'Sprayed with Bt'], 1, 'Marked UGS for removal by the tree markers.'),
      tf('Removing Ribes plants is usually very successful at stopping blister rust.', false, 'Ribes regrows from root pieces and birds spread the seeds.'),
    ],
  },

  // ---- Tree vigour & potential ----
  {
    section: VIGOUR, q: 'What are the three indicators of tree potential?',
    a: [
      'Vigour potential: the relative capacity of a tree to increase in size.',
      'Risk potential: the tree’s likelihood of losing value by the next cutting cycle.',
      'Quality potential: the quality of a tree in terms of timber value, based on freedom from value-limiting defects.',
    ],
    test: [
      mc('Vigour potential is…', ['The likelihood of losing value by the next cutting cycle', 'The relative capacity of a tree to increase in size', 'Timber value based on freedom from defects', 'The age of the tree'], 1, 'Vigour = capacity to grow.'),
      mc('Risk potential is…', ['The tree’s likelihood of losing value by the next cutting cycle', 'The capacity to increase in size', 'The crown’s position', 'Bark thickness'], 0, 'Risk = likelihood of losing value by the next cut.'),
      mc('Quality potential is…', ['The capacity to grow', 'The quality of a tree in terms of timber value, based on freedom from value-limiting defects', 'The number of cavities', 'Its crown class'], 1, 'Quality = timber value, free of value-limiting defects.'),
    ],
  },
  {
    section: VIGOUR, q: 'What do you look at to assess vigour?',
    a: ['Crown position, competition status, crown size (Live Crown Ratio), crown quality, and bark character / vigour.'],
    test: [
      multi('Select the factors used to assess VIGOUR.', ['Crown position', 'Competition status', 'Crown size (LCR)', 'Crown quality', 'Bark character', 'U- or V-shaped fork'], [0, 1, 2, 3, 4], 'Forks are a RISK factor.'),
    ],
  },
  {
    section: VIGOUR, q: 'What is crown position?',
    a: [
      'Where the crown sits in the canopy, which sets how much light it gets: dominant, codominant, intermediate, suppressed.',
      'Dominant and codominant crowns get the most light and generally have the best vigour.',
    ],
    check: 'Crown classes are from the Ontario Tree Marking Guide; the lecture slide shows them as a picture.',
    test: [
      mc('Which crown position usually has the LOWEST vigour?', ['Dominant', 'Codominant', 'Intermediate', 'Suppressed'], 3, 'Suppressed crowns are below the canopy and get little direct light.'),
    ],
  },
  {
    section: VIGOUR, q: 'What is competition status, and what are elastic and inelastic species?',
    a: [
      'How crowded the tree is by neighbours. Removing competitors releases it (more sunlight) for faster growth and better quality.',
      'Elastic: responds well to release (e.g. hard maple).',
      'Inelastic: responds poorly to release (e.g. black cherry).',
      'A species’ response to release helps decide the silvicultural system.',
    ],
    test: [
      mc('“Release” means a tree is…', ['Cut down', 'Opened up to more sunlight', 'Pruned', 'Planted'], 1, 'Release = more sunlight after neighbours are removed.'),
      mc('A species that responds well to release is called…', ['Elastic', 'Inelastic', 'Tolerant', 'Suppressed'], 0, 'Elastic, e.g. hard maple.'),
      mc('Which species is INELASTIC (responds poorly to release)?', ['Hard maple', 'Black cherry', 'Yellow birch', 'Red oak'], 1, 'Black cherry is inelastic.'),
    ],
  },
  {
    section: VIGOUR, q: 'What is Live Crown Ratio (LCR)?',
    a: [
      'The ratio of live crown length to total tree height, as a percentage. An index of tree vigour.',
      'Lecture examples: 90% = too long and limby; 25% = short, narrow crown; 45% = well balanced.',
    ],
    test: [
      mc('Live Crown Ratio is…', ['Crown width ÷ tree height', 'Live crown length ÷ total tree height, as a %', 'Dead branches ÷ live branches', 'DBH ÷ height'], 1, 'Live crown length ÷ total height × 100.'),
      mc('A 20 m tree has a live crown 9 m long. Its LCR is…', ['9%', '45%', '55%', '90%'], 1, '9 ÷ 20 = 45%: a well-balanced crown.'),
      mc('Which LCR was the lecture’s example of a well-balanced crown?', ['25%', '45%', '90%', '100%'], 1, '45%. 25% is short and narrow, 90% is too limby.'),
    ],
  },
  {
    section: VIGOUR, q: 'What makes good crown quality and bark vigour?',
    a: [
      'Crown quality: symmetrical, fine branching, dense large leaves, strong apical dominance (not flat topped).',
      'Bark: the rate of diameter growth shows in bark thickness and furrow depth. Bark also hints at tree age.',
    ],
    test: [
      multi('Select the signs of GOOD crown quality.', ['Symmetrical', 'Fine branching', 'Dense, large leaves', 'Flat top', 'Strong apical dominance'], [0, 1, 2, 4], 'A flat top means weak apical dominance.'),
      tf('Bark character reflects the rate of diameter growth.', true, 'Thickness and furrow depth change with growth rate.'),
    ],
  },
  {
    section: VIGOUR, q: 'What do you look at to assess risk potential?',
    a: [
      'Presence of disease, excessive lean, microsite, high-risk crowns: forks and symptoms of decline.',
      'U-shaped fork: strong, lower risk. V-shaped fork: weak (bark gets included), high risk of splitting.',
      'Forked conifers are undesirable except as potential raptor nest trees.',
    ],
    test: [
      multi('Select the factors used to assess RISK potential.', ['Presence of disease', 'Excessive lean', 'Microsite', 'High-risk crowns (forks)', 'Live Crown Ratio'], [0, 1, 2, 3], 'LCR is a vigour factor.'),
      mc('Which fork is HIGH risk?', ['U-shaped', 'V-shaped'], 1, 'V-shaped forks are weak and likely to split.'),
      mc('Forked conifers are acceptable only as…', ['Mast trees', 'Potential raptor nest trees', 'Seed trees', 'Crop trees'], 1, 'They can be kept as wildlife (raptor nest) trees.'),
    ],
  },
  {
    section: VIGOUR, q: 'What are the signs of tree decline (crown dieback)?',
    a: [
      'Decline comes from a mix of weather, insects and disease, and ends in death.',
      'Small chlorotic leaves, early fall colour, late bud break, early leaf drop, progressive dieback from the crown edge, loose or shedding bark, epicormic branching, stilted roots.',
    ],
    test: [
      multi('Select the signs of DECLINE.', ['Small chlorotic foliage', 'Premature fall colouration', 'Epicormic branching', 'Strong apical dominance', 'Early leaf drop'], [0, 1, 2, 4], 'Strong apical dominance is a sign of good crown quality.'),
    ],
  },
  {
    section: VIGOUR, q: 'What are scalable and grade defects?',
    a: [
      'Scalable defect: reduces usable volume or durability (e.g. rot, shake). Can be taken out at the mill.',
      'Grade defect: reduces strength or utility (e.g. knots, stain, burl).',
    ],
    test: [
      mc('Rot and shake are…', ['Grade defects', 'Scalable defects', 'Not defects', 'Vigour factors'], 1, 'Scalable: they reduce usable volume or durability.'),
      mc('Knots, stain and burls are…', ['Grade defects', 'Scalable defects'], 0, 'Grade defects reduce strength or utility.'),
    ],
  },
  {
    section: VIGOUR, q: 'How does slope position affect which species grow well?',
    a: [
      'Upper slopes: little moisture; pines and red oak do well; sugar maple and beech are less robust.',
      'Mid slopes: telluric water, fresh and fertile; best for sugar maple, beech, yellow birch.',
      'Lower slopes: wetter; more yellow birch and conifers (cedar, hemlock, spruce); less maple and beech.',
    ],
    extra: true,
    test: [
      mc('Sugar maple and beech grow best on…', ['Upper slopes', 'Mid slopes', 'Lower wet slopes', 'Bogs'], 1, 'Mid slopes: fresh, fertile, telluric water.'),
    ],
  },

  // ---- Insects ----
  {
    section: INSECTS, q: 'What are the four forest insect pest orders?',
    a: [
      'Coleoptera: beetles (hard wing covers, the elytra). Larvae have a visible head. E.g. bark beetles, weevils, wood borers, EAB.',
      'Lepidoptera: moths and butterflies; caterpillar larvae do the eating. E.g. spruce budworm, forest tent caterpillar, spongy moth, hemlock looper.',
      'Hymenoptera: ants, bees, wasps and sawflies. “Sawfly” refers to the saw-like ovipositor. E.g. red-headed pine sawfly.',
      'Diptera: true flies (e.g. house fly).',
    ],
    test: [
      mc('Beetles belong to the order…', ['Lepidoptera', 'Coleoptera', 'Hymenoptera', 'Diptera'], 1, 'Coleoptera.'),
      mc('Moths and butterflies belong to the order…', ['Lepidoptera', 'Coleoptera', 'Hymenoptera', 'Diptera'], 0, 'Lepidoptera.'),
      mc('Sawflies belong to the order…', ['Lepidoptera', 'Coleoptera', 'Hymenoptera', 'Diptera'], 2, 'Hymenoptera (ants, bees, wasps, sawflies).'),
      mc('The house fly belongs to the order…', ['Lepidoptera', 'Coleoptera', 'Hymenoptera', 'Diptera'], 3, 'Diptera.'),
      typed('The hard wing covers of a beetle are called the ____.', ['elytra', 'elytron'], 'Elytra (singular elytron).'),
      mc('Spruce budworm is in the order…', ['Coleoptera', 'Lepidoptera', 'Hymenoptera', 'Diptera'], 1, 'A moth: Lepidoptera.'),
      mc('White pine weevil is in the order…', ['Coleoptera', 'Lepidoptera', 'Hymenoptera', 'Diptera'], 0, 'Weevils are beetles.'),
      mc('“Sawfly” is named after its…', ['Saw-shaped mandibles', 'Saw-like ovipositor used to cut plant tissue for eggs', 'Sawdust frass', 'Serrated wings'], 1, 'The ovipositor cuts into plant tissue to lay eggs.'),
    ],
  },
  {
    section: INSECTS, q: 'How do you tell a caterpillar from a sawfly larva by prolegs?',
    a: [
      'Caterpillars (Lepidoptera): 3 pairs of true legs and up to 5 pairs of prolegs (with tiny hooks, crochets).',
      'Sawfly larvae (Hymenoptera): 3 pairs of true legs and 6 or more pairs of prolegs (no crochets).',
      'Beetle larvae (Coleoptera) have no prolegs; fly larvae (Diptera, maggots) have no legs.',
    ],
    check: 'The lecture labels caterpillar parts (true legs, mid-abdominal prolegs, anal proleg); the proleg counts are standard entomology.',
    test: [
      mc('A larva with 3 pairs of true legs and 7 pairs of prolegs is most likely a…', ['Caterpillar (Lepidoptera)', 'Sawfly larva (Hymenoptera)', 'Beetle larva', 'Maggot'], 1, 'Six or more pairs of prolegs = sawfly.'),
      mc('Caterpillars (Lepidoptera) have at most how many pairs of prolegs?', ['2', '5', '8', '10'], 1, 'Up to 5 pairs.'),
      mc('Which larvae have NO legs at all?', ['Caterpillars', 'Sawfly larvae', 'Fly larvae (maggots)', 'Lady beetle larvae'], 2, 'Diptera larvae are legless.'),
    ],
  },
  {
    section: INSECTS, q: 'What are the insect life cycles and stages?',
    a: [
      'Complete metamorphosis (4 stages): egg → larva → pupa → adult.',
      'Incomplete metamorphosis (3 stages): egg → nymph → adult.',
      'Exoskeletons can’t stretch, so insects moult to grow. The stages between moults are instars. Adults don’t moult.',
      'For most defoliators, the LARVA does the damage.',
    ],
    test: [
      order('Put the stages of COMPLETE metamorphosis in order.', ['Egg', 'Larva', 'Pupa', 'Adult'], 'Egg → larva → pupa → adult.'),
      mc('Incomplete metamorphosis goes…', ['Egg → larva → pupa → adult', 'Egg → nymph → adult', 'Larva → adult', 'Egg → pupa → adult'], 1, 'Three stages: egg, nymph, adult.'),
      typed('The development stages between moults are called ____.', ['instars', 'instar'], 'Instars.'),
      mc('For most defoliators, which life stage causes the damage?', ['Egg', 'Larva', 'Pupa', 'Adult'], 1, 'The larva does most of the eating and growing.'),
      tf('Adult insects continue to moult.', false, 'Growth stops at adulthood; adults don’t moult.'),
    ],
  },
  {
    section: INSECTS, q: 'What are the types of tree damage by insects?',
    a: [
      'Defoliators: leaf chewers (in the open, rolling leaves, or spinning tents); leaf miners (eat the middle, leave the upper and lower surfaces); skeletonizers (leave the veins).',
      'Wood borers: emerald ash borer, Asian longhorned beetle, pine engraver beetle.',
      'Cone / seed insects: cone beetle, cone borer, acorn weevil.',
      'Sucking insects: aphids, beech scale. Galls: mostly insect-caused (leaf, stem/twig, bud/flower).',
    ],
    test: [
      mc('An insect that eats the inside of a leaf but leaves the upper and lower surfaces is a…', ['Leaf chewer', 'Leaf miner', 'Skeletonizer', 'Sucking insect'], 1, 'Leaf miner, e.g. birch leaf miner.'),
      mc('An insect that eats the leaf but leaves the veins is a…', ['Leaf miner', 'Skeletonizer', 'Gall maker', 'Wood borer'], 1, 'Skeletonizer, e.g. birch skeletonizer.'),
      mc('Emerald ash borer is a…', ['Defoliator', 'Wood borer', 'Sucking insect', 'Cone insect'], 1, 'Wood borer.'),
      mc('Aphids and beech scale are…', ['Wood borers', 'Sucking insects', 'Leaf miners', 'Seed insects'], 1, 'Sucking insects.'),
      mc('The acorn weevil damages…', ['Leaves', 'Seeds / nuts', 'Roots', 'The trunk'], 1, 'Cone and seed insects.'),
      tf('Galls are mostly caused by insects, sometimes by fungi.', true, 'The majority are insect-caused.'),
      multi('Select the signs of insect problems.', ['Exit holes', 'Sawdust-like debris', 'Feeding tunnels under the bark', 'Leaf loss', 'Church-door scar'], [0, 1, 2, 3], 'A church-door scar is a fire scar.'),
    ],
  },

  // ---- Surveys & control ----
  {
    section: CONTROL, q: 'What survey techniques are used for forest pests?',
    a: [
      'Aerial surveys: a general idea of forest condition; locations recorded by GPS; confirmed by ground visits. Supplemented by aerial photography (colour, IR, UV).',
      'Pheromone traps: lure insects with lab-made sex pheromones. Best way to sample LOW-density populations, detect new insects and see if numbers are rising or falling.',
      'Ontario (MNRF) publishes an annual forest health conditions report.',
    ],
    test: [
      mc('The best way to sample a LOW-density insect population is…', ['Aerial survey', 'Pheromone traps', 'Aerial photography', 'Clearcutting'], 1, 'Pheromone traps.'),
      mc('Pheromone traps usually use…', ['Food scents', 'The sex pheromone that attracts mates', 'Light', 'Insecticide'], 1, 'The mating pheromone, copied in a lab.'),
      mc('Aerial survey sites of interest are confirmed by…', ['Satellite', 'A ground visit', 'Pheromone traps', 'Nothing'], 1, 'Ground visits.'),
    ],
  },
  {
    section: CONTROL, q: 'What are the control methods?',
    a: [
      'Silvicultural: affected trees are identified during tree marking and removed at harvest.',
      'Mechanical: identify and remove ALL infected trees; chip or burn the wood; it can’t be moved (quarantine). The only control for Asian longhorned beetle.',
      'Biological: natural predators (woodpeckers eat borers), parasites (wasp on spongy moth), viruses (Lecontvirus on red-headed pine sawfly), bacteria (Bt on spruce budworm).',
      'Chemical: sprays (aircraft, backpack) or stem injection (TreeAzin). Cheap and effective, but can kill natural predators and native insects like bees. Needs a licensed applicator and low wind, high RH, cool, no rain.',
      'First line of defence: awareness and education.',
    ],
    test: [
      mc('Bacillus thuringiensis (Bt) is used to control…', ['Red-headed pine sawfly', 'Spruce budworm', 'Asian longhorned beetle', 'Emerald ash borer'], 1, 'A bacterium; works on Lepidoptera larvae.'),
      mc('Bt is an example of…', ['Chemical control', 'Biological (bacterial) control', 'Mechanical control', 'Silvicultural control'], 1, 'Bacterial biological control.'),
      mc('Lecontvirus controls…', ['Spruce budworm', 'Red-headed pine sawfly', 'Spongy moth', 'Pine engraver'], 1, 'Viral control.'),
      mc('A parasitoid wasp laying eggs in a spongy moth caterpillar is…', ['Parasite (biological) control', 'Chemical control', 'Mechanical control', 'Viral control'], 0, 'Biological: parasite.'),
      mc('Woodpeckers eating wood borers are an example of…', ['Natural predator control', 'Chemical control', 'Silvicultural control', 'Quarantine'], 0, 'Biological: natural predators.'),
      mc('TreeAzin is…', ['A bacterium sprayed from helicopters', 'A systemic insecticide from neem seeds, injected into the stem', 'A parasitic wasp', 'A pheromone'], 1, 'Stem injection; used against EAB and others.'),
      mc('How is Asian longhorned beetle controlled?', ['Bt spraying', 'TreeAzin injection', 'Mechanical only: remove all infested trees, chip or burn, quarantine', 'Parasitic wasps'], 2, 'No pesticides are available for ALB.'),
      mc('Removing affected trees during tree marking and harvest is…', ['Silvicultural control', 'Biological control', 'Chemical control', 'Viral control'], 0, 'Silvicultural.'),
      multi('Select the DISADVANTAGES of chemical insecticides.', ['Can reduce natural predators and parasites', 'Can be toxic to native insects like bees', 'Very high cost', 'Only under certain weather conditions'], [0, 1, 3], 'They are low cost and very effective.'),
      tf('Quarantine means infested wood can’t leave the site.', true, 'Restricts movement of infested wood.'),
      mc('The first line of defence against forest pests is…', ['Spraying', 'Awareness and education', 'Clearcutting', 'Quarantine'], 1, 'Awareness and education.'),
    ],
  },

  // ---- Invasive species ----
  {
    section: INVASIVE, q: 'What is an invasive species?',
    a: [
      'A species that has spread outside its native range and threatens the new environment, economy or society by disrupting local ecosystems.',
      'Often spread by people (firewood, wood packaging, pallets, nursery stock), so cities are common starting points.',
    ],
    test: [
      mc('An invasive species is one that…', ['Is native and abundant', 'Has moved outside its native range and harms the new environment, economy or society', 'Only eats dead trees', 'Is endangered'], 1, 'Outside its native range and causing harm.'),
      mc('Asian longhorned beetle likely reached Canada in…', ['Bird droppings', 'Wood pallets and packaging', 'Nursery seedlings', 'Wind'], 1, 'Wood pallets and packaging material.'),
    ],
  },
  {
    section: INVASIVE, q: 'What traits do invasive species share, and what are their impacts?',
    a: [
      'Traits: reproduce and spread fast, few or no natural predators or diseases in the new range, tolerate a wide range of conditions, outcompete natives.',
      'Impacts: kill or weaken host trees; displace native plants and wildlife (cascading effects through the ecosystem); lost timber, maple syrup and urban tree value; costly control.',
    ],
    check: 'The traits list is general background; the lecture covers impacts but not a list of traits.',
    test: [
      multi('Select traits typical of invasive species.', ['Fast reproduction', 'No natural predators in the new range', 'Tolerate many conditions', 'Very slow spread', 'Outcompete native species'], [0, 1, 2, 4], 'Invasives usually spread quickly.'),
      tf('The impacts of an invasive insect can cascade through the ecosystem to native plants and wildlife.', true, 'Per the lecture.'),
    ],
  },
  {
    section: INVASIVE, q: 'Which invasives affect which trees, and how?',
    a: [
      'Butternut canker (butternut): a fungus causing cankers that girdle and kill the tree. Butternut is endangered.',
      'Emerald ash borer, EAB (ash): metallic green beetle; larvae tunnel S-shaped galleries under the bark, girdling the tree. D-shaped exit holes. Kills nearly all ash.',
      'Beech bark disease, BBD (beech): beech scale insects wound the bark, then a Neonectria fungus invades; cankers, then the tree breaks or dies.',
      'Dutch elm disease, DED (elm): a fungus spread by elm bark beetles; it clogs the water-conducting tissue, causing wilting, flagging and death.',
      'White pine blister rust (white pine): fungus with Ribes as alternate host.',
    ],
    check: 'Details of how each disease works are filled in from general references; the review only lists the pairs.',
    test: [
      mc('Emerald ash borer attacks…', ['Beech', 'Ash', 'Elm', 'Butternut'], 1, 'Ash.'),
      mc('Beech bark disease starts when…', ['Elm bark beetles carry a fungus', 'Beech scale insects wound the bark and a fungus invades', 'Ribes spores land on needles', 'Larvae girdle the phloem'], 1, 'Scale + Neonectria fungus.'),
      mc('Dutch elm disease is spread by…', ['Wind only', 'Elm bark beetles', 'Ribes', 'Aphids'], 1, 'Elm bark beetles carry the fungus.'),
      mc('Butternut canker affects…', ['Butternut', 'White pine', 'Ash', 'Beech'], 0, 'Butternut.'),
      mc('D-shaped exit holes and S-shaped galleries under the bark point to…', ['Beech bark disease', 'Emerald ash borer', 'Dutch elm disease', 'White pine weevil'], 1, 'EAB.'),
      mc('Which is an insect, not a disease?', ['Butternut canker', 'Dutch elm disease', 'Emerald ash borer', 'White pine blister rust'], 2, 'EAB is a beetle.'),
    ],
  },
  {
    section: INVASIVE, q: 'What ground-cover invasives were covered, and why are they a problem?',
    a: [
      'Garlic mustard: carpets the forest floor and releases chemicals that harm the mycorrhizal fungi tree seedlings need.',
      'Japanese knotweed: dense stands that shade out everything; regrows from tiny root (rhizome) pieces.',
      'Dog-strangling vine: smothers plants and young trees; monarchs lay eggs on it but the larvae die.',
      'All crowd out native plants and tree regeneration.',
    ],
    check: 'The review names these; how they harm the forest is filled in from general references.',
    test: [
      multi('Select the ground-cover invasives from the review.', ['Garlic mustard', 'Japanese knotweed', 'Dog-strangling vine', 'Trillium', 'Ribes'], [0, 1, 2], 'Trillium is native; Ribes is the blister rust alternate host.'),
      mc('Ground-cover invasives mainly harm the forest by…', ['Girdling mature trees', 'Crowding out native plants and tree regeneration', 'Spreading blister rust', 'Feeding on leaves'], 1, 'They take over the understory.'),
    ],
  },
];

const SORTS: SortDrill[] = [
  {
    id: 'conifer-severity', title: 'Major, moderate or minor?', prompt: 'Rate each conifer defect.',
    bins: ['Major', 'Moderate', 'Minor'],
    items: [
      { label: 'Fomes root rot', bin: 'Major' }, { label: 'Shoestring root rot (Armillaria)', bin: 'Major' },
      { label: 'Tomentosus root rot', bin: 'Major' }, { label: 'Velvet-top fungus', bin: 'Major' },
      { label: 'Red ring rot', bin: 'Major' }, { label: 'Barrelling (butt flare)', bin: 'Major' },
      { label: 'Blister rust on the main stem', bin: 'Major' }, { label: 'Wound > 1000 cm²', bin: 'Major' },
      { label: 'White pine weevil', bin: 'Moderate' }, { label: 'Pine engraver beetle', bin: 'Moderate' },
      { label: 'Feeding damage', bin: 'Moderate' }, { label: 'Broken or dead top', bin: 'Moderate' },
      { label: 'Lightning injury', bin: 'Moderate' }, { label: 'Fire scar', bin: 'Moderate' },
      { label: 'Root wounds', bin: 'Moderate' }, { label: 'Lean > 10°', bin: 'Moderate' },
      { label: 'Blister rust on side branches', bin: 'Moderate' },
      { label: 'Burl', bin: 'Minor' }, { label: 'Crook', bin: 'Minor' }, { label: 'Sweep', bin: 'Minor' },
    ],
  },
  {
    id: 'insect-orders', title: 'Which order?', prompt: 'Sort each insect into its order.',
    bins: ['Coleoptera', 'Lepidoptera', 'Hymenoptera', 'Diptera'],
    items: [
      { label: 'Emerald ash borer', bin: 'Coleoptera' }, { label: 'White pine weevil', bin: 'Coleoptera' },
      { label: 'Mountain pine beetle', bin: 'Coleoptera' }, { label: 'Asian longhorned beetle', bin: 'Coleoptera' },
      { label: 'Spruce budworm', bin: 'Lepidoptera' }, { label: 'Forest tent caterpillar', bin: 'Lepidoptera' },
      { label: 'Spongy moth', bin: 'Lepidoptera' }, { label: 'Hemlock looper', bin: 'Lepidoptera' },
      { label: 'Red-headed pine sawfly', bin: 'Hymenoptera' }, { label: 'Balsam fir sawfly', bin: 'Hymenoptera' },
      { label: 'House fly', bin: 'Diptera' },
    ],
  },
  {
    id: 'damage-type', title: 'Type of damage', prompt: 'Sort each insect by the damage it does.',
    bins: ['Defoliator', 'Wood borer', 'Cone / seed', 'Sucking'],
    items: [
      { label: 'Spruce budworm', bin: 'Defoliator' }, { label: 'Birch leaf miner', bin: 'Defoliator' },
      { label: 'Birch skeletonizer', bin: 'Defoliator' }, { label: 'Forest tent caterpillar', bin: 'Defoliator' },
      { label: 'Emerald ash borer', bin: 'Wood borer' }, { label: 'Asian longhorned beetle', bin: 'Wood borer' },
      { label: 'Pine engraver beetle', bin: 'Wood borer' },
      { label: 'Cone beetle', bin: 'Cone / seed' }, { label: 'Acorn weevil', bin: 'Cone / seed' },
      { label: 'Aphids', bin: 'Sucking' }, { label: 'Beech scale', bin: 'Sucking' },
    ],
  },
  {
    id: 'control', title: 'Control method', prompt: 'Sort each example by control method.',
    bins: ['Mechanical', 'Biological', 'Chemical', 'Silvicultural'],
    items: [
      { label: 'Remove and chip all ALB-infested trees', bin: 'Mechanical' }, { label: 'Burn infested wood', bin: 'Mechanical' },
      { label: 'Bt for spruce budworm', bin: 'Biological' }, { label: 'Lecontvirus for red-headed pine sawfly', bin: 'Biological' },
      { label: 'Parasitic wasp on spongy moth', bin: 'Biological' }, { label: 'Woodpeckers eating borers', bin: 'Biological' },
      { label: 'TreeAzin stem injection', bin: 'Chemical' }, { label: 'Backpack insecticide spray', bin: 'Chemical' },
      { label: 'Mark infected trees for removal at harvest', bin: 'Silvicultural' },
    ],
  },
  {
    id: 'potential', title: 'Vigour, risk or quality?', prompt: 'Which indicator of tree potential does each factor belong to?',
    bins: ['Vigour', 'Risk', 'Quality'],
    items: [
      { label: 'Crown position', bin: 'Vigour' }, { label: 'Competition status', bin: 'Vigour' },
      { label: 'Live Crown Ratio', bin: 'Vigour' }, { label: 'Bark character', bin: 'Vigour' },
      { label: 'Presence of disease', bin: 'Risk' }, { label: 'V-shaped fork', bin: 'Risk' },
      { label: 'Microsite', bin: 'Risk' }, { label: 'Excessive lean', bin: 'Risk' },
      { label: 'Rot or shake (scalable defect)', bin: 'Quality' }, { label: 'Knots or stain (grade defect)', bin: 'Quality' },
    ],
  },
];

const RANKS: RankDrill[] = [
  {
    id: 'metamorphosis', title: 'Complete metamorphosis', prompt: 'First stage at the top.',
    order: ['Egg', 'Larva', 'Pupa', 'Adult'],
    explain: 'Incomplete metamorphosis skips the pupa: egg → nymph → adult.',
  },
  {
    id: 'rust-cycle', title: 'Blister rust life cycle', prompt: 'Start with the infection of a pine needle.',
    order: [
      'Basidiospores from Ribes infect pine needles (late summer / fall)',
      'Fungus grows into the twig and branch',
      'Blisters burst through the bark and release aeciospores (spring, 3–6 years later)',
      'Aeciospores blow to Ribes leaves',
      'Ribes leaves produce basidiospores',
    ],
    explain: 'It alternates between white pine and Ribes; it can’t spread pine to pine.',
  },
];

export const FOREST_HEALTH_FINAL: StudyGuide = {
  id: 'forest-health-final', sections: [CONIFER, RUST, VIGOUR, INSECTS, CONTROL, INVASIVE], allLabel: 'All topics',
  cards: CARDS, sorts: SORTS, ranks: RANKS,
};
