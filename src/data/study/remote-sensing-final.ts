/**
 * Remote Sensing final written test review, from the course's final review summary (test December 17, 2026),
 * answered from the Week 6 and Week 11 natural features lectures, Ben Gwilliam's (OWA) presentation, the PRF
 * PSP protocols, the Ontario PSP / PGP manual and the labelled imagery set. Card numbers are the review's.
 * Questions 35–47 are midterm material, so those cards are reused from the midterm, Ecology and Forest
 * Environment guides. `check` marks answers that the course files don't spell out.
 */

import { ECOLOGY } from './ecology';
import { FOREST_ENVIRONMENT } from './forest-environment';
import { REMOTE_SENSING } from './remote-sensing';
import { photoCards, studyImage } from './remote-sensing-photos';
import { mc, multi, order, tf, typed, type RankDrill, type SortDrill, type StudyCard, type StudyGuide } from './types';

const PLOTS = 'Field plots & data';
const WATER = 'Water & wetlands';
const LAND = 'Landforms & disturbances';
const HUMAN = 'Human-made features';
const DRONES = 'Drones, LiDAR & GIS';
const MIDTERM = 'Midterm material';
const PHOTOS = 'Photo ID';

// ---- Reused cards ----

/** The midterm review's cards for question `midtermN`, renumbered for the final. */
function midterm(midtermN: number, n: number, section = MIDTERM): StudyCard[] {
  const cards = REMOTE_SENSING.cards.filter((c) => c.n === midtermN);
  if (!cards.length) throw new Error(`No midterm card for question ${midtermN}`);
  return cards.map((c) => ({ ...c, n, section }));
}

/** One card from another guide, found by its question. */
function borrow(guide: StudyGuide, q: string, n: number, section: string): StudyCard {
  const card = guide.cards.find((c) => c.q === q);
  if (!card) throw new Error(`No "${q}" card in ${guide.id}`);
  return { ...card, n, section };
}

// ---- Cards ----

const NO_LECTURE = 'The human-made features lecture isn’t in the course files; this comes from the labelled imagery set and general forestry knowledge. Compare it with your notes.';
const NO_DEMO = 'There are no notes from the drone demonstration in the course files; this is general knowledge. Add what Ben showed you.';

const CARDS: StudyCard[] = [
  // ---- Field plots & data ----
  {
    n: 1, section: PLOTS, q: 'Why is it important to have a protocol for collecting forest data in an established plot network?',
    a: [
      'Everyone measures the same things the same way, so data is consistent between crews, plots and years.',
      'New data is added to and compared with earlier measurements. If the method changes, you can’t tell real growth from measurement differences.',
      'The data feeds growth and yield models, inventories and LiDAR calibration, so mistakes spread: in a 400 m² plot each tree represents 25 trees per hectare, so an error on one tree is an error on 25.',
      'Someone else can find the plot and repeat the measurements (PSPs are ideally remeasured every 10 years).',
    ],
    test: [
      multi('Why do plot networks need a protocol?', ['Data is consistent between crews and years', 'Remeasurements can be compared with earlier ones', 'Others can repeat the measurements', 'So each crew can choose its own method'], [0, 1, 2], 'Consistent, comparable and repeatable.'),
      typed('In a 400 m² plot, each tree represents how many trees per hectare?', ['25'], '10,000 m² ÷ 400 m² = 25.'),
      typed('PSPs at the Petawawa Research Forest should ideally be remeasured every how many years?', ['10'], 'Every 10 years.'),
    ],
  },
  {
    n: 2, section: PLOTS, q: 'Why should field data be neat and tidy, and include a name and date?',
    a: [
      'Someone else has to read it, enter it and find the plot again. Illegible data may mean going back to the field, or losing it.',
      'Name: so there is someone to ask when something is unclear or looks wrong.',
      'Date: growth is the change between two measurements, so you need to know when each was taken (and whether it was before or after the growing season).',
      'Also record plot numbers, units and notes about anything unusual.',
    ],
    test: [
      mc('Why must a plot tally sheet have a date?', ['Growth is calculated between measurement dates', 'It sets the photo scale', 'It calibrates the Vertex', 'It gives the UTM zone'], 0, 'Growth is the change between two dated measurements.'),
      mc('Why put your name on a tally sheet?', ['So there is someone to ask about unclear or odd data', 'So you own the data', 'It replaces the plot number', 'It is only for marks'], 0, 'Someone has to be able to follow up.'),
    ],
  },
  {
    n: 3, section: PLOTS, q: 'What data is collected in a LiDAR calibration plot?',
    a: [
      'Species.',
      'Status: live or dead.',
      'DBH.',
      'Heights (all trees, or a good sample).',
      'Plot location by sub-metre GPS, so the plot lines up with the point cloud.',
      'The tally sheet also has each tree’s azimuth and distance from the post, origin, quality class, crown class, live crown ratio and decay class.',
    ],
    test: [
      multi('Select the typical data collected in a LiDAR calibration plot.', ['Species', 'Live / dead status', 'DBH', 'Tree heights', 'Sub-metre GPS position', 'Cloud cover'], [0, 1, 2, 3, 4], 'Species, status, diameters, heights and an accurate position.'),
      mc('Why does a calibration plot need a sub-metre GPS position?', ['So plot measurements line up with the LiDAR point cloud', 'To measure tree height', 'To set declination', 'So the plot can be square'], 0, 'The plot has to match the same patch of the point cloud.'),
    ],
  },
  {
    n: 4, section: PLOTS, q: 'What are the radius and area of the LiDAR calibration plots?',
    a: [
      'Large tree plot: radius 11.28 m, area 400 m² (0.04 ha).',
      'Small tree plot, at the same centre: radius 3.99 m, area 50 m².',
      'Area = π × r²: π × 11.28² = 400 m².',
      'Fixed-area plots of at least 400 m²; circular plots are preferred because they are easier to lay out.',
    ],
    check: 'These are the sizes on Ben Gwilliam’s LiDAR plot slide (the small plot’s area is worked out from its radius). Confirm they match your Deep River tally sheets.',
    test: [
      typed('What is the radius of the large tree plot, in metres?', ['11.28'], '11.28 m.'),
      typed('What is the area of the large tree plot, in m²?', ['400'], 'π × 11.28² = 400 m².'),
      typed('What is the radius of the small tree plot, in metres?', ['3.99'], '3.99 m, which is 50 m².'),
      mc('Which plot shape is preferred for LiDAR calibration?', ['Circular', 'Square', 'Rectangular', 'Variable radius (prism)'], 0, 'Fixed-area and circular: easier to lay out.'),
    ],
  },
  borrow(FOREST_ENVIRONMENT, 'What is DBH?', 5, PLOTS),
  {
    n: 5, section: PLOTS, q: 'How is DBH measured in a plot, and why is it important?',
    a: [
      'With a diameter tape wrapped around the stem 1.3 m up from the base on the uphill side, level and snug. In a remeasured plot, measure at the tag or the old DBH mark.',
      'It is one of the most significant tree measurements: a key input for volume and basal area.',
      'Measuring at the same height every time makes trees, and years, comparable.',
      'It also sets size classes such as pole and sawlog.',
    ],
    test: [
      multi('What is DBH used to calculate?', ['Basal area', 'Volume', 'Azimuth', 'Photo scale'], [0, 1], 'DBH is a key input for basal area and volume.'),
      mc('In a remeasured plot, where do you take DBH on a tagged tree?', ['At the tag or old DBH mark', 'Always exactly 1.3 m, ignoring the tag', 'At the stump', 'At the first live branch'], 0, 'Measuring at the same spot makes the years comparable.'),
    ],
  },
  borrow(FOREST_ENVIRONMENT, 'Where do you take DBH on different trees?', 5, PLOTS),
  {
    n: 6, section: PLOTS, q: 'Clinometer or Vertex: which would you rather use, and why?',
    a: [
      'Example answer: the Vertex for plot work. It measures the distance for you and calculates the height, so it is faster and less prone to math errors.',
      'But carry a clinometer: it is cheap, has no batteries and is the backup if the Vertex fails.',
    ],
    opinion: true,
  },
  borrow(FOREST_ENVIRONMENT, 'What is a clinometer?', 6, PLOTS),
  {
    n: 7, section: PLOTS, q: 'What are the advantages of using a Vertex?',
    a: [
      'It measures distance and angle electronically and calculates the height: no tape and no math.',
      'It uses sound (ultrasound) to a transponder on the tree, so you can stand wherever you have a good view of the top, even through brush.',
      'Faster and more accurate: PRF measures PSP heights with a Vertex to the nearest 0.1 m.',
      'It also measures horizontal distance, so it can check whether a tree is inside the plot.',
      'Drawbacks: batteries, cost, and it must be calibrated (twice a day, and after a 10 °C change).',
    ],
    test: [
      multi('Select the advantages of a Vertex over a clinometer.', ['Calculates height for you', 'No tape needed for distance', 'Can check plot radius', 'Never needs calibration', 'Needs no batteries'], [0, 1, 2], 'It does need batteries and calibration.'),
      mc('A Vertex measures distance using…', ['Sound (ultrasound)', 'GPS', 'Radar', 'A magnetic field'], 0, 'Ultrasound to a transponder on the tree.'),
      typed('How many times a day should a Vertex be calibrated?', ['2', 'twice', 'two'], 'Morning and afternoon, and after a 10 °C temperature change.'),
    ],
  },
  {
    n: 8, section: PLOTS, q: 'Why is field data important in remote sensing?',
    a: [
      'Calibration: LiDAR doesn’t measure volume or basal area directly. Plot measurements train the model that predicts them from the point cloud.',
      'Validation: comparing predictions with ground measurements shows how accurate they are.',
      'It fills in what sensors can’t see well, such as species, stem quality and the understorey.',
    ],
    test: [
      mc('In an area-based LiDAR inventory, field plots are used to…', ['Train and check the model that predicts attributes like volume', 'Power the sensor', 'Replace the LiDAR', 'Remove clouds'], 0, 'Plot measurements plus plot LiDAR statistics are the training data.'),
      tf('LiDAR inventories can be made without any ground plots.', false, 'LiDAR needs calibration plots to predict inventory attributes.'),
      mc('Which machine-learning algorithm does the OWA private land inventory use?', ['Random Forest', 'Linear regression', 'Photogrammetry', 'K-means'], 0, 'Random Forest: easy to use, but a black box that needs many plots and can’t extrapolate.'),
    ],
  },
  {
    n: 9, section: PLOTS, q: 'Is the ArcGIS Field Maps app suitable for collecting useful forest data?',
    a: [
      'Example answer: yes. Your location shows on the imagery, forms with drop-down lists keep data consistent, and it goes straight into the GIS with no paper to re-enter.',
      'Maps can be downloaded to work offline.',
      'Limits: phone GPS is only good to a few metres (worse under canopy), so plot centres need a sub-metre receiver; batteries, cold and rain are problems; it needs a licence and setup.',
    ],
    opinion: true,
  },

  // ---- Water & wetlands ----
  {
    n: 11, section: WATER, q: 'How can you tell which way water flows in an image?',
    image: studyImage('river-flow', 'Aerial view of a river with patches of white foaming water between wooded banks'),
    a: [
      'Foaming white water is downstream of falls, rapids, large rocks, bridge abutments, dams, locks and weirs.',
      'Sand and silt are deposited in the lee (downstream side) of islands.',
      'A tributary joins the river in a “>” shape that points downstream.',
      'A beaver dam is usually a “(” shape with more water upstream than downstream.',
      'A darker or lighter tributary changes tone after it joins the river.',
    ],
    test: [
      mc('White foaming water shows up where, compared with a dam or rapids?', ['Downstream', 'Upstream', 'On both sides equally', 'Only at the shore'], 0, 'Foam forms downstream of the obstruction.'),
      mc('Sand and silt build up on which side of an island?', ['The lee (downstream) side', 'The upstream side', 'The north side', 'The sunny side'], 0, 'Deposits settle in the sheltered water behind the island.'),
      mc('At a beaver dam, there is more water…', ['Upstream of the dam', 'Downstream of the dam', 'Equal on both sides', 'Only in spring'], 0, 'The dam holds the pond upstream.'),
      mc('A tributary meeting a river makes what shape?', ['>', '(', 'O', '+'], 0, 'A “>” shape that points downstream.'),
    ],
  },
  {
    n: 12, section: WATER, q: 'What are the different types of wetlands?',
    a: [
      'Marsh: water shows between the vegetation; cattails, bulrushes, sedges and water lilies.',
      'Swamp: woody vegetation, with an intact canopy of trees or shrubs; dark and mottled.',
      'Fen: a peatland fed by groundwater or runoff; sedges and brown mosses, and you can often see water flowing through.',
      'Bog: an acidic, nutrient-poor peatland fed almost only by rain and snow; sphagnum, ericaceous shrubs and stunted black spruce.',
      'Vernal pool: a shallow, isolated pool that fills in spring and dries up; breeding habitat for frogs and salamanders.',
    ],
    test: [
      multi('Select the types of wetlands from the lecture.', ['Bog', 'Fen', 'Swamp', 'Marsh', 'Vernal pool', 'Esker'], [0, 1, 2, 3, 4], 'Bogs, fens, swamps, marshes and vernal pools.'),
      mc('Which wetland is dominated by trees and shrubs?', ['Swamp', 'Marsh', 'Fen', 'Bog'], 0, 'Swamps have an intact canopy of trees or shrubs.'),
      mc('Which wetland fills in spring and then dries up?', ['Vernal pool', 'Marsh', 'Bog', 'Fen'], 0, 'Vernal pools are seasonal, with frogs and salamanders breeding in them.'),
      mc('What can a fen turn into as peat builds up and cuts it off from groundwater?', ['A bog', 'A marsh', 'A kettle', 'A swamp'], 0, 'Marsh → fen → bog.'),
    ],
  },
  {
    n: 13, section: WATER, q: 'What are the key features of a bog?',
    a: [
      'On imagery: usually circular, as it is often a wet kettle.',
      'The edge is vegetated, or the whole bog is covered by a floating mat of vegetation.',
      'If you can see water, it is dark. It may have a creek outlet.',
      'Acidic and nutrient-poor: fed almost entirely by rain and snow (ombrotrophic).',
      'Spongy peat with sphagnum moss, ericaceous shrubs, pitcher plants, tamarack and stunted black spruce.',
    ],
    test: [
      multi('Select the key features of a bog.', ['Usually circular', 'Acidic and nutrient-poor', 'Fed by rain and snow', 'Sphagnum moss', 'Fed by nutrient-rich groundwater'], [0, 1, 2, 3], 'Groundwater feeds a fen, not a bog.'),
      mc('A bog often forms in which glacial landform?', ['A kettle', 'A drumlin', 'An esker', 'A moraine'], 0, 'A bog is usually a wet kettle formation.'),
      mc('If water is visible in a bog, it looks…', ['Dark', 'White', 'Turquoise', 'Muddy brown'], 0, 'Bog water is dark.'),
    ],
  },
  {
    section: WATER, extra: true, q: 'How do you tell a beaver pond from a beaver meadow?',
    a: [
      'Pond: a dam blocks the watercourse; bedrock or vegetated shoreline, sometimes with dead standing trees.',
      'Meadow: an old pond whose dam has broken. A dark creek runs through lighter-toned grassland, with a small dark pond above the dam.',
    ],
    test: [
      mc('A dark creek running through lighter-toned grassland is a…', ['Beaver meadow', 'Beaver pond', 'Bog', 'Kettle'], 0, 'A beaver pond whose dam has broken.'),
    ],
  },

  // ---- Landforms & disturbances ----
  {
    n: 14, section: LAND, q: 'How do you identify different types of disturbance in an image?',
    a: [
      'Fire: smoke and a fire front while burning; afterwards an irregular burned area that changes as it regrows in later images.',
      'Blowdown: most or all trees in the stand are down, lying in the same direction.',
      'Rockslide: rock and debris cover everything on a slope; look for breaks in the forest, roads and waterways.',
      'Harvesting is human-made, so look for roads, landings and straighter edges.',
      'Compare images from different dates to see what changed.',
    ],
    test: [
      mc('Trees all lying in the same direction are a sign of…', ['Blowdown', 'Fire', 'A beaver pond', 'A rockslide'], 0, 'Wind levels the stand in one direction.'),
      mc('Breaks in the forest, roads and waterways below a steep slope suggest a…', ['Rockslide', 'Blowdown', 'Fire', 'Bog'], 0, 'Debris covers everything as gravity pulls it down.'),
      mc('Why take images of a burned area over several years?', ['To follow succession and plan regeneration', 'To measure the fire’s temperature', 'To find the UTM zone', 'To calibrate the camera'], 0, 'They show changes in the burned area, which helps regeneration and planning.'),
    ],
  },
  {
    n: 15, section: LAND, q: 'Where do rock outcrops occur, and how do they stand out in images?',
    a: [
      'Along hillsides in poorly wooded or grassy areas, and at the top edges of valleys. Common on the Canadian Shield.',
      'They are light-coloured (white to light grey) with no vegetation, in the middle of denser growth.',
      'On the Shield: patches of darker trees and brush among lighter-toned rock.',
    ],
    test: [
      mc('Rock outcrops stand out in images because they are…', ['Light-coloured with no vegetation', 'Dark and circular', 'Dark red', 'In straight rows'], 0, 'White to light grey patches among darker vegetation.'),
      mc('In Ontario, rock outcrops are most common…', ['On the Canadian Shield', 'On lacustrine plains', 'In bogs', 'On flood plains'], 0, 'Patches of darker trees among lighter rock.'),
    ],
  },
  {
    n: 16, section: LAND, q: 'What is talus, and how does it occur?',
    a: [
      'Rocky terrain (a slope of broken rock) below a rock ledge or escarpment cliff, often part of a valley or gully.',
      'It forms when weathering, such as freezing and thawing, breaks rock off the cliff and gravity drops it at the base.',
      'Large boulders are often present; the slope varies and the soil is shallow. E.g. Barron Canyon in Algonquin Park.',
    ],
    test: [
      mc('Where do you find talus?', ['At the base of a cliff or rock ledge', 'On top of an esker', 'In the middle of a lake', 'On a flood plain'], 0, 'Broken rock falls and collects below the cliff.'),
      mc('Talus is moved into place mainly by…', ['Gravity', 'Wind', 'A glacier', 'A river'], 0, 'Rock breaks off the cliff and falls.'),
      tf('Talus slopes have deep soil.', false, 'Shallow soil, often with large boulders.'),
    ],
  },
  {
    n: 17, section: LAND, q: 'Why is it useful to know landforms, in images and on the ground?',
    a: [
      'You can tell where you are in a photo.',
      'You can choose road locations and find aggregate (sand and gravel).',
      'They tell you what the surface and ground material is likely to be.',
      'Silviculture and Ecological Land Classification: you know which species suit the site. Jack pine does better on lacustrine plains, red pine on eskers and white pine on ground moraines.',
    ],
    test: [
      multi('Select the reasons to know landforms.', ['To tell where you are in a photo', 'To locate roads', 'To find sand and gravel', 'To know which tree species suit the site', 'To set the photo scale'], [0, 1, 2, 3], 'Location, roads, aggregate, ground material and silviculture.'),
      mc('According to the lecture, red pine grows better on…', ['Eskers', 'Lacustrine plains', 'Ground moraines', 'Bogs'], 0, 'Pr on eskers, Pj on lacustrine plains, Pw on ground moraines.'),
      mc('According to the lecture, jack pine grows better on…', ['Lacustrine plains', 'Ground moraines', 'Talus', 'Fens'], 0, 'Pj on lacustrine plains.'),
      mc('According to the lecture, white pine grows better on…', ['Ground moraines', 'Lacustrine plains', 'Eskers', 'Kettles'], 0, 'Pw on ground moraines.'),
    ],
  },
  {
    n: 18, section: LAND, q: 'How are sand dunes formed?',
    a: [
      'By wind (an eolian process): it erodes, transports and deposits loose, unconsolidated sand.',
      'They aren’t only in deserts: also coastlines, the shores of large lakes and some large rivers.',
      'Ontario example: Sandbanks Provincial Park.',
      'Loess is also eolian, but it is wind-blown silt or clay and is uncommon in Ontario.',
    ],
    test: [
      mc('Sand dunes are formed by…', ['Wind', 'Glaciers', 'Rivers', 'Molten rock'], 0, 'Eolian: erosion, transport and deposition by wind.'),
      typed('What word describes landforms made by wind?', ['Eolian', 'Aeolian'], 'Eolian.'),
      multi('Where are dunes found?', ['Coastlines', 'Shores of large lakes', 'Along some large rivers', 'Deserts', 'Inside glaciers'], [0, 1, 2, 3], 'Dune fields are on every continent.'),
      mc('Wind-deposited silt or clay is called…', ['Loess', 'Talus', 'Till', 'Karst'], 0, 'Loess; not common in Ontario.'),
    ],
  },
  {
    n: 19, section: LAND, q: 'Moraine: what is it, how did it form, and why does it matter?',
    a: [
      'A mass of rock and sediment carried and deposited by a glacier, usually as ridges at its edges or end.',
      'Oak Ridges Moraine: 1,900 km² between Caledon and Rice Lake, formed 12,000 years ago by advancing and retreating glaciers.',
      'Forestry: white pine grows well on ground moraine.',
    ],
    test: [
      mc('A moraine is…', ['Rock and sediment deposited by a glacier at its edges or end', 'A wind-blown sand hill', 'A dry lake bed', 'A former river inside the ice'], 0, 'Usually ridges at the glacier’s edges or end.'),
      typed('What is the significant moraine between Caledon and Rice Lake?', ['Oak Ridges Moraine', 'Oak Ridges'], 'The Oak Ridges Moraine.'),
    ],
  },
  {
    n: 19, section: LAND, q: 'Drumlin: what is it, how did it form, and why does it matter?',
    a: [
      'A drop-shaped or cigar-shaped, streamlined hill, usually in a field of many pointing the same way.',
      'Shaped under moving ice: the steep (stoss) end faces where the ice came from and the long lee slope points the way it flowed.',
      'A mix of clay and silt; slopes rarely over 25%. Fields are found over shale and limestone, e.g. around Peterborough.',
      'Forestry: shows the direction of ice flow and the likely soil.',
    ],
    test: [
      mc('A drop-shaped, streamlined hill pointing the same way as its neighbours is a…', ['Drumlin', 'Kame', 'Esker', 'Kettle'], 0, 'Drumlins point along the direction of ice flow.'),
      mc('On a drumlin, the gentle lee slope points…', ['The way the ice flowed', 'Where the ice came from', 'Always north', 'Toward the nearest lake'], 0, 'Steep stoss end up-ice, tapering lee end down-ice.'),
    ],
  },
  {
    n: 19, section: LAND, q: 'Esker: what is it, how did it form, and why does it matter?',
    a: [
      'A long, snaky ridge with a crested cross-section.',
      'Deposited by rivers that flowed above, within or below the ice.',
      'Crudely stratified clean sand and gravel, sometimes with rounded cobbles. The top looks lighter on photos because it has less vegetation.',
      'Forestry: a source of road gravel, a dry, well-drained route for a road, and a good red pine site.',
    ],
    test: [
      mc('A long, snaky ridge of sand and gravel is an…', ['Esker', 'Outwash plain', 'Oxbow', 'Escarpment'], 0, 'Left by a river above, within or below the ice.'),
      multi('How are eskers useful in forestry operations?', ['Source of road gravel', 'Well-drained road location', 'Good red pine site', 'Good black spruce bog site'], [0, 1, 2], 'Clean sand and gravel, dry and well-drained.'),
    ],
  },
  {
    n: 19, section: LAND, q: 'Kame: what is it, how did it form, and why does it matter?',
    a: [
      'A conical hill or mound of glacial deposits that rises well above the land around it.',
      'Rolling, “hummocky” topography with variable slopes.',
      'Mostly clean, crudely stratified sand and gravel, though it can change over short distances.',
      'Forestry: a source of aggregate for roads.',
    ],
    test: [
      mc('Conical hills of sand and gravel left by a glacier are…', ['Kames', 'Kettles', 'Drumlins', 'Dunes'], 0, 'Eskers are snaky ridges; kames are conical hills.'),
      mc('“Hummocky” topography describes…', ['Kames', 'Lacustrine plains', 'Oxbow lakes', 'Cliffs'], 0, 'Rolling, with widely variable slopes.'),
    ],
  },
  {
    n: 19, section: LAND, q: 'Kettle: what is it, how did it form, and why does it matter?',
    a: [
      'A depression left when a block of stagnant ice was buried in sediment and melted, so the ground above collapsed.',
      'Often fills with rain, snowmelt or groundwater to form a kettle lake, usually isolated with no surface outlet. Bogs often form in them.',
      'Forestry: wet ground to keep roads and machinery away from, and a water value to protect with an AOC.',
    ],
    test: [
      mc('A kettle forms when…', ['A buried block of ice melts and the ground collapses', 'A river cuts off a meander', 'Wind removes sand', 'A beaver dam breaks'], 0, 'The sediment falls into the hole left by the ice.'),
      tf('Kettle lakes usually have a large river flowing out of them.', false, 'They are often isolated with no surface outlet.'),
    ],
  },
  {
    n: 19, section: LAND, q: 'Erratic boulder: what is it, how did it form, and why does it matter?',
    a: [
      'A rock picked up by a glacier, carried a long distance and dropped somewhere else.',
      'It is different from the local bedrock, so it looks out of place.',
      'It can be used to trace the path and history of glaciers.',
    ],
    test: [
      mc('An erratic is recognised because it…', ['Doesn’t match the local bedrock', 'Is always limestone', 'Sits at the base of a cliff', 'Is shaped by wind'], 0, 'A glacier carried it from somewhere else.'),
    ],
  },
  {
    n: 19, section: LAND, q: 'Outwash and lacustrine plains: what are they, how did they form, and why do they matter?',
    a: [
      'Outwash: a plain where glacial meltwater carried material away from the glacier and deposited it beyond the moraine.',
      'Lacustrine plain: the dry bed of an old lake, bounded in places by abandoned beaches and beach ridges. Stratified clay, silt and fine sand, often varved.',
      'Forestry: outwash sand and gravel can be used for roads; jack pine does well on lacustrine plains.',
    ],
    test: [
      mc('A lacustrine plain is…', ['The dry bed of an old lake', 'A wind-blown plain', 'A field of drumlins', 'A collapsed ice block'], 0, 'Stratified clay, silt and fine sand.'),
      mc('Outwash is deposited by…', ['Glacial meltwater beyond the moraine', 'Wind along a lakeshore', 'Gravity below a cliff', 'Waves on a beach'], 0, 'Meltwater carried the material away from the glacier.'),
    ],
  },
  {
    n: 19, section: LAND, q: 'Flood plain and oxbow lake: what are they, how did they form, and why do they matter?',
    a: [
      'Flood plain: ground next to a river or stream that floods more or less regularly. Meandering is common.',
      'Oxbow lake: a meander loop cut off from the river, often filled with marsh, brush and forest. Light concentric bands show the stream moving sideways.',
      'Forestry: flooding and wet soils limit roads, landings and season of operation, and the water needs protection.',
    ],
    test: [
      mc('Light concentric bands beside a river show…', ['Lateral stream movement', 'Tree planting rows', 'A glacier’s path', 'Water depth'], 0, 'The stream has moved sideways over time.'),
      mc('A cut-off meander becomes an…', ['Oxbow lake', 'Esker', 'Outwash plain', 'Erratic'], 0, 'An oxbow lake.'),
    ],
  },
  {
    n: 20, section: LAND, q: 'What are the types of bedrock?',
    a: [
      'Igneous (from molten rock): non-stratified. Rolling, random topography with dome-shaped ridges, frequent talus and light grey outcrops.',
      'Metamorphic (changed by heat and pressure): non-stratified and strongly jointed. Ridge and swale, with thin parallel lakes.',
      'Sedimentary (from deposited layers): stratified. Steep, blocky shapes, few lakes, and karst with vanishing streams.',
      'The main drainage pattern of all three is dendritic or rectangular.',
    ],
    check: 'The Week 11 overview slide pairs “sedimentary” with “molten rock”. Molten rock makes igneous rock; sedimentary rock forms from deposited layers.',
    test: [
      multi('Select the three types of bedrock.', ['Igneous', 'Metamorphic', 'Sedimentary', 'Eolian', 'Fluvial'], [0, 1, 2], 'Igneous, metamorphic and sedimentary.'),
      mc('Which bedrock is stratified (layered)?', ['Sedimentary', 'Igneous', 'Metamorphic', 'None of them'], 0, 'Igneous and metamorphic are non-stratified.'),
      mc('Thin parallel lakes and ridge-and-swale topography suggest…', ['Metamorphic bedrock', 'Sedimentary bedrock', 'Igneous bedrock', 'Loess'], 0, 'Metamorphic, strongly jointed.'),
      mc('Karst topography (vanishing streams) is found in…', ['Sedimentary bedrock', 'Igneous bedrock', 'Metamorphic bedrock', 'Kames'], 0, 'Swallow-hole drainage in sedimentary rock.'),
    ],
  },

  // ---- Human-made features ----
  {
    n: 21, section: HUMAN, q: 'What human-made openings are found in forests, and why do we create them?',
    a: [
      'Harvest blocks: to supply wood and regenerate the stand.',
      'Landings: to sort, stack and load logs.',
      'Quarries, gravel and sand pits: aggregate for building roads.',
      'Roads and corridors (hydro lines, pipelines, railways): access, power and transport.',
      'Airfields and fire towers: remote access and fire detection.',
      'Clues that an opening is human-made: straight edges, regular shapes and a road leading to it.',
    ],
    check: NO_LECTURE,
    test: [
      multi('Select the human-made forest openings.', ['Log landing', 'Gravel pit', 'Hydro corridor', 'Fire tower site', 'Beaver meadow', 'Bog'], [0, 1, 2, 3], 'Beaver meadows and bogs are natural.'),
      mc('What is a log landing for?', ['Sorting, stacking and loading logs', 'Landing aircraft', 'Digging gravel', 'Storing water'], 0, 'Logs are brought there to be sorted and loaded on trucks.'),
    ],
  },
  {
    n: 22, section: HUMAN, q: 'What are the different types of water crossings?',
    a: [
      'Bridge: a structure over the water; the road carries on and the water flows underneath.',
      'Culvert: a pipe under the road for a small stream; the stream disappears at the road and comes out the other side.',
      'Ford: the road or trail goes through shallow water, with no structure.',
      'Causeway: a road raised on fill across wide, shallow water or wetland.',
    ],
    check: NO_LECTURE,
    test: [
      multi('Select the types of water crossings.', ['Bridge', 'Culvert', 'Ford', 'Causeway', 'Esker'], [0, 1, 2, 3], 'Bridge, culvert, ford and causeway.'),
      mc('A road raised on fill across a wide, shallow wetland is a…', ['Causeway', 'Culvert', 'Ford', 'Bridge'], 0, 'A causeway.'),
      mc('A crossing where you drive through shallow water is a…', ['Ford', 'Culvert', 'Causeway', 'Bridge'], 0, 'A ford has no structure.'),
      mc('A stream vanishes at a road and carries on at the other side. The crossing is a…', ['Culvert', 'Ford', 'Causeway', 'Bridge'], 0, 'It flows through a pipe under the road.'),
    ],
  },
  {
    n: 23, section: HUMAN, q: 'How do you tell human-made linear features apart in an aerial image?',
    a: [
      'Hydro line: a wide, straight cleared strip that goes over hills and water. Look for towers and their shadows.',
      'Pipeline: a straight, even-width, grassy strip with no towers.',
      'Railway: long and straight with only wide, gentle curves and few intersections; look for rail cars.',
      'Road: sharper curves, intersections, and buildings or openings along it.',
      'Natural lines such as streams wind and vary in width.',
    ],
    check: NO_LECTURE,
    test: [
      mc('Which linear feature has only wide, gentle curves?', ['Railway', 'Logging road', 'Trail', 'Stream'], 0, 'Trains can’t take sharp curves.'),
      mc('A straight cleared strip with evenly spaced towers and shadows is a…', ['Hydro line', 'Pipeline', 'Railway', 'Highway'], 0, 'Pipelines are buried, so there are no towers.'),
      mc('A straight, even, grassy corridor with no towers is most likely a…', ['Pipeline', 'Hydro line', 'Railway', 'Stream'], 0, 'The pipe is buried and the strip is kept clear.'),
    ],
  },
  {
    n: 24, section: HUMAN, q: 'What do different types of roads look like in aerial images?',
    a: [
      'Highway: wide, smooth and paved (grey), with several lanes, painted lines and turning lanes or ramps.',
      'Gravel road: medium width, light and even tone, no painted lines.',
      'Logging road: narrow, light, winding, and often a dead end at a landing or cut area.',
      'Trail: a thin, faint line, often hidden by the canopy.',
      'Compare width, tone, curves, intersections and where it leads.',
    ],
    check: NO_LECTURE,
    test: [
      mc('A narrow, winding, light road that dead-ends at a cut block is a…', ['Logging road', 'Highway', 'Railway', 'Pipeline'], 0, 'It leads to landings and harvest areas.'),
      order('Put the roads in order, widest first.', ['Highway', 'Gravel road', 'Logging road', 'Trail'], 'Highway, gravel road, logging road, trail.'),
    ],
  },
  {
    n: 25, section: HUMAN, q: 'Where are mills usually located?',
    a: [
      'Near water: for processing, and historically to move and store logs.',
      'On main roads and rail lines, to bring wood in and ship products out.',
      'Close to the wood supply, and near a town for workers and power.',
      'In images: large buildings, log piles, chip piles (pulp mill) or neat rows of stacked lumber (sawmill).',
    ],
    check: NO_LECTURE,
    test: [
      multi('Mills are usually located near…', ['Water', 'Highways and railways', 'A town', 'The wood supply', 'The top of an escarpment'], [0, 1, 2, 3], 'Water, transport, workers and wood.'),
      mc('Neat rows of stacked lumber in a yard suggest a…', ['Sawmill', 'Pulp mill', 'Quarry', 'Landing'], 0, 'Pulp mills have chip piles and large connected buildings.'),
    ],
  },
  {
    n: 26, section: HUMAN, q: 'How do you tell a natural forest from a plantation?',
    a: [
      'Plantation: straight rows, even spacing, usually one species, and crowns of the same size, height and tone. Edges are often straight.',
      'Natural forest: irregular spacing and edges, mixed species, and crowns of different sizes, heights and tones.',
      'Rows are easiest to see when young, or after thinning. In an old plantation, look for uniform texture.',
    ],
    check: NO_LECTURE,
    test: [
      multi('Select the signs of a plantation.', ['Straight rows', 'Even spacing', 'One species', 'Uniform height and tone', 'Crowns of many sizes'], [0, 1, 2, 3], 'Crowns of many sizes suggest a natural stand.'),
    ],
  },
  {
    n: 27, section: HUMAN, q: 'How do you tell harvest and silvicultural systems apart in aerial images?',
    a: [
      'Clearcut: a large open area with roads and landings. “With standards” means scattered trees or patches are left.',
      'Strip cut: parallel cut strips between uncut strips.',
      'Seed tree: an opening with single, scattered trees left to seed it.',
      'Uniform shelterwood: evenly thinned, with regularly spaced crowns and ground visible between them.',
      'Selection: the canopy looks nearly continuous, with small gaps and crowns of many sizes.',
    ],
    check: NO_LECTURE,
    test: [
      mc('A nearly continuous canopy with small scattered gaps suggests…', ['Selection', 'Clearcut', 'Strip cut', 'Seed tree'], 0, 'Selection keeps mature cover at all times.'),
      mc('An evenly thinned stand with regularly spaced crowns is a…', ['Uniform shelterwood', 'Clearcut', 'Strip cut', 'Selection'], 0, 'The overstorey comes off in several cuts.'),
      mc('Parallel bands of cut and uncut forest are a…', ['Strip cut', 'Seed tree cut', 'Selection cut', 'Shelterwood'], 0, 'A strip cut.'),
      order('Put the systems in order by how much canopy is left after the first cut, least first.', ['Clearcut with no trees left', 'Seed tree', 'Uniform shelterwood', 'Selection'], 'Clearcut, seed tree, shelterwood, selection.'),
    ],
  },
  borrow(ECOLOGY, 'Describe the clearcut system (CC).', 27, HUMAN),
  borrow(ECOLOGY, 'Describe the shelterwood system (SH).', 27, HUMAN),
  borrow(ECOLOGY, 'Describe the selection system (SEL).', 27, HUMAN),

  // ---- Drones, LiDAR & GIS ----
  {
    n: 10, section: DRONES, q: 'What is a geo-referenced digital image, and how can it be used?',
    a: [
      'An image whose pixels are tied to real-world coordinates (e.g. UTM), so software knows where it is on the earth.',
      'Use it as a base layer under other GIS layers, to measure distance and area, and to digitize features such as stands and roads.',
      'On a phone or tablet (Avenza or ArcGIS Field Maps), a georeferenced map shows your position on the image.',
      'Images from different dates line up, so you can see change.',
    ],
    test: [
      mc('A geo-referenced image…', ['Has pixels tied to real-world coordinates', 'Is always in colour', 'Is always from a satellite', 'Is a drawing of a photo'], 0, 'Every pixel has a location.'),
      multi('What can you do with a geo-referenced image?', ['Overlay other GIS layers', 'Measure distance and area', 'See your position in Avenza', 'Digitize stands and roads', 'Measure tree age directly'], [0, 1, 2, 3], 'It works with other spatial data because its position is known.'),
    ],
  },
  {
    n: 28, section: DRONES, q: 'How are drones used in forestry?',
    a: [
      'High-resolution imagery of small areas, on demand: stand mapping, species ID and tree counts.',
      'Checking work and damage: regeneration surveys, harvest blocks, blowdown, insects, disease and fire.',
      'Point clouds and canopy heights, from photos or from a LiDAR sensor.',
      'OWA combines aerial LiDAR, drone imagery and terrestrial LiDAR, aiming at inventories of individual trees.',
    ],
    check: NO_DEMO,
    test: [
      multi('Select the forestry uses of drones.', ['Regeneration surveys', 'Blowdown and insect damage checks', 'High-resolution stand imagery', 'Point clouds and canopy heights', 'Mapping all of Ontario in one day'], [0, 1, 2, 3], 'Drones suit small areas; planes and satellites cover large ones.'),
      multi('Which three data sources does OWA combine in its drone and Crown land research?', ['Aerial LiDAR', 'Drone imagery', 'Terrestrial LiDAR', 'Sonar'], [0, 1, 2], 'Together they show the canopy, stems and ground in detail.'),
    ],
  },
  {
    n: 29, section: DRONES, q: 'What GIS products or maps use imagery as the base layer, and why is this often preferred?',
    a: [
      'FRI stand maps, harvest block and road layout maps, AOC and values maps, fire and disturbance maps, and field maps for Avenza or Field Maps.',
      'Imagery shows what is really on the ground (stands, water, openings, trails), not just the features someone chose to draw.',
      'It is easier to find yourself, and to see when a map layer is wrong or out of date.',
      'Ortho-imagery is also the base for delineating and creating new spatial and attribute data.',
    ],
    test: [
      multi('Why is imagery often preferred as a base layer?', ['It shows what is really on the ground', 'It is easier to orient yourself', 'You can spot outdated map layers', 'You can digitize from it', 'It never goes out of date'], [0, 1, 2, 3], 'Imagery is only as current as its date.'),
      mc('An image used as a GIS base layer should first be…', ['Orthorectified', 'Printed', 'Converted to black and white', 'Enlarged'], 0, 'So its scale is constant and it lines up with other layers.'),
    ],
  },
  {
    n: 30, section: DRONES, q: 'What types of propulsion define the two main types of drones / UAVs?',
    a: [
      'Multi-rotor: several upward-facing rotors provide all the lift. Takes off vertically, hovers and manoeuvres well, but has short flights and covers small areas.',
      'Fixed-wing: a propeller pushes or pulls it forward and the wings provide the lift, like a plane. Longer flights and bigger areas, but it can’t hover and needs room to launch and land.',
    ],
    check: NO_DEMO,
    test: [
      multi('What are the two main types of drones?', ['Multi-rotor', 'Fixed-wing', 'Hot-air balloon', 'Jet'], [0, 1], 'Rotors for lift, or wings with forward thrust.'),
      mc('Which drone can hover and take off vertically?', ['Multi-rotor', 'Fixed-wing', 'Both', 'Neither'], 0, 'Its rotors provide all the lift.'),
      mc('Which drone is better for covering a large area in one flight?', ['Fixed-wing', 'Multi-rotor', 'They are the same', 'Neither can map'], 0, 'The wings provide lift, so it flies longer on a battery.'),
    ],
  },
  {
    n: 31, section: DRONES, q: 'Are drones / UAVs useful and a good investment for industry and government today?',
    a: [
      'Example answer: yes, for small areas. They are quick to launch, cost far less than a plane or helicopter, and give very high resolution when you want it.',
      'They also keep people out of danger, e.g. checking blowdown or fire edges.',
      'Limits: short battery life, weather, flight rules and trained pilots, and a lot of data to process. Planes and satellites still win for large areas.',
    ],
    opinion: true,
  },
  {
    n: 32, section: DRONES, q: 'What is drone photogrammetry, what does it produce, and how does it compare with other remote sensing?',
    a: [
      'The drone takes many overlapping photos, and software matches points between them to work out 3D positions.',
      'Produces: an orthomosaic, a 3D point cloud, and surface and canopy height models.',
      'Compared with LiDAR: cheaper and in colour, but passive, so it only maps what the camera sees and gets little ground under dense canopy.',
      'Compared with satellites and planes: much finer detail (centimetres, against 10 m for Sentinel-2), but much smaller areas.',
    ],
    check: NO_DEMO,
    test: [
      multi('What does drone photogrammetry produce?', ['Orthomosaic', '3D point cloud', 'Surface / canopy height model', 'Soil samples'], [0, 1, 2], 'All built from overlapping photos.'),
      mc('What does LiDAR do better than drone photogrammetry?', ['Reach the ground through the canopy', 'Record true colour', 'Cost less', 'Use sunlight'], 0, 'Laser pulses get through gaps and return from the ground.'),
      tf('Drone photogrammetry needs overlapping photos.', true, 'The same point must be seen from different positions to calculate its 3D location.'),
    ],
  },
  ...midterm(5, 32, DRONES),
  {
    n: 33, section: DRONES, q: 'Are remote sensing outputs from drones useful to a forest landowner?',
    a: [
      'Example answer: yes. A woodlot is small enough for a drone to cover, and an up-to-date image shows stands, trails, wetlands and damage.',
      'Canopy heights and tree counts help with a management plan and before-and-after harvest records.',
      'Limits: cost of hiring a pilot, and the landowner needs someone to interpret it. It doesn’t replace walking the woodlot.',
    ],
    opinion: true,
  },
  ...midterm(40, 34, DRONES),
  {
    n: 34, section: DRONES, q: 'What is terrestrial LiDAR used for in forestry?',
    a: [
      'Detailed 3D scans of individual trees: DBH, height, stem form, crown size and volume.',
      'Plot measurement, and training or checking aerial LiDAR.',
      'It sees stems and understorey well but may miss treetops; aerial LiDAR is the opposite, so they work best together.',
      'It only covers small areas at a time.',
    ],
    test: [
      mc('What does terrestrial LiDAR see better than aerial LiDAR?', ['Stems and understorey', 'Treetops', 'Whole landscapes', 'Cloud cover'], 0, 'It scans from below the canopy.'),
      multi('What can be measured from a terrestrial LiDAR scan?', ['DBH', 'Stem form', 'Crown size', 'Tree volume', 'Soil pH'], [0, 1, 2, 3], 'It is a detailed 3D model of each tree.'),
    ],
  },
  {
    n: 48, section: DRONES, q: 'What is a hillshade, and what does it represent?',
    image: studyImage('hillshade', 'Grey shaded relief image of ridges, gullies and straight lines'),
    a: [
      'A shaded, 3D-looking picture of the terrain, made from an elevation model (DTM) with an imaginary sun at a set direction and height.',
      'Slopes facing the light are bright and slopes facing away are dark.',
      'It represents the shape of the ground (relief), not tone or colour from a photo.',
      'From LiDAR the trees are removed, so you can see landforms, streams, roads and trails under the canopy.',
    ],
    test: [
      mc('A hillshade is made from…', ['An elevation model and an imaginary light source', 'A colour photo', 'Thermal imagery', 'Tree heights only'], 0, 'It shows relief as light and shadow.'),
      mc('On a hillshade, bright areas are…', ['Slopes facing the light source', 'Snow', 'Sand', 'Water'], 0, 'Dark areas face away from the light.'),
      tf('A LiDAR hillshade can show old roads and landforms hidden under trees.', true, 'It uses the ground returns only.'),
    ],
  },

  // ---- Midterm material ----
  ...midterm(1, 35),
  ...midterm(2, 36),
  ...midterm(35, 37),
  ...midterm(36, 37),
  ...midterm(10, 38),
  ...midterm(16, 39),
  ...[17, 18, 19, 20, 21, 22].flatMap((m) => midterm(m, 40)),
  ...midterm(24, 41),
  ...midterm(25, 42),
  ...midterm(26, 43),
  ...midterm(27, 44),
  ...midterm(30, 44),
  ...midterm(32, 45),
  {
    n: 45, section: MIDTERM, q: 'Give examples of Areas of Concern.',
    a: [
      'Around raptor nests.',
      'Along lakes, rivers and streams.',
      'Around mineral licks and other wildlife habitat, including species at risk.',
      'Around trappers’ cabins, trails and cultural sites.',
    ],
    test: [
      multi('Which of these would need an AOC?', ['Raptor nest', 'Lake shoreline', 'Mineral lick', 'Trapper’s cabin', 'A finished log landing'], [0, 1, 2, 3], 'Each is a feature, land use or value that operations could affect.'),
    ],
  },
  ...midterm(34, 45),
  ...midterm(37, 46),
  borrow(ECOLOGY, 'Describe Ontario’s Boreal forest region and its dominant species.', 46, MIDTERM),
  borrow(ECOLOGY, 'Describe Ontario’s Great Lakes–St. Lawrence forest region and its dominant species.', 46, MIDTERM),
  borrow(ECOLOGY, 'Describe Ontario’s Deciduous (Carolinian) forest region.', 46, MIDTERM),
  ...midterm(4, 47),

  ...photoCards(PHOTOS),
];

// ---- Sorting drills ----

const SORTS: SortDrill[] = [
  {
    id: 'landform-origin', title: 'Wind, ice or water?', prompt: 'Which group does the Week 11 lecture put each landform in?',
    bins: ['Eolian', 'Glacial', 'Fluvial'],
    items: [
      { label: 'Sand dunes', bin: 'Eolian' }, { label: 'Loess', bin: 'Eolian' },
      { label: 'Moraine', bin: 'Glacial' }, { label: 'Drumlin', bin: 'Glacial' }, { label: 'Esker', bin: 'Glacial' },
      { label: 'Kame', bin: 'Glacial' }, { label: 'Kettle', bin: 'Glacial' }, { label: 'Erratic boulder', bin: 'Glacial' },
      { label: 'Flood plain', bin: 'Fluvial' }, { label: 'Lacustrine plain', bin: 'Fluvial' },
      { label: 'Oxbow lake', bin: 'Fluvial' }, { label: 'Outwash', bin: 'Fluvial' },
    ],
  },
  {
    id: 'wetlands', title: 'Which wetland?', prompt: 'Sort each clue by wetland type.',
    bins: ['Bog', 'Fen', 'Marsh', 'Swamp'],
    items: [
      { label: 'Usually circular', bin: 'Bog' }, { label: 'Fed only by rain and snow', bin: 'Bog' }, { label: 'Sphagnum and stunted black spruce', bin: 'Bog' },
      { label: 'Peatland fed by groundwater', bin: 'Fen' }, { label: 'Peatland with water visibly flowing through', bin: 'Fen' },
      { label: 'Cattails and bulrushes', bin: 'Marsh' }, { label: 'Ring-like vegetation with open water between', bin: 'Marsh' },
      { label: 'Intact canopy of trees or shrubs', bin: 'Swamp' }, { label: 'Dominated by woody vegetation', bin: 'Swamp' },
    ],
  },
  {
    id: 'bedrock', title: 'Which bedrock?', prompt: 'Sort each clue by bedrock type.',
    bins: ['Igneous', 'Metamorphic', 'Sedimentary'],
    items: [
      { label: 'Dome-shaped ridges', bin: 'Igneous' }, { label: 'Frequent talus slopes', bin: 'Igneous' }, { label: 'Pattern like the palm of your hand', bin: 'Igneous' },
      { label: 'Thin parallel lakes', bin: 'Metamorphic' }, { label: 'Ridge and swale', bin: 'Metamorphic' }, { label: 'Strongly jointed', bin: 'Metamorphic' },
      { label: 'Stratified layers', bin: 'Sedimentary' }, { label: 'Karst and vanishing streams', bin: 'Sedimentary' }, { label: 'Blocky cross-sections', bin: 'Sedimentary' },
    ],
  },
  {
    id: 'natural-human', title: 'Natural or human-made?', prompt: 'Sort each feature.',
    bins: ['Natural', 'Human-made'],
    items: [
      { label: 'Beaver meadow', bin: 'Natural' }, { label: 'Talus', bin: 'Natural' }, { label: 'Blowdown', bin: 'Natural' }, { label: 'Kettle lake', bin: 'Natural' }, { label: 'Esker', bin: 'Natural' },
      { label: 'Log landing', bin: 'Human-made' }, { label: 'Causeway', bin: 'Human-made' }, { label: 'Pipeline', bin: 'Human-made' }, { label: 'Strip cut', bin: 'Human-made' }, { label: 'Quarry', bin: 'Human-made' },
    ],
  },
  {
    id: 'drones', title: 'Multi-rotor or fixed-wing?', prompt: 'Which type of drone does each describe?',
    bins: ['Multi-rotor', 'Fixed-wing'],
    items: [
      { label: 'Hovers', bin: 'Multi-rotor' }, { label: 'Takes off straight up', bin: 'Multi-rotor' }, { label: 'Rotors provide all the lift', bin: 'Multi-rotor' },
      { label: 'Wings provide the lift', bin: 'Fixed-wing' }, { label: 'Longer flights, larger areas', bin: 'Fixed-wing' }, { label: 'Needs room to launch and land', bin: 'Fixed-wing' },
    ],
  },
  ...REMOTE_SENSING.sorts.filter((s) => ['sensors', 'gis', 'scale'].includes(s.id)),
];

const RANKS: RankDrill[] = [
  {
    id: 'wetland-succession', title: 'Wetland succession', prompt: 'Wettest (earliest) stage at the top.',
    order: ['Shallow open water', 'Emergent marsh', 'Shrub-scrub wetland', 'Forested swamp'],
    explain: 'Sediment builds up and the water gets shallower, so cattails, then shrubs, then trees take over.',
  },
];

export const REMOTE_SENSING_FINAL: StudyGuide = {
  id: 'remote-sensing-final', sections: [PLOTS, WATER, LAND, HUMAN, DRONES, MIDTERM, PHOTOS], allLabel: 'All topics',
  cards: CARDS, sorts: SORTS, ranks: RANKS,
};
