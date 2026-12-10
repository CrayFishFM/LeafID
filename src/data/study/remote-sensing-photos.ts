/**
 * Photo ID cards for the Remote Sensing final review. The images come from the Week 6 and Week 11
 * lectures and the labelled imagery set; they live in public/study/remote-sensing.
 */

import { photoCards as cardsFor, studyImage as imageFor, type Photo } from './photos';
import type { StudyCard } from './types';

export const studyImage = (file: string, alt: string) => imageFor('remote-sensing', file, alt);

const SHORE = 'What type of shoreline is this?';
const WETLAND = 'What type of wetland is this?';
const ROCK = 'What type of bedrock is this?';
const DISTURBANCE = 'What disturbance is this?';
const OPENING = 'What human-made opening is this?';
const CROSSING = 'What type of water crossing is this?';
const HARVEST = 'What harvest system is this?';

const PHOTOS: Photo[] = [
  // Shorelines and water
  { file: 'bedrock-shoreline', noTest: true, name: 'Bedrock shoreline', ask: SHORE, alt: 'Jagged grey shoreline with small rocky islands offshore', clues: ['Jagged shoreline, usually a darker tone than a gravel beach.'], wrong: ['Sand shoreline', 'Gravel shoreline', 'Vegetated shoreline'] },
  { file: 'gravel-shoreline', noTest: true, name: 'Gravel shoreline', ask: SHORE, alt: 'Narrow grey beach between trees and breaking waves', clues: ['A greyer tone for a gravelled or cobbled beach.'], wrong: ['Sand shoreline', 'Bedrock shoreline', 'Vegetated shoreline'] },
  { file: 'sand-shoreline', noTest: true, name: 'Sand shoreline', ask: SHORE, alt: 'Wide, pale, straight beach beside open water', clues: ['The lightest tone; usually a curved or straight beach.'], wrong: ['Gravel shoreline', 'Bedrock shoreline', 'Vegetated shoreline'] },
  { file: 'vegetated-shoreline', noTest: true, name: 'Vegetated shoreline', ask: SHORE, alt: 'Trees growing down to the edge of brown water', clues: ['Mottled, irregular shoreline; downed trees may be seen.'], wrong: ['Sand shoreline', 'Gravel shoreline', 'Bedrock shoreline'] },
  { file: 'rapids', name: 'Rapids', alt: 'River narrowing between forested banks with a paler stretch of water', clues: ['White water between darker spots, where the banks are narrower.', 'High bank lines and rock ledges; sometimes a portage trail.'], wrong: ['Beaver pond', 'Kettle lake', 'Silted water'] },
  { file: 'shallows', noTest: true, name: 'Shallows', ask: 'What does the light tone near shore show?', alt: 'Pale water grading to deep blue away from shore', clues: ['Tone gradually lightens toward shore: shallower water with shoals and sandbars.'], wrong: ['Silted water', 'Rapids', 'Ice'] },
  { file: 'silted', noTest: true, name: 'Silted water', ask: 'What is the lighter patch in the water?', alt: 'Cloudy pale water along a built-up shoreline', clues: ['A lighter, cloud-like disturbance with rounded edges.', 'Shallow water has a straighter edge, not a rounded, cloud-like one.'], wrong: ['Shallows', 'Rapids', 'Sun glare'] },
  // Wetlands
  { file: 'marsh', name: 'Marsh', ask: WETLAND, alt: 'Open water patches scattered through low brown vegetation beside a lake', clues: ['Water shows between the vegetation; dominated by aquatic plants, few or no trees.', 'Often ring-like vegetation, from brush to grass to open water.'], wrong: ['Bog', 'Treed swamp', 'Vernal pool'] },
  { file: 'fen', name: 'Fen', ask: WETLAND, alt: 'Open, low vegetation with a narrow winding channel through conifer forest', clues: ['You can often still see water flowing through a fen (runoff and groundwater).', 'Mostly herbaceous plants, like a bog, but a bog is usually circular.'], wrong: ['Bog', 'Treed swamp', 'Vernal pool'] },
  { file: 'bog', name: 'Bog', ask: WETLAND, alt: 'Small oval brown opening surrounded by dark conifers', clues: ['Usually circular: a wet kettle covered with a mat of vegetation.'], wrong: ['Marsh', 'Treed swamp', 'Fen'] },
  { file: 'beaver-meadow', name: 'Beaver meadow', alt: 'Pale grassy opening in forest with a dark narrow creek winding through it', clues: ['A dark creek running through lighter-toned grassland: a beaver pond whose dam has broken.', 'Often a small dark pond above the old dam.'], wrong: ['Bog', 'Log landing', 'Beaver pond'] },
  { file: 'treed-swamp', name: 'Treed swamp', ask: WETLAND, alt: 'Dark, mottled, continuous tree canopy behind a shoreline', clues: ['Looks wet, with a dark, irregular, mottled tone, but the canopy of trees or shrubs is intact.'], wrong: ['Marsh', 'Bog', 'Fen'] },
  // Landforms and bedrock
  { file: 'cliff', name: 'Cliff', alt: 'Long pale band of bare rock along a wooded hillside', clues: ['Light-coloured with no vegetation, often along a hillside.', 'This one is a long, continuous face; an outcrop is a smaller patch.'], wrong: ['Gravel road', 'Sand shoreline', 'Esker'] },
  { file: 'rock-outcrop', name: 'Rock outcrop', alt: 'Small irregular patches of bare pale ground in dense forest', clues: ['Light-coloured with no vegetation, showing through the canopy.', 'Common on the Canadian Shield.'], wrong: ['Log landing', 'Bog', 'Kettle'] },
  { file: 'valley', name: 'Valley or gully', ask: 'What landform runs through the forest?', alt: 'Forest with darker branching lines running through it beside farm fields', clues: ['V-shaped; one side is shaded by the sun.', 'A watercourse often follows the middle, the lowest point.'], wrong: ['Esker', 'Drumlin', 'Moraine'] },
  { file: 'talus', name: 'Talus', ask: 'What is the rocky slope below the cliff along this canyon?', alt: 'Dark river canyon through forest with a pale rocky strip along one side', clues: ['Rocky terrain below a rock ledge or escarpment cliff, often with large boulders. This is the Barron Canyon.'], wrong: ['Moraine', 'Outwash', 'Flood plain'] },
  { file: 'dune', name: 'Sand dunes', alt: 'Bright, irregular bare patches on a strip of land between two bodies of water', clues: ['Very light tone, wind-shaped, along the shore of a large lake. This is Sandbanks Provincial Park.'], wrong: ['Outwash', 'Kame', 'Quarry'] },
  { file: 'moraine', name: 'Moraine', ask: 'What glacial landform forms the long ridge north of the lake?', alt: 'Grey shaded relief of rough ridged ground north of a large lake', clues: ['The Oak Ridges Moraine on a hillshade: a pair of large ridges left at the edges of glaciers.'], wrong: ['Esker', 'Kettle', 'Lacustrine plain'] },
  { file: 'drumlin', name: 'Drumlin', alt: 'Smooth, rounded, elongated grassy hill in farmland', clues: ['A smooth, streamlined, teardrop-shaped hill.', 'Drumlins in a field all point in one direction.'], wrong: ['Esker', 'Kettle', 'Talus'] },
  { file: 'esker', name: 'Esker', ask: 'What is the winding ridge between the lakes?', alt: 'Narrow winding wooded ridge running between frozen lakes', clues: ['A snaky, crested ridge of sand and gravel: a former river in, on or under the ice.'], wrong: ['Drumlin', 'Kame', 'Causeway'] },
  { file: 'kame', name: 'Kame', ask: 'What glacial landform is the bare sand and gravel mound (a colour-infrared photo)?', alt: 'Turquoise bare mound surrounded by red vegetation in a colour-infrared photo', clues: ['A mound of crudely stratified sand and gravel with hummocky topography.', 'Red is healthy vegetation in colour infrared; bare ground shows blue-green.'], wrong: ['Kettle', 'Erratic', 'Lacustrine plain'] },
  { file: 'kettle', name: 'Kettle lakes', ask: 'What type of lakes are these?', alt: 'Several small, separate dark lakes in forest', clues: ['Small, isolated lakes, often with no surface outlet, left by melting blocks of buried ice.'], wrong: ['Oxbow lakes', 'Beaver ponds', 'Dam backwaters'] },
  { file: 'erratic', name: 'Erratic boulder', alt: 'Large single rounded boulder sitting on flat ground', clues: ['A boulder carried far by a glacier and dropped; it doesn’t match the local bedrock.'], wrong: ['Talus', 'Rock outcrop', 'Kame'] },
  { file: 'flood-plain', name: 'Flood plain', alt: 'Park with trees and a bench standing in shallow brown water', clues: ['Ground next to a river or stream that floods more or less regularly.'], wrong: ['Treed swamp', 'Marsh', 'Lacustrine plain'] },
  { file: 'oxbow-lake', name: 'Oxbow lake', ask: 'What forms when a loop like this is cut off from the river?', alt: 'River with a tight meander loop winding through green forest', clues: ['A cut-off meander, often filled with marsh, brush and forest.', 'Concentric light bands on one side and a steep undercut on the other show the stream moving sideways.'], wrong: ['Kettle lake', 'Beaver pond', 'Outwash'] },
  { file: 'outwash', name: 'Outwash', alt: 'Wide braided river channels spread across a flat grey plain below mountains', clues: ['A glacial meltwater plain: material carried away from the glacier and dropped beyond the moraine (Copper River, Alaska).'], wrong: ['Lacustrine plain', 'Oxbow lake', 'Kettle'] },
  { file: 'igneous', name: 'Igneous', ask: ROCK, alt: 'Massive, coarse, speckled rock face with no layers', clues: ['Non-stratified: no layers.'], wrong: ['Sedimentary', 'Metamorphic', 'Loess'] },
  { file: 'metamorphic', name: 'Metamorphic', ask: ROCK, alt: 'Smooth, folded, rippled rock along a shoreline', clues: ['Non-stratified, strongly jointed, with a ridge-and-swale look.'], wrong: ['Sedimentary', 'Igneous', 'Loess'] },
  { file: 'sedimentary', name: 'Sedimentary', ask: ROCK, alt: 'Flat horizontal rock layers and a rock pillar at the water’s edge', clues: ['Stratified: clear horizontal layers and blocky cross-sections.'], wrong: ['Igneous', 'Metamorphic', 'Loess'] },
  // Disturbances
  { file: 'fire', name: 'Fire', ask: DISTURBANCE, alt: 'Glowing line and smoke moving through forest, seen from above', clues: ['An active fire front with smoke behind it.'], wrong: ['Blowdown', 'Rockslide', 'Flood'] },
  { file: 'rockslide', name: 'Rockslide', ask: DISTURBANCE, alt: 'Slope covered in broken boulders between trees', clues: ['Rock and debris cover everything as gravity pulls them down.', 'From above, look for breaks in forest, roads and waterways.'], wrong: ['Blowdown', 'Fire', 'Flood'] },
  { file: 'blowdown', name: 'Blowdown', ask: 'What natural disturbance is this?', alt: 'Large area of flattened trees with standing forest at the edge', clues: ['Most or all trees in the stand are down, lying in the same direction.'], wrong: ['Flood', 'Fire', 'Rockslide'] },
  // Openings and crossings
  { file: 'landing', name: 'Log landing', ask: OPENING, alt: 'Cleared bare ground with rows of stacked logs beside a road', clues: ['Cleared ground at the roadside with stacked logs.'], wrong: ['Sand pit', 'Airfield', 'Fire tower site'] },
  { file: 'fire-tower', name: 'Fire tower', ask: OPENING, alt: 'Tiny clearing with a small bright structure in unbroken forest', clues: ['A very small clearing with a single structure in continuous forest.'], wrong: ['Log landing', 'Quarry', 'Rural airfield'] },
  { file: 'dam', name: 'Dam', ask: 'What structure is this?', alt: 'Wide dark water that abruptly changes to a narrow rocky channel', clues: ['The water changes width abruptly where the dam is.'], wrong: ['Bridge', 'Ford', 'Culvert'] },
  { file: 'bridge', name: 'Bridge', ask: CROSSING, alt: 'Pale road passing over a dark river', clues: ['The road carries on over open water that flows underneath.'], wrong: ['Culvert', 'Ford', 'Dam'] },
  { file: 'culvert', name: 'Culvert', ask: CROSSING, alt: 'Narrow dark stream stopping at one side of a road and continuing on the other', clues: ['A small stream reaches the road, disappears and carries on at the other side.'], wrong: ['Bridge', 'Ford', 'Causeway'] },
  { file: 'ford', name: 'Ford', ask: CROSSING, alt: 'Faint trail meeting a narrow dark stream in forest with no structure', clues: ['The trail goes down to the water and out the other side, with no structure.'], wrong: ['Bridge', 'Culvert', 'Causeway'] },
  { file: 'causeway', name: 'Causeway', ask: 'What type of crossing carries the long straight road over the wetland?', alt: 'Long straight road running across marsh and shallow water', clues: ['A road raised on fill across wide, shallow water or wetland.'], wrong: ['Bridge', 'Ford', 'Culvert'] },
  // Linear features and roads
  { file: 'hydro-line', name: 'Hydro line', ask: 'What made the cleared strip running down to the river?', alt: 'Cleared strip through forest that ends at a river bank', clues: ['The cleared strip runs right to the river and the wires cross overhead: no bridge is needed.'], wrong: ['Railway', 'Gravel road', 'Highway'] },
  { file: 'pipeline', name: 'Pipeline', ask: 'What is the green corridor that crosses the road?', alt: 'Straight grassy corridor through forest crossing a pale road', clues: ['A straight, even-width, grassy corridor with no towers.'], wrong: ['Railway', 'Logging road', 'Stream'] },
  { file: 'railway', name: 'Railway', ask: 'What linear feature is this?', alt: 'Long straight narrow corridor with a line of pale rectangles through forest', clues: ['Long and straight with only gentle curves; here you can see the rail cars.'], wrong: ['Pipeline', 'Highway', 'Hydro line'] },
  { file: 'highway', name: 'Highway', ask: 'What type of road is the widest one?', alt: 'Wide multi-lane paved road with ramps crossing a smaller road', clues: ['Wide and paved, with several lanes and turning lanes or ramps.'], wrong: ['Logging road', 'Gravel road', 'Trail'] },
  { file: 'logging-road', name: 'Logging road', ask: 'What type of road leads to the cut areas?', alt: 'Narrow pale road winding through forest to irregular openings', clues: ['Narrow, unpaved and winding, ending at cut areas or landings.'], wrong: ['Highway', 'Railway', 'Pipeline'] },
  { file: 'gravel-road', name: 'Gravel road', ask: 'What type of road is this?', alt: 'Pale, even-toned roads meeting in open fields', clues: ['Light, even tone, no painted lines, wider and straighter than a logging road.'], wrong: ['Highway', 'Railway', 'Trail'] },
  // Industry
  { file: 'quarry', name: 'Quarry', ask: OPENING, alt: 'Large pale stepped excavation with straight edges', clues: ['Light-toned rock cut into steps or benches with sharp edges.'], wrong: ['Log landing', 'Lumber mill', 'Airfield'] },
  { file: 'sand-pit', name: 'Sand pit', ask: OPENING, alt: 'Irregular orange-brown bare ground with equipment in the middle', clues: ['Smooth, sandy-coloured ground with irregular edges; no rock benches.'], wrong: ['Quarry', 'Log landing', 'Rural airfield'] },
  { file: 'pulp-mill', name: 'Pulp mill', ask: 'What type of site is this?', alt: 'Large industrial buildings and pale piles beside rail tracks and houses', clues: ['Large connected buildings and wood chip piles, next to rail lines and a town.'], wrong: ['Quarry', 'Log landing', 'Airport'] },
  { file: 'lumber-mill', name: 'Lumber mill (sawmill)', ask: 'What type of site is this?', alt: 'Rows of neat rectangular stacks around a few buildings beside a pond', clues: ['A yard with neat rows of stacked lumber, beside water and a road.'], wrong: ['Pulp mill', 'Quarry', 'Gravel pit'] },
  { file: 'rural-airfield', name: 'Rural airfield', ask: OPENING, alt: 'Two straight grass strips meeting in a field, with a small building', clues: ['Long, straight, wide grass strips with a small building and a short access road.'], wrong: ['Pipeline', 'Log landing', 'Strip cut'] },
  // Stands and harvest systems
  { file: 'mature-plantation', name: 'Mature plantation', ask: 'What type of stand is this?', alt: 'Evenly spaced straight rows of conifers with snow between them', clues: ['Straight rows of the same species and size.'], wrong: ['Natural conifer stand', 'Selection harvest', 'Seed tree cut'] },
  { file: 'clearcut-standards', name: 'Clearcut with standards', ask: HARVEST, alt: 'Large irregular opening with roads and scattered clumps of trees left standing', clues: ['A large opening with patches or single trees (standards) left standing.'], wrong: ['Selection', 'Uniform shelterwood', 'Strip cut'] },
  { file: 'strip-cut', name: 'Strip cut', ask: HARVEST, alt: 'Parallel bare bands alternating with bands of standing conifers', clues: ['Parallel cut strips alternating with uncut strips.'], wrong: ['Selection', 'Seed tree', 'Uniform shelterwood'] },
  { file: 'seed-tree', name: 'Seed tree', ask: HARVEST, alt: 'Scattered single tree crowns with open ground between them', clues: ['Single trees left scattered over the opening to seed it.'], wrong: ['Selection', 'Strip cut', 'Clearcut with no trees left'] },
  { file: 'selection', name: 'Selection', ask: HARVEST, alt: 'Nearly continuous hardwood canopy with crowns of many sizes and a few dark gaps', clues: ['The canopy stays nearly continuous, with small scattered gaps and crowns of many sizes.'], wrong: ['Clearcut', 'Strip cut', 'Seed tree'] },
  { file: 'uniform-shelterwood', name: 'Uniform shelterwood', ask: 'What harvest system is in the lower half?', alt: 'Evenly thinned stand with ground showing between crowns, beside a dense uncut stand', clues: ['Evenly thinned: regularly spaced crowns with ground showing between them, next to the uncut stand.'], wrong: ['Selection', 'Clearcut', 'Strip cut'] },
];

export const photoCards = (section: string): StudyCard[] => cardsFor('remote-sensing', PHOTOS, section, 'What is this feature?');
