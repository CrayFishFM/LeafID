/**
 * Ecology final review. `n` is the question number on the Review Questions sheet, counted in order
 * (the sheet isn't numbered). It covers five lectures: site and tree associations, CODIT,
 * crowns/branches/leaves, natural disturbances, and harvesting and renewing a forest.
 */

import { ECOLOGY } from './ecology';
import { mc, multi, order, tf, typed, type RankDrill, type SortDrill, type StudyCard, type StudyGuide } from './types';

const SEED = 'Seeds & cones';
const SITE = 'Site & tree associations';
const CODIT = 'CODIT & pruning';
const CROWN = 'Crowns, branches & leaves';
const DISTURB = 'Natural disturbances';
const HARVEST = 'Harvesting & renewal';

/** Reuse a midterm card. These back up the final questions but aren't on its sheet. */
function borrow(q: string, section: string): StudyCard {
  const card = ECOLOGY.cards.find((c) => c.q === q);
  if (!card) throw new Error(`No "${q}" card in ${ECOLOGY.id}`);
  return { ...card, section, extra: true };
}

const CARDS: StudyCard[] = [
  // ---- Seeds & cones ----
  {
    n: 1, section: SEED, q: 'What is seed stratification?',
    a: ['Storing seeds under set conditions (temperature, moisture, gas exchange, medium) for a set time to break dormancy, so they can germinate.', 'In a nursery this usually means cold and moist.'],
    test: [
      mc('Why are seeds stratified?', ['To break dormancy so they can germinate', 'To sort them by size', 'To take them out of the cone', 'To kill fungi'], 0, 'It overcomes dormancy.'),
      tf('Stratification copies the conditions a seed goes through over winter.', true, 'Cold and moist for a set time.'),
    ],
  },
  {
    n: 2, section: SEED, q: 'When does stratification occur in nature?',
    a: ['Over WINTER, on the cold, moist forest floor under the snow.', 'The seeds then germinate in spring.'],
    test: [
      mc('When does stratification occur in nature?', ['Winter', 'Spring', 'Summer', 'During a fire'], 0, 'Under the snow; seeds germinate in spring.'),
    ],
  },
  {
    n: 3, section: SEED, q: 'What are 6 causes of cone / seed loss?',
    a: ['1. Insects', '2. Diseases', '3. Predation (squirrels, birds, mice)', '4. Site condition', '5. Fire', '6. Climatic factors (frost, drought, wind)'],
    test: [
      multi('Select the causes of cone and seed loss.', ['Insects', 'Diseases', 'Predation', 'Fire', 'Climatic factors', 'Photosynthesis', 'Stratification'], [0, 1, 2, 3, 4], 'Plus site condition.'),
      mc('A squirrel caching cones is an example of which cause of seed loss?', ['Predation', 'Disease', 'Climatic factors', 'Site condition'], 0, 'Predation.'),
      mc('A late spring frost that kills conelets is which cause of seed loss?', ['Climatic factors', 'Site condition', 'Predation', 'Disease'], 0, 'Climatic factors.'),
    ],
  },
  {
    section: SEED, extra: true, q: 'What are the guidelines for collecting seed?',
    a: [
      'Keep seed lots separate by location, at least to seed zone.',
      'Choose healthy, mature trees of good form, in a stand with more than 100 trees of seed-bearing age.',
      'Collect from 15 to 20 trees spread through the stand.',
      'Collect in a good seed year, and handle and store the seed well.',
      'Why: genetic diversity and strong seedlings.',
    ],
    test: [
      mc('Seed should be collected from about how many trees in a stand?', ['15 to 20', '1 or 2', '3 to 5', 'Over 100'], 0, 'Spread through the stand, for genetic diversity. The stand itself should have over 100 seed-bearing trees.'),
      mc('Why collect from many trees?', ['Genetic diversity', 'To fill the bags faster', 'To thin the stand', 'So the cones ripen faster'], 0, 'Diversity and a high level of fitness.'),
    ],
  },

  // ---- Site & tree associations ----
  {
    n: 4, section: SITE, q: 'Which slope typically has shallow soils and retains less water?',
    a: ['UPPER slope.', 'Drought-resistant species grow here: pines and oaks.'],
    test: [
      mc('Which slope typically has shallow soils and holds less water?', ['Upper', 'Mid', 'Lower', 'All the same'], 0, 'Upper slope.'),
      mc('Which species suit an upper slope?', ['Pine and oak', 'Black ash and cedar', 'Yellow birch and spruce', 'Sugar maple and beech'], 0, 'They are drought resistant.'),
    ],
  },
  {
    n: 5, section: SITE, q: 'Which slope typically holds moisture longer than upper slopes?',
    a: ['MID slope.', 'You usually find the telluric water table here: water moving down through the soil, picking up oxygen and nutrients.', 'Suits sugar maple, beech and yellow birch.'],
    test: [
      mc('Which slope holds moisture longer than the upper slope and often has the telluric water table?', ['Mid', 'Lower', 'Upper', 'None'], 0, 'Mid slope.'),
      mc('A telluric water table is…', ['Water moving down the slope through the soil, rich in oxygen and nutrients', 'Standing water in a swamp', 'Rain caught in the crown', 'A frozen layer of soil'], 0, 'Moving groundwater.'),
    ],
  },
  {
    n: 6, section: SITE, q: 'Which slope typically has greater water availability?',
    a: ['LOWER slope.', 'Suits yellow birch, spruces, cedar and black ash.'],
    test: [
      mc('Which slope typically has the most water available?', ['Lower', 'Mid', 'Upper', 'The ridge top'], 0, 'Water moves downhill.'),
      order('Put the slopes in order, driest first.', ['Upper', 'Mid', 'Lower'], 'Upper holds the least water and lower has the most.'),
    ],
  },
  {
    section: SITE, extra: true, q: 'Which trees grow on each type of site?',
    a: [
      'Rocky, shallow soil: red oak, ironwood, red pine, jack pine.',
      'Dry sand: red oak, white pine, jack pine, red pine, hemlock.',
      'Moist, rich, well drained: sugar maple, beech, white ash, basswood, black cherry, white and red spruce, balsam fir.',
      'Wet, poorly drained: black ash, silver and red maple, yellow birch, white elm, balsam poplar, cedar, larch, black spruce.',
    ],
    test: [
      multi('Which trees suit wet, poorly drained sites?', ['Black ash', 'Larch', 'Black spruce', 'White cedar', 'Red pine', 'Sugar maple'], [0, 1, 2, 3], 'Red pine likes dry sites; sugar maple needs good drainage.'),
      multi('Which trees suit rocky, shallow soil?', ['Red oak', 'Jack pine', 'Red pine', 'Basswood', 'Black ash'], [0, 1, 2], 'Plus ironwood.'),
      mc('Sugar maple, beech, basswood and white ash point to a site that is…', ['Moist, rich and well drained', 'Dry sand', 'Bare rock', 'Wet with standing water'], 0, 'Tolerant hardwood site.'),
    ],
  },
  {
    section: SITE, extra: true, q: 'What does “off site” mean?',
    a: [
      'A species growing on a site that doesn’t suit it, so its quality is poor.',
      'E.g. poplar on wet soil, or sugar maple on dry sand.',
      'Red oak and white pine on rocky, shallow soil survive but stay smaller and shorter.',
    ],
    test: [
      mc('Which is an example of an off site species?', ['Sugar maple on dry sand', 'Jack pine on dry sand', 'Black ash in a swamp', 'Yellow birch on a moist lower slope'], 0, 'Sugar maple needs moist, rich soil.'),
    ],
  },
  {
    section: SITE, extra: true, q: 'What is special about where yellow birch grows?',
    a: [
      'It follows seeps, telluric water and underground springs, in “veins” through hardwood or hemlock stands.',
      'Hobblebush often grows beneath it.',
      'It handles poor drainage better than sugar maple.',
      'STILTING: it often starts on a stump or log, which rots away and leaves the roots standing like stilts. Hemlock does this too.',
    ],
    test: [
      mc('A vein of yellow birch running through a maple stand tells you there is probably…', ['A seep or moving water underground', 'Bedrock at the surface', 'An old road', 'Dry sand'], 0, 'It follows telluric water.'),
      multi('Which two species are known for stilting?', ['Yellow birch', 'Hemlock', 'Red pine', 'White ash', 'Trembling aspen'], [0, 1], 'They start on stumps and logs that later rot away.'),
    ],
  },
  {
    section: SITE, extra: true, q: 'Which trees commonly grow together in the GLSL?',
    a: [
      'White pine with red pine (more than 70% red pine = clearcut; otherwise shelterwood).',
      'White pine with red oak (rocky, shallow soil).',
      'Sugar maple with beech (plus basswood, yellow birch, white ash, ironwood).',
      'Hemlock with yellow birch.',
      'Jack pine with poplar and white spruce.',
    ],
    test: [
      mc('A stand is more than 70% red pine. Which system is used?', ['Clearcut', 'Shelterwood', 'Selection', 'None'], 0, 'Over 70% Pr = clearcut; otherwise shelterwood.'),
      mc('Sugar maple is most often found with…', ['Beech', 'Jack pine', 'Black spruce', 'Larch'], 0, 'Plus basswood, yellow birch, white ash and ironwood.'),
    ],
  },

  // ---- CODIT & pruning ----
  {
    n: 7, section: CODIT, q: 'What does CODIT stand for?',
    a: ['Compartmentalization Of Decay In Trees.', 'A concept from Dr. Alex Shigo, introduced in the late 1970s.'],
    test: [
      mc('CODIT stands for…', ['Compartmentalization Of Decay In Trees', 'Control Of Disease In Trees', 'Classification Of Defects In Timber', 'Compartments Of Dead Inner Tissue'], 0, 'Compartmentalization Of Decay In Trees.'),
      mc('Who came up with CODIT?', ['Dr. Alex Shigo', 'Edmund Gunter', 'Gifford Pinchot', 'David Suzuki'], 0, 'Dr. Alex Shigo, late 1970s.'),
    ],
  },
  {
    n: 8, section: CODIT, q: 'Trees have evolved as highly ordered, ___ plants that, instead of healing, ___, in an orderly way, the injured and infected tissues.',
    a: ['COMPARTMENTED plants that COMPARTMENTALIZE (or SEAL) the injured and infected tissues.', 'Trees don’t heal: damaged wood is never restored. They wall it off and grow new wood around it.'],
    test: [
      mc('Instead of healing, trees…', ['Compartmentalize (seal) the injured tissue', 'Replace the injured tissue', 'Shed the injured tissue', 'Dissolve the injured tissue'], 0, 'They wall it off.'),
      mc('“Trees have evolved as highly ordered, ___ plants.”', ['Compartmented', 'Coniferous', 'Deciduous', 'Dormant'], 0, 'Each growth ring is divided into many compartments.'),
      tf('A tree heals a wound by restoring the damaged wood to its old healthy state.', false, 'Injured xylem can’t heal; it is sealed off.'),
    ],
  },
  {
    n: 9, section: CODIT, q: 'One of the first events after wounding is a plugging of the system ___ and ___ the injury.',
    a: ['ABOVE and BELOW the injury.', 'This is Wall 1. The tubes that carry liquid up and down the tree are plugged.'],
    test: [
      mc('One of the first things that happens after wounding is plugging…', ['Above and below the injury', 'Left and right of the injury', 'Only above the injury', 'At the roots'], 0, 'The vertical vessels are plugged: Wall 1.'),
    ],
  },
  {
    section: CODIT, extra: true, q: 'What are the 4 walls in CODIT, and how strong is each?',
    a: [
      'Wall 1: top and bottom. Plugged vessels above and below the wound. The WEAKEST.',
      'Wall 2: inner wall. The last cells (latewood) of each growth ring. Second weakest.',
      'Wall 3: side walls. Ray cells. The strongest BEFORE wounding.',
      'Wall 4: the BARRIER ZONE, made by the cambium AFTER wounding. The STRONGEST. It keeps decay out of new wood.',
    ],
    test: [
      mc('Which CODIT wall is the weakest?', ['Wall 1', 'Wall 2', 'Wall 3', 'Wall 4'], 0, 'So decay spreads most easily up and down.'),
      mc('Which wall is also called the barrier zone?', ['Wall 4', 'Wall 1', 'Wall 2', 'Wall 3'], 0, 'Made by the cambium after wounding.'),
      mc('Ray cells make up…', ['Wall 3 (sides)', 'Wall 1 (top and bottom)', 'Wall 2 (inner)', 'Wall 4 (barrier zone)'], 0, 'The strongest wall before wounding.'),
    ],
  },
  {
    section: CODIT, extra: true, q: 'What causes decay in trees, and how does it get in?',
    a: [
      'Microorganisms, mainly FUNGI, that enter through WOUNDS.',
      'Wounds come from fire, weather, insects, birds, animals and people.',
      'Canker rot fungi keep re-wounding the tree, so many decay columns form.',
    ],
    test: [
      mc('Wood decay is mostly caused by…', ['Fungi', 'Insects', 'Viruses', 'Frost'], 0, 'They enter through wounds.'),
    ],
  },
  {
    section: CODIT, extra: true, q: 'What are the basic rules of pruning?',
    a: [
      'Best time: the DORMANT season (late fall or winter). Dead branches can come off any time.',
      'Never take more than 25% of the crown.',
      'Keep living branches on at least 2/3 of the tree’s height.',
      'Three cuts: undercut partway through, cut the branch off farther out, then a final cut just outside the branch collar.',
    ],
    test: [
      mc('When is the best time to prune living branches?', ['The dormant season', 'Midsummer', 'Early spring at bud break', 'Any time'], 0, 'Less sap loss; fungi and insects are dormant too.'),
      typed('What is the most crown (in percent) you should prune?', ['25'], 'No more than 25%.'),
      mc('Where should the final cut go?', ['Just outside the branch collar', 'Flush with the trunk', 'Halfway along the branch', 'Through the collar'], 0, 'Cutting the collar damages the trunk’s defences.'),
    ],
  },

  // ---- Crowns, branches & leaves ----
  {
    n: 10, section: CROWN, q: 'Needles are leaves. True or false?',
    a: ['TRUE.', 'Conifer leaves are needle, awl or scale shaped. A needle has a single vein.'],
    test: [
      tf('Needles are leaves.', true, 'They are just a different shape.'),
    ],
  },
  {
    n: 11, section: CROWN, q: 'Evergreen needles never shed and stay on for the life of the tree. True or false?',
    a: ['FALSE.', 'Needles live about 3 to 5 years, then drop. New ones grow every year, so the tree always looks green.', 'Larch (tamarack) is the only Canadian softwood that loses ALL its needles each fall.'],
    test: [
      tf('Evergreen needles stay on for the life of the tree.', false, 'They last about 3–5 years.'),
      mc('Most evergreen needles live about…', ['3 to 5 years', '1 year', '10 to 15 years', 'The life of the tree'], 0, '3 to 5 years.'),
      mc('Which Canadian conifer loses all its needles every fall?', ['Larch (tamarack)', 'Hemlock', 'White cedar', 'Jack pine'], 0, 'Larch.'),
    ],
  },
  {
    n: 12, section: CROWN, q: 'What is the advantage of evergreen needles over broad leaves?',
    a: [
      'They lose less water: the shape reduces evaporation.',
      'They withstand freezing.',
      'They are already on the tree in spring, so conifers start growing sooner.',
      'Broad leaves, though, catch more sunlight.',
    ],
    test: [
      multi('Which are advantages of needles?', ['Less evaporation', 'Withstand freezing', 'Ready to grow in early spring', 'Catch more sunlight than broad leaves'], [0, 1, 2], 'Broad, flat leaves catch more light.'),
      mc('Why do conifers grow faster than deciduous trees in early spring?', ['Their leaves are already on', 'Their roots are deeper', 'They have more sap', 'They need no water'], 0, 'They can photosynthesize right away.'),
    ],
  },
  {
    n: 13, section: CROWN, q: 'What is a stomata?',
    a: ['A tiny opening (pore) in a leaf that lets GAS EXCHANGE happen: carbon dioxide in, oxygen and water vapour out.', 'Stomata usually close in the hot part of the day to save water.'],
    test: [
      mc('Stomata are…', ['Tiny pores in leaves for gas exchange', 'Hairs that protect leaves', 'Veins that carry water', 'Scars left by fallen leaves'], 0, 'Pores. The hairs are trichomes.'),
      mc('When are stomata usually closed?', ['During hot periods of the day', 'In the cool morning', 'When it rains', 'Never'], 0, 'To limit water loss.'),
    ],
  },
  {
    n: 14, section: CROWN, q: 'Which leaves are bigger: sun leaves or shade leaves?',
    a: [
      'SHADE leaves: larger and thinner, to catch more light. On the bottom and inside of the crown.',
      'Sun leaves: smaller, with a waxy coat. On the top and edges of the crown.',
    ],
    test: [
      mc('Which leaves are bigger?', ['Shade leaves', 'Sun leaves', 'They are the same', 'It depends on the season'], 0, 'More surface to catch the little light there is.'),
      mc('Where are sun leaves found?', ['Top and edges of the crown', 'Bottom of the crown', 'Inside the crown', 'Only on seedlings'], 0, 'Where the light is.'),
    ],
  },
  {
    n: 15, section: CROWN, q: 'Do buds develop into leaves?',
    a: ['YES.', 'Buds hold next year’s growth: leaves and shoots. Some become flowers or cones instead.', 'Most tree buds form in summer.'],
    test: [
      tf('Buds can develop into leaves.', true, 'Or into shoots, flowers or cones.'),
      mc('Most tree buds are formed in…', ['Summer', 'Winter', 'Fall', 'Early spring'], 0, 'The summer before they open.'),
    ],
  },
  {
    n: 16, section: CROWN, q: 'What is another name for the dominant terminal shoot of a conifer?',
    a: ['The LEADER.'],
    test: [
      typed('What is another name for the dominant terminal shoot of a conifer?', ['leader', 'the leader'], 'The leader.'),
    ],
  },
  {
    n: 17, section: CROWN, q: 'What happens if the dominant terminal shoot is damaged?',
    a: [
      'A lateral (side) branch takes over as the new leader.',
      'If several take over, the tree gets multiple leaders: a U or V shaped crown, which is a defect.',
      'Causes: white pine weevil, sawfly, frost and ice.',
    ],
    test: [
      mc('When a conifer’s leader is damaged…', ['A lateral branch takes over', 'The tree dies', 'The old leader grows back', 'It stops growing in height for good'], 0, 'Sometimes several do, giving multiple leaders.'),
      multi('What can cause the loss of a leader?', ['White pine weevil', 'Frost', 'Ice', 'Sawfly', 'Stomata'], [0, 1, 2, 3], 'Insects and weather.'),
    ],
  },
  {
    n: 18, section: CROWN, q: 'What does DWD stand for?',
    a: ['Downed Woody Debris.', 'Fallen wood (logs, branches) lying on or near the ground.'],
    test: [
      mc('DWD stands for…', ['Downed woody debris', 'Dead white pine disease', 'Dormant winter damage', 'Dry wood density'], 0, 'Downed woody debris.'),
    ],
  },
  {
    n: 19, section: CROWN, q: 'What is the benefit of having DWD in the forest?',
    a: [
      'BIODIVERSITY: about 25% of the species in Ontario’s forests depend on it.',
      'STABILIZES SLOPES: slows soil and organic matter moving downhill.',
      'As it rots it also returns nutrients, holds moisture and gives seeds a place to start.',
    ],
    check: 'The last point is general knowledge; the slide gives the first two.',
    test: [
      mc('About what share of Ontario’s forest species depend on DWD?', ['25%', '5%', '50%', '90%'], 0, 'About 25%.'),
      multi('Which are benefits of DWD?', ['Habitat for many species', 'Stabilizes slopes', 'Keeps stomata open', 'Attracts lightning'], [0, 1], 'Biodiversity and slope stability.'),
    ],
  },
  {
    section: CROWN, extra: true, q: 'How can forest operations leave more DWD?',
    a: [
      'Avoid full-tree harvesting that takes the whole tree off the site.',
      'Leave the unmerchantable parts, and whole unmerchantable trees.',
      'Keep living cavity trees, and as many snags as safety allows.',
      'Don’t pile debris in windrows or crush it during site preparation.',
    ],
    test: [
      multi('Which practices keep DWD in the forest?', ['Leaving unmerchantable wood on site', 'Keeping snags where safe', 'Keeping cavity trees', 'Full-tree harvesting', 'Pushing debris into windrows'], [0, 1, 2], 'Full-tree harvesting and windrows take it away or pile it up.'),
    ],
  },
  {
    section: CROWN, extra: true, q: 'Excurrent vs decurrent: which is which?',
    a: ['EXcurrent: one main stem, cone shaped. Most conifers.', 'DEcurrent: rounded, with the trunk dividing into big limbs. Most hardwoods (DEciduous).'],
    test: [
      mc('The cone shape of a spruce is…', ['Excurrent', 'Decurrent', 'Whorled', 'Serotinous'], 0, 'One main stem.'),
      mc('The rounded crown of a sugar maple is…', ['Decurrent', 'Excurrent', 'Opposite', 'Suppressed'], 0, 'Hardwoods are usually decurrent.'),
    ],
  },
  {
    section: CROWN, extra: true, q: 'How do branches and crowns change with light and spacing?',
    a: [
      'Open grown: wide, full crowns and many limbs (“wolfy” or “limby” pine).',
      'Closed stand: short, narrow crowns. Lower branches get no light and drop off (natural pruning).',
      'You can age a red or white pine by counting its whorls: one per year.',
      'A knot in lumber is a cross-section of a branch.',
    ],
    test: [
      mc('A pine grown in the open will have…', ['A wide crown and many limbs', 'A short, narrow crown', 'No lower branches', 'No whorls'], 0, 'Light reaches all the branches.'),
      mc('How can you estimate the age of a young white pine without boring it?', ['Count the whorls of branches', 'Count the needles', 'Measure the crown', 'Count the knots in the roots'], 0, 'One whorl a year.'),
    ],
  },
  {
    section: CROWN, extra: true, q: 'What are trichomes, and what is abscission?',
    a: ['Trichomes: “hairs” on a leaf that protect it from UV light, insects, water loss and freezing.', 'Abscission: how a tree sheds its leaves, leaving a leaf scar on the twig.'],
    test: [
      mc('Hairs on a leaf are called…', ['Trichomes', 'Stomata', 'Petioles', 'Whorls'], 0, 'Trichomes.'),
      mc('The shedding of leaves in fall is called…', ['Abscission', 'Transpiration', 'Stratification', 'Compartmentalization'], 0, 'Abscission.'),
    ],
  },

  // ---- Natural disturbances ----
  {
    n: 20, section: DISTURB, q: 'What are 4 major natural disturbance types?',
    a: ['Fire', 'Insects', 'Disease', 'Wind (windthrow)', 'Drought and floods also count.'],
    test: [
      multi('Select the natural disturbances.', ['Fire', 'Insects', 'Disease', 'Wind', 'Logging', 'Urban development'], [0, 1, 2, 3], 'Logging and development are human.'),
      tf('Human activity such as logging kills more trees in Canada each year than natural disturbance does.', false, 'Natural disturbances account for far more.'),
    ],
  },
  {
    n: 21, section: DISTURB, q: 'Which natural disturbance is the primary change agent in the boreal forest?',
    a: ['FIRE.', 'It releases nutrients from the litter, opens the canopy to sunlight and lets some species reproduce.'],
    test: [
      mc('What is the primary change agent in the boreal forest?', ['Fire', 'Wind', 'Insects', 'Disease'], 0, 'Fire is crucial to boreal renewal.'),
      multi('How does fire renew a forest?', ['Releases nutrients from the litter', 'Opens the canopy to sunlight', 'Opens serotinous cones', 'Plants new seedlings'], [0, 1, 2], 'Nutrients, light and seed.'),
    ],
  },
  {
    n: 22, section: DISTURB, q: 'Name 2 tree species that require fire to reproduce.',
    a: ['Jack pine and lodgepole pine.', 'Their serotinous cones are sealed with resin and open in the heat.', 'White pine and red oak are ADAPTED to low-intensity fire, but don’t need it to open their cones or acorns.'],
    test: [
      multi('Which two species need fire to open their cones?', ['Jack pine', 'Lodgepole pine', 'White pine', 'Hemlock', 'Balsam fir'], [0, 1], 'Serotinous cones.'),
    ],
  },
  {
    n: 23, section: DISTURB, q: 'What are the 2 major causes of forest fires in Canada?',
    a: [
      '1. LIGHTNING: slightly less than half of the fires, but about 67% of the area burned (remote, and many start at once).',
      '2. HUMANS: slightly more than half of the fires, but usually spotted and reached quickly.',
    ],
    test: [
      multi('What are the 2 major causes of forest fires in Canada?', ['Lightning', 'Humans', 'Volcanoes', 'Insects', 'Drought'], [0, 1], 'Lightning and people. Drought makes fires worse but doesn’t start them.'),
      mc('Which cause burns the most AREA?', ['Lightning', 'Humans', 'Equal', 'Neither'], 0, 'About 67% of the area, from slightly under half of the fires.'),
      mc('Which cause starts slightly more than half of the fires?', ['Humans', 'Lightning', 'Windburst', 'Spontaneous combustion'], 0, 'Humans.'),
    ],
  },
  {
    n: 24, section: DISTURB, q: '___ occur in deep accumulations of humus, peat and similar dead vegetation that become dry enough to burn.',
    a: ['GROUND fires.', 'Slow, underground and hard to put out fully. They can smoulder all winter and come back up in spring.'],
    test: [
      mc('Which fires burn in deep humus and peat?', ['Ground fires', 'Surface fires', 'Crown fires', 'Backfires'], 0, 'Underground.'),
      mc('Which type of fire can smoulder all winter?', ['Ground fire', 'Crown fire', 'Surface fire', 'None'], 0, 'It moves slowly under the surface.'),
    ],
  },
  {
    n: 25, section: DISTURB, q: '___ burn trees up their entire length to the top. These are the most intense and dangerous wildland fires.',
    a: ['CROWN fires.'],
    test: [
      mc('Which fires are the most intense and dangerous?', ['Crown fires', 'Surface fires', 'Ground fires', 'Campfires'], 0, 'They burn the whole length of the tree.'),
    ],
  },
  {
    n: 26, section: DISTURB, q: '___ burn only surface ground litter and duff.',
    a: ['SURFACE fires.', 'The easiest to put out, and they do the least damage.'],
    test: [
      mc('Which fires burn only surface litter and duff?', ['Surface fires', 'Ground fires', 'Crown fires', 'Peat fires'], 0, 'Easiest to put out.'),
    ],
  },
  {
    n: 27, section: DISTURB, q: 'Which type of fire is typical of the boreal forest?',
    a: ['CROWN fires: intense, and they replace the whole stand.', 'Ground fires also occur in the boreal and tundra.'],
    test: [
      mc('Which type of fire is typical of the BOREAL forest?', ['Crown fire', 'Surface fire', 'Low-intensity fire', 'None'], 0, 'High intensity.'),
    ],
  },
  {
    n: 28, section: DISTURB, q: 'Which type of fire is typical of the GLSL forest?',
    a: ['SURFACE fires: low intensity.', 'They prepare the seedbed and remove competition for white pine and red oak.'],
    check: 'Other slides call these “low intensity ground fires”. The fire types slide lists surface fires for the GLSL, so surface is the safest answer.',
    test: [
      mc('Which type of fire is typical of the GLSL forest?', ['Low-intensity surface fire', 'High-intensity crown fire', 'Peat fire', 'None'], 0, 'White pine and red oak are adapted to it.'),
    ],
  },
  {
    n: 29, section: DISTURB, q: 'Insect infestations are NOT a normal part of the boreal forest life cycle. True or false?',
    a: ['FALSE.', 'Large outbreaks happen regularly and help renew the forest.'],
    test: [
      tf('Insect infestations are a normal part of the boreal forest life cycle.', true, 'They happen regularly and help renew it.'),
    ],
  },
  {
    n: 30, section: DISTURB, q: 'What is the advantage of insect infestations in forests?',
    a: [
      'They remove sick and aging trees.',
      'That means less competition and a more productive ecosystem.',
      'They can also lead to fire, which also helps renew the forest.',
    ],
    test: [
      multi('How can insect outbreaks benefit a forest?', ['Remove sick and aging trees', 'Reduce competition', 'Lead to fire that renews the forest', 'Raise the price of wood'], [0, 1, 2], 'The forest is renewed.'),
    ],
  },
  {
    n: 31, section: DISTURB, q: 'How does disease contribute to the forest ecosystem?',
    a: [
      'It kills weak trees, which opens small gaps so new trees can grow.',
      'Dead and dying trees become snags, cavities and downed wood for wildlife.',
      'Decay returns nutrients to the soil.',
    ],
    check: 'The disturbance lecture has no slide on disease, so this is filled in from the other lectures (gaps, DWD, decay).',
    test: [
      multi('How does disease help a forest?', ['Opens gaps for new trees', 'Makes snags and downed wood for wildlife', 'Returns nutrients to the soil', 'Makes every tree stronger'], [0, 1, 2], 'Gaps, habitat and nutrients.'),
    ],
  },
  {
    n: 32, section: DISTURB, q: 'Give 2 examples of a wind event.',
    a: [
      'Any two of: tornado, microburst, windburst.',
      'Class examples: a tornado at Calabogie and a microburst on Barron Canyon Road.',
      'The result is called blowdown. In Ontario it is usually 5 to 50 ha, but can reach 500,000 ha.',
    ],
    test: [
      multi('Which are wind events?', ['Tornado', 'Microburst', 'Windburst', 'Crown fire', 'Canker'], [0, 1, 2], 'All of them cause blowdown.'),
      mc('Trees broken or uprooted by wind are called…', ['Blowdown', 'Burnover', 'Canker rot', 'Windrows'], 0, 'Blowdown.'),
    ],
  },
  borrow('What are serotinous cones?', DISTURB),
  {
    section: DISTURB, extra: true, q: 'How much of Canada’s and Ontario’s forest was disturbed (State of Canada’s Forests 2024)?',
    a: ['Canada: 4.6% burned, 3.5% affected by insects, 0.2% harvested.', 'Ontario: 0.6% burned, 3.5% affected by insects, 0.1% harvested.', 'Harvest is by far the smallest.'],
    test: [
      order('Put these in order for Canada in 2024, largest area first.', ['Fire', 'Insects', 'Harvest'], '4.6%, 3.5% and 0.2%.'),
      mc('In Ontario, which affected the most forest?', ['Insects', 'Fire', 'Harvest', 'All equal'], 0, '3.5%, compared with 0.6% burned and 0.1% harvested.'),
    ],
  },
  {
    section: DISTURB, extra: true, q: 'When is fire season, and why does suppressing fire cause problems?',
    a: [
      'April 1 to October 31; the peak is mid-May to August.',
      'We put fires out to protect people, property and timber, and to lessen carbon release.',
      'But some species need fire to reproduce, so forest management copies (emulates) the effects of fire.',
    ],
    test: [
      mc('When is the fire season?', ['April 1 to October 31', 'June 1 to August 31', 'January to December', 'May 24 to Labour Day'], 0, 'With the peak from mid-May to August.'),
      tf('Fire suppression works against the way some of our main tree species reproduce.', true, 'E.g. jack pine.'),
    ],
  },

  // ---- Harvesting & renewal ----
  {
    n: 33, section: HARVEST, q: 'What does FRI stand for?',
    a: ['Forest Resource Inventory.', 'An extensive survey of Ontario’s forest, and the basis of forest management planning.'],
    test: [
      mc('FRI stands for…', ['Forest Resource Inventory', 'Forest Regeneration Index', 'Fire Risk Indicator', 'Forest Research Institute'], 0, 'The first step: know what’s out there.'),
    ],
  },
  {
    n: 34, section: HARVEST, q: 'What type of information does the FRI contain?',
    a: ['SPECIES, SIZES and NUMBER of trees in a forested area.', 'It shows the working group and species composition, e.g. Pj50 Sb20 Pb20 Bw10.', 'It is used to choose the harvest system, and is updated every 10 years for each new forest management plan.'],
    test: [
      multi('What information is in the FRI?', ['Species', 'Sizes', 'Number of trees', 'Price of lumber', 'Names of the cutters'], [0, 1, 2], 'Species, sizes and number of trees.'),
      typed('The FRI is updated every how many years?', ['10'], 'At the start of each new forest management plan.'),
    ],
  },
  {
    n: 35, section: HARVEST, q: 'Which guide is used in Ontario to help forest managers create their forest management plans? (full name)',
    a: [
      'Forest Management Guide to Silviculture in the Great Lakes–St. Lawrence and Boreal Forests of Ontario.',
      'Its cover is on the lecture slide, which calls it “the silviculture guide”. It helps planning teams choose silviculture activities that meet their objectives.',
    ],
    test: [
      mc('Which guide helps planning teams choose silviculture treatments?', ['Forest Management Guide to Silviculture in the Great Lakes–St. Lawrence and Boreal Forests of Ontario', 'Ontario Wetland Evaluation System', 'State of Canada’s Forests', 'A Field Guide to Forest Insects'], 0, 'The silviculture guide.'),
    ],
  },
  {
    n: 36, section: HARVEST, q: 'Clearcut harvests mimic what type(s) of natural disturbance?',
    a: ['LARGE, intense events: high-intensity crown fires, large insect infestations and large wind events.'],
    test: [
      multi('Clearcuts mimic…', ['High-intensity crown fires', 'Large insect infestations', 'Large wind events', 'Ice storms', 'Low-intensity fires'], [0, 1, 2], 'Big events that replace the whole stand.'),
    ],
  },
  {
    n: 37, section: HARVEST, q: 'Shelterwood harvests mimic what type(s) of natural disturbance?',
    a: ['LOW-INTENSITY ground (surface) fires.', 'Like those fires, it removes competition under white pine and red oak. Herbicide after harvest does the job the fire did.'],
    test: [
      mc('Shelterwood harvests mimic…', ['Low-intensity ground fires', 'High-intensity crown fires', 'Tornadoes', 'Ice storms'], 0, 'White pine and red oak are adapted to them.'),
      mc('In shelterwood, what does the job that fire did in removing competition?', ['Herbicide', 'Fertilizer', 'Irrigation', 'Pruning'], 0, 'Chemical herbicide applied after harvest.'),
    ],
  },
  {
    n: 38, section: HARVEST, q: 'Selection harvests mimic what type(s) of natural disturbance?',
    a: ['SMALL events: small wind bursts, disease and ice storms.', 'Marking a dying tree for removal makes the same gap it would leave if it fell.'],
    test: [
      multi('Selection harvests mimic…', ['Small wind bursts', 'Disease', 'Ice storms', 'Crown fires', 'Large insect infestations'], [0, 1, 2], 'Small gaps, one or a few trees at a time.'),
    ],
  },
  {
    section: HARVEST, extra: true, q: 'How is regeneration achieved in each silvicultural system?',
    a: [
      'Clearcut: artificial regeneration (planting) is required, unless it is poplar.',
      'Shelterwood: natural or artificial. Thinned from below: intermediate, suppressed and undesirable trees (red maple, balsam fir) are removed.',
      'Selection: natural regeneration, in a stand with trees of many ages.',
    ],
    test: [
      mc('Which system relies on natural regeneration in a multi-aged stand?', ['Selection', 'Clearcut', 'Shelterwood', 'None'], 0, 'Young trees are already growing when others are removed.'),
      mc('Which species does NOT need planting after a clearcut?', ['Poplar', 'Jack pine', 'Red pine', 'White spruce'], 0, 'Poplar suckers from its roots.'),
      mc('“Thinning from below” in a shelterwood removes…', ['Intermediate, suppressed and undesirable trees', 'The tallest, healthiest trees', 'Only dead trees', 'Every tree in the stand'], 0, 'E.g. red maple and balsam fir under white pine.'),
    ],
  },
  {
    section: HARVEST, extra: true, q: 'What are Silviculture Ground Rules (SGRs)?',
    a: [
      'Rules for each forest unit that follow how its trees naturally regenerate.',
      'They set out the current condition, silviculture system, future condition, standards and allowed treatments.',
      'A plan can’t stray from them without approval from the OMNRF.',
      'You can’t convert a stand to a different type.',
    ],
    test: [
      mc('A forest unit is decided by…', ['The dominant species in the stand', 'The size of the stand', 'The nearest town', 'The age of the road'], 0, 'SGRs are written for each forest unit.'),
      tf('A company may ignore the Silviculture Ground Rules if it costs less.', false, 'It needs a good reason and authorization from the OMNRF.'),
    ],
  },
  {
    section: HARVEST, extra: true, q: 'How is a stand renewed after harvest?',
    a: [
      'Industry MUST regenerate every stand it harvests.',
      'Poplar: on its own, by suckering.',
      'Selection system: the young trees left behind keep growing.',
      'Most conifers: artificial regeneration, usually planting. Direct and aerial seeding are other options.',
      'Nursery seedlings take from 3 months to 4 years to grow.',
    ],
    test: [
      mc('Poplar usually regenerates by…', ['Suckering', 'Planting', 'Aerial seeding', 'Grafting'], 0, 'New shoots from the roots.'),
      mc('Conifers are usually regenerated by…', ['Tree planting', 'Suckering', 'Leaving the stumps', 'Pruning'], 0, 'Artificial regeneration.'),
      tf('The forest industry must regenerate every stand it harvests.', true, 'It is required.'),
    ],
  },
  {
    section: HARVEST, extra: true, q: 'What are the 3 seedling stock types?',
    a: ['Bareroot: lifted from a field with no soil on the roots.', 'Jiffy pod: grown in a pellet wrapped in mesh.', 'Container: grown in a tray, with a loose soil plug.'],
    test: [
      multi('Select the seedling stock types.', ['Bareroot', 'Jiffy pod', 'Container', 'Whorled', 'Serotinous'], [0, 1, 2], 'Bareroot, jiffy pod and container.'),
      mc('Which stock type has a mesh around its plug?', ['Jiffy pod', 'Bareroot', 'Container', 'All of them'], 0, 'Jiffy pod.'),
    ],
  },
];

const SORTS: SortDrill[] = [
  {
    id: 'mimic', title: 'What does each harvest mimic?', prompt: 'Match each natural disturbance to the harvest system that mimics it.', bins: ['Clearcut', 'Shelterwood', 'Selection'],
    items: [
      { label: 'High-intensity crown fire', bin: 'Clearcut' }, { label: 'Large insect infestation', bin: 'Clearcut' }, { label: 'Large wind event', bin: 'Clearcut' },
      { label: 'Low-intensity ground fire', bin: 'Shelterwood' },
      { label: 'Small wind burst', bin: 'Selection' }, { label: 'Disease', bin: 'Selection' }, { label: 'Ice storm', bin: 'Selection' },
    ],
  },
  {
    id: 'fires', title: 'Fire types', prompt: 'Which type of fire does each describe?', bins: ['Ground fire', 'Surface fire', 'Crown fire'],
    items: [
      { label: 'Burns deep humus and peat', bin: 'Ground fire' }, { label: 'Can smoulder all winter', bin: 'Ground fire' },
      { label: 'Burns only litter and duff', bin: 'Surface fire' }, { label: 'Easiest to put out', bin: 'Surface fire' }, { label: 'Typical of the GLSL', bin: 'Surface fire' },
      { label: 'Burns the whole tree', bin: 'Crown fire' }, { label: 'Most intense and dangerous', bin: 'Crown fire' }, { label: 'Typical of the boreal', bin: 'Crown fire' },
    ],
  },
  {
    id: 'slopes', title: 'Upper, mid or lower slope?', prompt: 'Put each one on its slope.', bins: ['Upper', 'Mid', 'Lower'],
    items: [
      { label: 'Shallow soil, holds less water', bin: 'Upper' }, { label: 'Pines and oaks', bin: 'Upper' },
      { label: 'Telluric water table', bin: 'Mid' }, { label: 'Sugar maple and beech', bin: 'Mid' },
      { label: 'Most water available', bin: 'Lower' }, { label: 'Cedar and black ash', bin: 'Lower' }, { label: 'Spruces', bin: 'Lower' },
    ],
  },
  {
    id: 'sites', title: 'Tree sites', prompt: 'Which site suits each tree?', bins: ['Dry or rocky', 'Moist, rich, well drained', 'Wet, poorly drained'],
    items: [
      { label: 'Jack pine', bin: 'Dry or rocky' }, { label: 'Red pine', bin: 'Dry or rocky' },
      { label: 'Sugar maple', bin: 'Moist, rich, well drained' }, { label: 'Beech', bin: 'Moist, rich, well drained' }, { label: 'Basswood', bin: 'Moist, rich, well drained' }, { label: 'White ash', bin: 'Moist, rich, well drained' },
      { label: 'Black ash', bin: 'Wet, poorly drained' }, { label: 'Larch', bin: 'Wet, poorly drained' }, { label: 'Black spruce', bin: 'Wet, poorly drained' }, { label: 'Silver maple', bin: 'Wet, poorly drained' },
    ],
  },
];

const RANKS: RankDrill[] = [
  {
    id: 'codit-walls', title: 'CODIT walls', prompt: 'Put the walls in order, weakest first.',
    order: ['Wall 1: top and bottom (plugged vessels)', 'Wall 2: inner (latewood)', 'Wall 3: sides (ray cells)', 'Wall 4: barrier zone'],
    explain: 'The numbers go from weakest to strongest. Wall 4 only forms after wounding.',
  },
  {
    id: 'manage-forest', title: 'How to manage a forest', prompt: 'Put the steps in order.',
    order: ['Know what’s out there (FRI)', 'Create a forest management plan with the silviculture guide', 'Harvest, following the Silviculture Ground Rules', 'Regenerate the stand'],
    explain: 'Inventory, plan, harvest, renew.',
  },
];

export const ECOLOGY_FINAL: StudyGuide = {
  id: 'ecology-final', sections: [SEED, SITE, CODIT, CROWN, DISTURB, HARVEST], allLabel: 'All topics',
  cards: CARDS, sorts: SORTS, ranks: RANKS,
};
