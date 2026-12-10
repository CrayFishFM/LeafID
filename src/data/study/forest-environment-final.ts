/**
 * Forest Environment final exam review. `n` follows the topics in the Final Exam Review slides, in
 * order (the slides aren't numbered). The exam covers week 9 on, including the field test, and draws
 * from the full prism deck, so those midterm cards are reused here.
 */

import { FOREST_ENVIRONMENT } from './forest-environment';
import { studyImage as imageFor } from './photos';
import { mc, multi, order, tf, typed, type RankDrill, type SortDrill, type StudyCard, type StudyGuide } from './types';

const PRISMS = 'Prisms';
const COMPASS = 'Azimuths, bearings & declination';
const UTM = 'UTM & OBM';
const FRI = 'FRI, offsets & sun watch';
const TERRAIN = 'Terrain & gradient';
const MAPS = 'Maps, boundaries & NTS';
const FIELD = 'Field test: DBH & heights';
const EXTRA = 'PSPs & ArcGIS Pro';

const studyImage = (file: string, alt: string) => imageFor('forest-environment', file, alt);

/** Reuse a midterm card, filed under this review's numbering. */
function borrow(q: string, n: number, section: string): StudyCard {
  const card = FOREST_ENVIRONMENT.cards.find((c) => c.q === q);
  if (!card) throw new Error(`No "${q}" card in ${FOREST_ENVIRONMENT.id}`);
  return { ...card, n, section, extra: undefined };
}

const CARDS: StudyCard[] = [
  // ---- Prisms ----
  ...[
    'What are prisms, and what do they do?', 'What is basal area?', 'How do you do a basal area plot, and why is it called variable radius?',
    'How do you tell IN, OUT and BORDERLINE trees?', 'What is the BAF?', 'How do you hold a prism properly?', 'What are the common errors with prisms?',
  ].map((q) => borrow(q, 1, PRISMS)),

  // ---- Azimuths, bearings & declination ----
  borrow('What is an azimuth? What is a bearing?', 2, COMPASS),
  borrow('How do you convert between bearings and azimuths?', 2, COMPASS),
  {
    n: 2, section: COMPASS, q: 'How do you convert an azimuth to a bearing? (290°)',
    a: [
      '1. Find the quadrant: 290° is between 270° and 360°, so NW.',
      '2. Use that quadrant’s rule: NW bearing = 360° − azimuth.',
      '3. 360° − 290° = 70°.',
      '4. Write it from north or south toward east or west: N70°W.',
    ],
    test: [
      mc('Which quadrant is an azimuth of 290° in?', ['NW', 'SW', 'NE', 'SE'], 0, '270° to 360° is NW.'),
      mc('What is the bearing of an azimuth of 130°?', ['S50°E', 'N50°E', 'S40°E', 'S50°W'], 0, 'SE: 180° − 130° = 50°.'),
      mc('What is the bearing of an azimuth of 215°?', ['S35°W', 'N35°W', 'S55°W', 'S35°E'], 0, 'SW: 215° − 180° = 35°.'),
    ],
  },
  {
    n: 3, section: COMPASS, q: 'How do you convert an azimuth with minutes and seconds? (250°19′30″)',
    a: [
      '250° is in the SW quadrant, so bearing = azimuth − 180°.',
      '250°19′30″ − 180°00′00″ = 70°19′30″.',
      'The bearing is S70°19′30″W.',
      'To take away from 180° or 360°, borrow first: 360° = 359°59′60″.',
      'E.g. 300°20′15″: 359°59′60″ − 300°20′15″ = N59°39′45″W.',
    ],
    test: [
      mc('What is the bearing of 300°20′15″?', ['N59°39′45″W', 'N60°39′45″W', 'N59°20′15″W', 'S59°39′45″W'], 0, '359°59′60″ − 300°20′15″ = 59°39′45″.'),
      mc('What is the bearing of 110°30′?', ['S69°30′E', 'S70°30′E', 'N69°30′E', 'S69°30′W'], 0, 'SE: 179°60′ − 110°30′ = 69°30′.'),
      mc('360° is the same as…', ['359°59′60″', '359°60′60″', '359°99′100″', '360°59′60″'], 0, 'Borrow 1° as 59′60″.'),
    ],
  },
  borrow('What are the units in compassing?', 3, COMPASS),
  borrow('What are the three norths?', 4, COMPASS),
  borrow('What is magnetic declination?', 4, COMPASS),
  {
    n: 4, section: COMPASS, q: 'How do you read this declination diagram (Pembroke 31F/14, 1996)?',
    image: studyImage('declination', 'Three lines fanning from one point: a star at the top right, a short line marked 1°37′ from it, and an arrow marked 11°36′ further left'),
    a: [
      'Star = True North. Small square = Grid North. Arrow = Magnetic North.',
      'Grid North is 1°37′ west of True North.',
      'Magnetic North is 11°36′ west of Grid North.',
      'So Magnetic North is 1°37′ + 11°36′ = 13°13′ west of True North. That is the declination (about 13°W).',
      'It changes a little each year, so check the current value.',
    ],
    check: 'The slide only shows the diagram; adding the two angles is worked out from it.',
    test: [
      mc('On this diagram, what is the angle between True North and Magnetic North?', ['13°13′ W', '11°36′ W', '9°59′ W', '1°37′ W'], 0, '1°37′ + 11°36′ = 13°13′.'),
      mc('What does the star stand for?', ['True North', 'Grid North', 'Magnetic North', 'The map sheet centre'], 0, 'Star = True North.'),
    ],
  },
  borrow('What is a back azimuth, and how do you work around a closed traverse?', 2, COMPASS),
  borrow('What is proper compassing technique?', 2, COMPASS),

  // ---- UTM & OBM ----
  borrow('What is UTM, and how do you read it?', 5, UTM),
  {
    n: 5, section: UTM, q: 'What kind of projection is UTM, and how big are its zones and rows?',
    a: [
      'A CYLINDRICAL projection that touches the globe along a MERIDIAN (not the equator, as an ordinary Mercator does).',
      '60 zones, 6° of longitude wide, numbered eastward from 180° (the International Date Line).',
      'Each zone runs from 80°S to 84°N and has a central meridian down its middle.',
      'Rows are lettered C to X with no I or O. They are 8° high, except X, which is 12°.',
      'Pembroke is in 18T.',
    ],
    test: [
      mc('UTM is based on what type of projection?', ['Cylindrical', 'Conical', 'Flat (azimuthal)', 'None'], 0, 'A cylinder turned so it touches along a meridian.'),
      mc('The UTM cylinder conforms to…', ['Meridians', 'The equator', 'The North Pole', 'The Tropic of Cancer'], 0, 'Meridians, as opposed to the equator.'),
      mc('Where does UTM zone 1 start?', ['180° longitude', '0° longitude', 'The equator', 'Newfoundland'], 0, 'At the International Date Line, increasing eastward.'),
      mc('UTM zones cover latitudes from…', ['80°S to 84°N', '90°S to 90°N', '60°S to 60°N', '84°S to 80°N'], 0, '80°S to 84°N.'),
      multi('Which letters are NOT used for UTM rows?', ['I', 'O', 'T', 'N', 'X'], [0, 1], 'They look like 1 and 0.'),
    ],
  },
  {
    n: 5, section: UTM, q: 'What do the easting and northing numbers mean?',
    a: [
      'Easting: metres measured from the zone’s central meridian, which is given the value 500,000 mE. Less than 500,000 = west of it; more = east of it.',
      'Northing: metres north of the equator. In the southern hemisphere, 10,000,000 m is added so it is never negative.',
      'Easting has 6 digits and northing has 7. The last digit of each is 1 m.',
      'Read easting first: “In from the West, then up the Stairs.”',
    ],
    test: [
      typed('What easting (m) is every zone’s central meridian given?', ['500000'], '500,000 mE, so eastings are never negative.'),
      mc('An easting of 430,000 is…', ['70 km WEST of the central meridian', '70 km EAST of the central meridian', '430 km east of the central meridian', '430 km north of the equator'], 0, '500,000 − 430,000 = 70,000 m west.'),
      mc('In the northern hemisphere, northing is measured from…', ['The equator', 'The North Pole', 'The central meridian', 'The map’s bottom edge'], 0, 'Metres north of the equator.'),
      mc('The last digit of a full UTM easting is worth…', ['1 m', '10 m', '100 m', '1 km'], 0, 'A full coordinate reads to the metre.'),
    ],
  },
  borrow('What are Ontario Base Maps (OBM)?', 6, UTM),
  {
    n: 6, section: UTM, q: 'How do you read an OBM label? (20 16 5200 55500)',
    a: [
      'The order is Scale, Zone, Easting, Northing.',
      '20 → 1:20,000 (10 would be 1:10,000).',
      '16 → UTM zone 16.',
      '5200 → easting 520,000 m. 55500 → northing 5,550,000 m. The last two zeroes are left off to save space.',
    ],
    test: [
      typed('On OBM 20 16 5200 55500, what is the easting in metres?', ['520000'], '5200 with two zeroes added back.'),
      typed('On OBM 20 16 5200 55500, what is the northing in metres?', ['5550000'], '55500 with two zeroes added back.'),
      mc('On OBM 10 18 3200 50800, what is the scale?', ['1:10,000', '1:20,000', '1:18,000', '1:50,000'], 0, 'The first two digits are the scale.'),
      order('Put the parts of an OBM label in order.', ['Scale', 'Zone', 'Easting', 'Northing'], 'Scale, zone, easting, northing.'),
    ],
  },
  {
    n: 6, section: UTM, q: 'Who made the OBMs, when, and how are they used now?',
    a: [
      'The Ontario Ministry of Natural Resources, between 1977 and 2000.',
      'The digital version was pulled from the 33 layers of the MNR’s NAD83 NRVIS data.',
      'After downloading, you may have to set the coordinate system yourself in GIS (e.g. NAD83 UTM Zone 18).',
      'Handy for seeing how water, vegetation and roads have changed over time.',
      'The current data is Foundation Geospatial Data on Ontario GeoHub.',
    ],
    test: [
      mc('Who made the Ontario Base Maps?', ['Ontario Ministry of Natural Resources', 'Natural Resources Canada', 'Renfrew County', 'Ontario Land Surveyors'], 0, 'The MNR, 1977–2000.'),
      mc('Which datum do the digital OBMs use?', ['NAD83', 'NAD27', 'WGS72', 'ED50'], 0, 'NAD83.'),
    ],
  },

  // ---- FRI, offsets & sun watch ----
  borrow('What is an FRI, and how is stand composition written?', 7, FRI),
  {
    n: 7, section: FRI, q: 'How do you read this FRI paper map label?',
    image: studyImage('fri-label', 'Handwritten stand label: 152, then Mh4 He2 Ms2 Be1 Bw1 with Mh underlined, then 100-60′-0.7, then 2, then 176'),
    a: [
      '152: stand number.',
      'Mh4 He2 Ms2 Be1 Bw1: species composition (40% sugar maple, 20% hemlock, 20% silver maple, 10% beech, 10% white birch). The working group, Mh, is underlined.',
      '100-60′-0.7: age 100 years, height 60 feet, stocking 0.7.',
      '2: site class.',
      '176: area. Height is in feet, so the area is in ACRES.',
    ],
    test: [
      mc('What is the working group of this stand?', ['Sugar maple (Mh)', 'Hemlock (He)', 'White birch (Bw)', 'Beech (Be)'], 0, 'The working group is underlined.'),
      typed('What is the stocking of this stand?', ['0.7'], 'Age – height – stocking: 100-60′-0.7.'),
      mc('What does 176 mean on this label?', ['176 acres', '176 hectares', '176 years old', 'Stand number 176'], 0, 'Height is in feet, so the area is in acres.'),
      typed('What percent of this stand is hemlock?', ['20'], 'He2 = 20%.'),
      mc('What does the 2 under the age, height and stocking mean?', ['Site class 2', '2 hectares', '2 species', 'Stocking of 2'], 0, 'Site class.'),
    ],
  },
  {
    n: 7, section: FRI, q: 'In stand composition, what do OC and OH mean?',
    a: ['OC: other conifers. OH: other hardwoods.', 'Used when several minor species are bunched together.', 'The numbers still have to add to 10 (100%).'],
    test: [
      mc('OH in a stand composition means…', ['Other hardwoods', 'Old hemlock', 'Overstorey height', 'Open hardwood'], 0, 'OH = other hardwoods; OC = other conifers.'),
      mc('Which stand composition is written correctly?', ['Pw5 Pr3 Or2', 'Pw5 Pr3 Or3', 'Pw4 Pr3 Or2', 'Pw50 Pr40'], 0, 'It must add to 10 (100%).'),
    ],
  },
  {
    n: 8, section: FRI, q: 'What is site class based on?',
    a: ['A tree’s HEIGHT at a given AGE, compared with charts made for each SPECIES.', 'A better site grows taller trees at the same age, and gets a lower number.'],
    check: 'The slides give height, age and species; that a lower number is a better site is general knowledge.',
    test: [
      mc('Site class is found by comparing…', ['Height at a given age, by species', 'DBH and stocking', 'Basal area and volume', 'Soil depth and slope'], 0, 'Using charts for each species.'),
      tf('One site class chart works for every species.', false, 'Each species has its own chart.'),
    ],
  },
  {
    section: FRI, extra: true, q: 'What does a modern FRI include that a paper one doesn’t?',
    a: [
      'Forest unit, owner, year of origin and site index.',
      'Basal area and volume (total, merchantable, and by species such as white pine).',
      'Newest: overstorey AND understorey, fuel loading, well-mapped water, smaller stands.',
      'Area is in hectares; height is the average of the codominant trees.',
    ],
    test: [
      multi('Which were added in newer FRIs?', ['Fuel loading', 'Accurate volumes', 'Understorey information', 'Stand number', 'Species composition'], [0, 1, 2], 'Paper maps already had the stand number and composition.'),
      mc('On a modern FRI, area is in…', ['Hectares', 'Acres', 'Square miles', 'Chains'], 0, 'Hectares.'),
    ],
  },
  {
    ...borrow('What is a compass offset?', 9, FRI),
    image: studyImage('offset', 'Sketch of a line of travel stepping around an obstacle: 1 chain out, 1.5 chains along, 1 chain back'),
  },
  {
    n: 9, section: FRI, q: 'What are the steps of a compass offset when you are alone?',
    a: [
      '1. Turn 90° left or right and go a set distance. Hang flagging tape up high where you turn.',
      '2. Go back to your original azimuth and travel far enough to pass the obstacle.',
      '3. Turn 90° the other way and go the SAME distance as in step 1.',
      '4. Set your original azimuth and carry on. Take a back reading to the flagging to check you are on line.',
      'Only the distance in step 2 counts toward your line.',
    ],
    check: 'The last point isn’t written on the slide; it follows from the drawing.',
    test: [
      order('Put the offset steps in order.', ['Turn 90° and go a set distance', 'Travel on the original azimuth past the obstacle', 'Turn 90° back and go the same distance', 'Carry on along the original azimuth'], 'Out, along, back, carry on.'),
      mc('Your azimuth is 40° and you offset to the RIGHT. What azimuth do you walk first?', ['130°', '310°', '220°', '50°'], 0, '40° + 90° = 130°.'),
      mc('You offset 1 ch right, go 1.5 ch forward, then 1 ch left. How far have you moved along your line?', ['1.5 ch', '3.5 ch', '2.5 ch', '1 ch'], 0, 'Only the forward part counts.'),
      mc('Why hang flagging tape before you offset?', ['To check with a back reading that you are back on line', 'To mark a property boundary', 'To mark the obstacle for removal', 'To measure the slope'], 0, 'A back reading should line up with it.'),
    ],
  },
  {
    n: 10, section: FRI, q: 'How do you find south with a watch and the sun?',
    a: [
      '1. Hold the watch flat and point the HOUR hand at the sun.',
      '2. Halfway between the hour hand and 12 is SOUTH.',
      '3. In daylight saving time, use 1 instead of 12.',
      'It only gives a rough direction, and only works this way in the northern hemisphere.',
    ],
    check: '“Sun Watch” is on the review, but none of the slides explain it. This is the standard method; check it against what you did in class.',
    test: [
      mc('With a watch, point the hour hand at…', ['The sun', 'North', 'Your destination', 'The 12'], 0, 'The hour hand goes toward the sun.'),
      mc('In standard time, south is…', ['Halfway between the hour hand and 12', 'Where the minute hand points', 'Opposite the 12', 'Where the hour hand points'], 0, 'Halfway between the hour hand and 12 (use 1 in daylight time).'),
    ],
  },

  // ---- Terrain & gradient ----
  {
    n: 11, section: TERRAIN, q: 'What are the 5 primary terrain features?',
    a: [
      'Hilltop: ground slopes DOWN in all directions.',
      'Ridge: slopes down in three directions and up in one.',
      'Saddle: higher ground in two directions and lower ground in two. A dip between two tops.',
      'Valley: higher ground on both sides; often has a stream.',
      'Depression: higher ground in ALL directions.',
      'Also on the review: plateau (high and flat on top).',
    ],
    test: [
      multi('Select the 5 primary terrain features.', ['Hilltop', 'Ridge', 'Saddle', 'Valley', 'Depression', 'Cliff', 'Esker'], [0, 1, 2, 3, 4], 'Depression, hilltop, ridge, saddle, valley.'),
      mc('The ground is higher in two directions and lower in two. You are in a…', ['Saddle', 'Valley', 'Ridge', 'Depression'], 0, 'Between two tops.'),
      mc('The ground slopes down in three directions and up in one. You are on a…', ['Ridge', 'Hilltop', 'Saddle', 'Valley'], 0, 'A ridge runs up to higher ground.'),
      mc('There is higher ground in every direction. You are in a…', ['Depression', 'Saddle', 'Valley', 'Plateau'], 0, 'Depression.'),
    ],
  },
  {
    n: 11, section: TERRAIN, q: 'Contour map 1: Which terrain feature is this?', image: studyImage('hilltop', 'Three closed contour loops, one inside the other'),
    a: ['Hilltop.', 'Closed loops; the top is inside the last closed contour.'],
    test: [mc('Which terrain feature do these contours show?', ['Hilltop', 'Depression', 'Saddle', 'Valley'], 0, 'Closed loops with no tick marks.')],
  },
  {
    n: 11, section: TERRAIN, q: 'Contour map 2: Which terrain feature is this?', image: studyImage('depression', 'Two closed contour loops with short tick marks pointing inward'),
    a: ['Depression.', 'Closed loops with tick marks pointing to the low ground inside.'],
    test: [mc('Which terrain feature do these contours show?', ['Depression', 'Hilltop', 'Saddle', 'Ridge'], 0, 'The tick marks point downhill, into the hole.')],
  },
  {
    n: 11, section: TERRAIN, q: 'Contour map 3: Which terrain feature is this?', image: studyImage('saddle', 'Two sets of closed loops joined by hourglass-shaped contours'),
    a: ['Saddle.', 'Hourglass or figure-eight contours: a low spot between two tops.'],
    test: [mc('Which terrain feature is in the middle of these contours?', ['Saddle', 'Depression', 'Ridge', 'Plateau'], 0, 'Hourglass or figure-eight contours.')],
  },
  {
    n: 11, section: TERRAIN, q: 'Contour map 4: Which terrain feature is this?', image: studyImage('valley', 'Six V-shaped contours, with the Vs pointing up the page toward 500 and away from 400'),
    a: ['Valley.', 'The Vs point UPHILL: the tips point toward the higher contour (500).'],
    test: [mc('The Vs point toward the 500 line. Which terrain feature is this?', ['Valley', 'Ridge', 'Saddle', 'Hilltop'], 0, 'Vs that point uphill are a valley; Vs that point downhill are a ridge.')],
  },
  {
    n: 11, section: TERRAIN, q: 'Contour map 5: Which terrain feature is this?', image: studyImage('ridge', 'V-shaped contours pointing away from a small closed loop at the top'),
    a: ['Ridge.', 'U or V shapes whose tips point AWAY from the higher ground.'],
    test: [mc('The small closed loop is the top. Which terrain feature are the Vs?', ['Ridge', 'Valley', 'Saddle', 'Depression'], 0, 'The Vs point away from high ground (downhill).')],
  },
  {
    n: 11, section: TERRAIN, q: 'Match each contour map (1–6) to its side view (A–F).', image: studyImage('profiles', 'Six numbered contour drawings on the left and six lettered side views on the right'),
    a: [
      '1 → B: two tops, the right one higher.',
      '2 → E: one peak near the middle.',
      '3 → D: two wide, flat tops with a shallow saddle.',
      '4 → C: steep on the left (lines close together), gentle on the right.',
      '5 → F: gentle on the left, steep on the right, with a flat top.',
      '6 → A: two tops with a deep saddle.',
      'Close lines = steep. Far apart = gentle. A big empty inner loop = a flat top.',
    ],
    check: 'The slide doesn’t give the answers; these were matched from the drawings.',
    test: [
      mc('Which side view matches contour map 4?', ['C', 'F', 'E', 'B'], 0, 'Steep on the left, gentle on the right.'),
      mc('Which side view matches contour map 5?', ['F', 'C', 'D', 'E'], 0, 'Steep on the right with a flat top.'),
      mc('Which side view matches contour map 6?', ['A', 'D', 'B', 'E'], 0, 'Two tops with a deep saddle between them.'),
      mc('Which side view matches contour map 1?', ['B', 'A', 'D', 'C'], 0, 'Two tops of different heights.'),
    ],
  },
  {
    n: 12, section: TERRAIN, q: 'What are contour lines, contour intervals and index contours?',
    a: [
      'Contour line: joins points of equal elevation.',
      'Contour interval: the difference in ELEVATION between two lines side by side. It is not the distance between them; use the map scale for that.',
      'Index contour: a BOLD line labelled with its elevation. Every FIFTH line.',
    ],
    test: [
      mc('A contour interval is the…', ['Difference in elevation between two contour lines side by side', 'Ground distance between two contour lines', 'Number of contour lines on the map', 'Slope in percent'], 0, 'Elevation, not distance.'),
      mc('Index contours are every…', ['5th line', '2nd line', '10th line', '3rd line'], 0, 'Bold and labelled.'),
      typed('The index contours are 100 m and 150 m. What is the contour interval in metres?', ['10'], '50 m over 5 intervals = 10 m.'),
    ],
  },
  {
    n: 12, section: TERRAIN, q: 'Which way do contours point on streams and ridges?', image: studyImage('streams', 'Contour lines numbered 0, 5, 10 and 15 bending sharply where they cross branching streams'),
    a: [
      'On rivers and streams, contours point UPSTREAM (uphill).',
      'On ridges, contours point DOWNHILL.',
      'So the stream flows the opposite way to the V.',
      'Contour numbers should read uphill (the top of the number is toward higher ground), though some agencies don’t follow this.',
    ],
    test: [
      mc('Where a contour crosses a stream, its V points…', ['Upstream', 'Downstream', 'North', 'Either way'], 0, 'Always upstream.'),
      mc('On a ridge, contours point…', ['Downhill', 'Uphill', 'Upstream', 'North'], 0, 'Away from the high ground.'),
      tf('Contour numbers are normally written so they read uphill.', true, 'Some mapping agencies don’t follow this.'),
    ],
  },
  {
    n: 13, section: TERRAIN, q: 'How do you work out a gradient as a ratio?',
    a: [
      'You need the difference in elevation (rise or fall) and the horizontal distance (run).',
      'Uphill: 1 : +(Run ÷ Rise).',
      'Downhill: 1 : −(Run ÷ Fall).',
      'E.g. rise 30 ft over 600 ft: 600 ÷ 30 = 20, so 1 : +20. It climbs 1 foot for every 20 feet.',
      'Always show + or − so people know if it goes up or down.',
    ],
    test: [
      mc('The ground rises 30 ft over 600 ft. What is the gradient?', ['1 : +20', '1 : −20', '1 : +5', '20 : 1'], 0, '600 ÷ 30 = 20, uphill.'),
      mc('The ground falls 10 m over 250 m. What is the gradient?', ['1 : −25', '1 : +25', '1 : −4', '1 : −2.5'], 0, '250 ÷ 10 = 25, downhill.'),
      mc('Why must you show + or −?', ['To say if it is uphill or downhill', 'To show the units', 'To show the map scale', 'To show it is a ratio'], 0, 'The same slope is + going up and − going down.'),
    ],
  },
  {
    n: 13, section: TERRAIN, q: 'How do you work out percent grade?',
    a: [
      'Uphill: +(Rise ÷ Run) × 100%.',
      'Downhill: −(Fall ÷ Run) × 100%.',
      'E.g. 5 ft over 100 ft = +5%. Going back down = −5%.',
      'From a ratio: 1/20 = 0.05 = 5%.',
    ],
    test: [
      mc('A road falls 12 m over 300 m. What is the percent grade?', ['−4%', '+4%', '−25%', '−0.04%'], 0, '12 ÷ 300 = 0.04 = 4%, downhill.'),
      mc('A gradient of 1 : +20 is the same as…', ['+5%', '+20%', '+2%', '+0.05%'], 0, '1 ÷ 20 × 100 = 5%.'),
      typed('The ground rises 24 m over 200 m. What is the percent grade? (number only)', ['12'], '24 ÷ 200 × 100 = +12%.'),
      mc('A and B are 3 contour intervals of 10 m apart, and 500 m apart on the ground. What is the grade going up from A to B?', ['+6%', '+2%', '+16.7%', '+30%'], 0, '30 ÷ 500 × 100 = 6%.'),
    ],
  },

  // ---- Maps, boundaries & NTS ----
  {
    n: 14, section: MAPS, q: 'What should every map have on it?',
    a: ['Title', 'Author', 'Date', 'Grid coordinates', 'Scale (bar and text)', 'Legend', 'North arrow'],
    test: [
      multi('Select the basic content of a map.', ['Title', 'Legend', 'North arrow', 'Scale', 'Date', 'Contour lines', 'Property owners'], [0, 1, 2, 3, 4], 'Plus the author and grid coordinates. Contours are only on topographic maps.'),
    ],
  },
  {
    n: 14, section: MAPS, q: 'What are general purpose and single purpose maps?',
    a: [
      'General purpose: topographic, planimetric, regional.',
      'Single purpose (thematic): navigation, geological/soils, land use, electoral, city, transportation, political and historical, illustrative, cadastral, FRI.',
    ],
    test: [
      multi('Which are GENERAL PURPOSE maps?', ['Topographic', 'Planimetric', 'Regional', 'Cadastral', 'FRI', 'Electoral'], [0, 1, 2], 'The rest are single purpose (thematic).'),
      mc('An FRI map is a…', ['Single purpose map', 'General purpose map', 'Navigation map', 'Topographic map'], 0, 'Thematic: it shows the forest.'),
    ],
  },
  {
    n: 14, section: MAPS, q: 'Topographic, planimetric and cadastral maps: what does each show?',
    a: [
      'Topographic: general information INCLUDING relief (contours).',
      'Planimetric: only the flat (horizontal) surface, NO relief. FRI maps are planimetric.',
      'Cadastral: land OWNERSHIP; may show lots and concessions.',
    ],
    test: [
      mc('Which map shows relief?', ['Topographic', 'Planimetric', 'Cadastral', 'FRI'], 0, 'Topographic.'),
      mc('An FRI map has no contours, so it is…', ['Planimetric', 'Topographic', 'Cadastral', 'Geological'], 0, 'Planimetric: horizontal surface only.'),
    ],
  },
  {
    n: 14, section: MAPS, q: 'What are small, medium and large scale topographic maps?',
    a: [
      'Small scale: 1:1,000,000 to 1:500,000. Big area, little detail.',
      'Medium scale: 1:250,000 to 1:125,000.',
      'Large scale: 1:50,000 to 1:25,000. Small area, lots of detail.',
      'Trick: think of the fraction. 1/50,000 is a LARGER number than 1/1,000,000.',
    ],
    test: [
      mc('Which is the LARGEST scale?', ['1:25,000', '1:50,000', '1:250,000', '1:1,000,000'], 0, '1/25,000 is the biggest fraction: most detail.'),
      mc('A 1:250,000 map is…', ['Medium scale', 'Small scale', 'Large scale', 'Not a topographic scale'], 0, 'Medium: 1:250,000 to 1:125,000.'),
      tf('A small scale map shows a small area in great detail.', false, 'Small scale = large area, little detail.'),
    ],
  },
  borrow('How do you convert a map scale (representative fraction)?', 14, MAPS),
  {
    n: 15, section: MAPS, q: 'What are cadastral maps, and who looks after them?',
    a: ['Maps that show land ownership.', 'They may show lots and concessions.', 'Maintained by municipal registry offices.'],
    test: [
      mc('Cadastral maps show…', ['Land ownership', 'Relief', 'Forest stands', 'Bedrock'], 0, 'Often with lots and concessions.'),
      mc('Who maintains cadastral maps?', ['Municipal registry offices', 'The MNR', 'The forest licensee', 'NRCan'], 0, 'Municipal registry offices.'),
    ],
  },
  {
    n: 16, section: MAPS, q: 'What two principles are behind marking the limit of operations next to private or Crown property?',
    a: [
      '1. Forest operations authorized by the Crown on Crown land next to private and Crown properties should be ALLOWED to occur.',
      '2. Property owners and tenure holders have LEGAL RIGHTS that must be respected.',
    ],
    test: [
      multi('Which two principles are behind the marking procedure?', ['Authorized operations should be allowed to occur', 'Owners and tenure holders have legal rights that must be respected', 'Old fence lines decide the boundary', 'No harvest is allowed next to private land'], [0, 1], 'Operations can happen, but owners’ rights are respected.'),
    ],
  },
  {
    n: 16, section: MAPS, q: 'When is a licensed surveyor required, and when can you mark without one?',
    a: [
      'ALWAYS need a licensed surveyor to: establish a property boundary, produce a Plan of Survey, or produce evidence for a court in a trespass case.',
      'You may mark the limit of operations along a boundary WITHOUT one only if:',
      'a) a licensed surveyor already established the boundary AND the markers can be found, or',
      'b) there is an agreement with the neighbouring landowner.',
      'If the boundary isn’t known and a survey costs too much: leave a BUFFER. The less certain you are, the wider it is.',
    ],
    test: [
      multi('When is a licensed surveyor required?', ['To establish a property boundary', 'To produce a Plan of Survey', 'To produce trespass evidence for court', 'To hang flagging on a cut boundary', 'To leave a buffer'], [0, 1, 2], 'Surveyors Act: only a licensed surveyor can do cadastral surveying.'),
      mc('The boundary has never been surveyed and a survey costs too much. What can you do?', ['Leave a buffer that reflects the uncertainty', 'Follow the old fence line', 'Guess with a compass', 'Cut up to where the trees change'], 0, 'A buffer lowers the risk of trespass.'),
      tf('You may mark the limit of operations without a surveyor if you have an agreement with the neighbouring landowner.', true, 'Or if a surveyed boundary’s markers can be found.'),
    ],
  },
  {
    n: 16, section: MAPS, q: 'What are the rules for marking the limit of operations in the field?',
    a: [
      'Fence lines, old blazes and old paint are NOT proof of a boundary. Only a survey by an Ontario Land Surveyor is reliable.',
      'Old survey markers can help only if a Plan of Survey backs them up.',
      'Never move, deface or remove survey posts, iron bars or markers: it is an offence under the CRIMINAL CODE.',
      'Mark with labelled flagging tape or paint, NOT stakes or blazes, which look like a property boundary.',
      'Respect the survey lines and posts of mining claims too.',
    ],
    test: [
      mc('Which is reliable evidence of a property boundary?', ['A survey by an Ontario Land Surveyor', 'A fence line', 'Old blazes', 'Old paint marks'], 0, 'Only the survey.'),
      mc('Pulling out a survey iron bar is an offence under the…', ['Criminal Code', 'Crown Forest Sustainability Act', 'Fisheries Act', 'Surveyors Act only'], 0, 'Criminal Code.'),
      multi('What should you use to mark the limit of operations?', ['Labelled flagging tape', 'Paint', 'Stakes', 'Blazes'], [0, 1], 'Stakes and blazes could be confused with a property boundary.'),
    ],
  },
  {
    n: 16, section: MAPS, q: 'How do you notify a neighbouring landowner?',
    a: [
      'Make all reasonable efforts to contact them BEFORE the limit is finalized in the field and before operations start.',
      'In person if possible.',
      'In ALL cases also in WRITING, so delivery can be tracked and confirmed (courier, express post).',
    ],
    test: [
      mc('Notice to a neighbouring landowner must always be…', ['In writing, with delivery that can be tracked', 'By phone', 'Posted on a tree', 'In the newspaper'], 0, 'E.g. courier or express post.'),
      tf('You can contact the landowner after the harvest starts.', false, 'Before marking is finalized and before operations start.'),
    ],
  },
  {
    n: 17, section: MAPS, q: 'How is the National Topographic Series (NTS) divided up?',
    image: studyImage('nts-31', 'NTS grid square 31 divided into sixteen lettered squares, with some divided again into sixteen numbered squares'),
    a: [
      '1:1,000,000: numbered quadrangles, 8° of longitude × 4° of latitude (31).',
      '1:250,000: 16 LETTERS, A to P, 2° × 1° (31F).',
      '1:50,000: 16 NUMBERS, 1 to 16, 30′ × 15′ (31F/14).',
      '1:25,000: small letters, a to h (31F/14f).',
      'Sometimes a quadrangle is split into NW, NE, SW and SE quarters (4° × 2°, 1:500,000).',
      'Letters and numbers start at the LOWER RIGHT and snake back and forth up to the upper right.',
    ],
    test: [
      mc('Which part of 31F/14 is the 1:250,000 map?', ['31F', '31', '14', 'F/14'], 0, 'Number = 1:1,000,000; number + letter = 1:250,000.'),
      mc('What is the scale of NTS map 93F12?', ['1:50,000', '1:250,000', '1:1,000,000', '1:25,000'], 0, 'Number, letter, number = 1:50,000.'),
      typed('How many lettered maps are in one numbered NTS quadrangle?', ['16'], 'A to P.'),
      mc('Where does square A (and number 1) sit?', ['Lower right corner', 'Upper left corner', 'Lower left corner', 'Upper right corner'], 0, 'It snakes up from the lower right (southeast).'),
      order('Put the NTS divisions in order, largest area first.', ['Number (31)', 'Letter (31F)', 'Number (31F/14)', 'Small letter (31F/14f)'], '1:1,000,000, 1:250,000, 1:50,000, 1:25,000.'),
    ],
  },
  {
    n: 17, section: MAPS, q: 'Which NTS maps cover the Petawawa Research Forest (PRF)?',
    a: ['31 (1:1,000,000)', '31F, Pembroke (1:250,000)', '31F/14 (1:50,000)', '31F/14f (1:25,000)'],
    test: [
      mc('Which 1:50,000 NTS map covers the PRF?', ['31F/14', '31F', '93F12', '54D/4'], 0, '31F/14.'),
    ],
  },
  {
    section: MAPS, extra: true, q: 'How are the big NTS quadrangles numbered?',
    a: ['Number 1 starts in Newfoundland, and the numbers go up by tens moving WEST.', 'They go up by ones moving NORTH.', 'They are 8° wide, so they don’t match the 6° UTM zones.'],
    test: [
      mc('NTS numbers go up by 10 as you move…', ['West', 'East', 'North', 'South'], 0, 'From Newfoundland westward.'),
      tf('NTS quadrangles line up with UTM zones.', false, '8° wide vs 6° wide.'),
    ],
  },

  // ---- Field test ----
  ...[
    'What is DBH?', 'What is a dendrometer? Calipers vs. D-tapes?', 'What is the “divide by 4” rule?', 'Where do you take DBH on different trees?',
    'What is a clinometer?', 'What are the scales on a Suunto, and what is the height formula?', 'Where do you take heights from?',
  ].map((q) => borrow(q, 18, FIELD)),

  // ---- PSPs & ArcGIS Pro ----
  {
    section: EXTRA, extra: true, q: 'What is a permanent sample plot (PSP), and how is it measured?',
    a: [
      'A plot that is measured again and again (every 10 years) to see how the forest grows and changes.',
      'Each tree is tagged. DBH is taken at the tag height (1.3 m) with a D-TAPE, not calipers, so it is repeatable.',
      'Heights are taken with a Vertex.',
      'Corner locations come from GPS, averaged over 600 points.',
    ],
    test: [
      mc('Why measure PSP trees with a D-tape rather than calipers?', ['It gives the same reading each time', 'It is faster', 'It measures height too', 'It works in the rain'], 0, 'Calipers change with the direction you hold them.'),
      typed('PSPs are re-measured every how many years?', ['10'], 'Every 10 years.'),
    ],
  },
  {
    section: EXTRA, extra: true, q: 'In a 400 m² plot, how many trees per hectare does each tree stand for?',
    a: ['1 ha = 10,000 m².', '10,000 ÷ 400 = 25.', 'So each tree in the plot stands for 25 trees/ha.'],
    test: [
      typed('You count 18 trees in a 400 m² plot. How many trees per hectare?', ['450'], '18 × 25 = 450.'),
      typed('How many square metres are in a hectare?', ['10000'], '100 m × 100 m.'),
    ],
  },
  {
    section: EXTRA, extra: true, q: 'What do L, D, AGS, UGS and decay class mean on a PSP tally sheet?',
    a: ['L or D: live or dead.', 'AGS: acceptable growing stock. UGS: unacceptable growing stock.', 'Decay class 1–5 for dead trees: 1 is freshly dead, 5 is the most broken down.'],
    test: [
      mc('AGS stands for…', ['Acceptable growing stock', 'Average growing season', 'Adjusted ground slope', 'Area of good site'], 0, 'UGS is unacceptable.'),
      mc('Which decay class is the most rotten?', ['5', '1', '3', '0'], 0, '1 is freshly dead, 5 is the most decayed.'),
    ],
  },
  {
    section: EXTRA, extra: true, q: 'What are the basic parts of ArcGIS Pro?',
    a: [
      'Project file: .aprx.',
      'Ribbon: the tabs and tools across the top.',
      'Views: the windows with your maps, scenes, tables and layouts.',
      'Panes: side windows. Contents lists the layers in your map; Catalog lists the project’s files.',
    ],
    test: [
      mc('What is the file extension of an ArcGIS Pro project?', ['.aprx', '.mxd', '.shp', '.kmz'], 0, '.aprx. (.mxd was the older ArcMap.)'),
      mc('Which pane lists the layers in your map?', ['Contents', 'Catalog', 'Ribbon', 'Layout'], 0, 'Contents = layers; Catalog = files.'),
    ],
  },
];

const SORTS: SortDrill[] = [
  ...FOREST_ENVIRONMENT.sorts.filter((s) => s.id === 'quadrant'),
  {
    id: 'map-purpose', title: 'General or single purpose?', prompt: 'Sort the maps.', bins: ['General purpose', 'Single purpose (thematic)'],
    items: [
      { label: 'Topographic', bin: 'General purpose' }, { label: 'Planimetric', bin: 'General purpose' }, { label: 'Regional', bin: 'General purpose' },
      { label: 'Cadastral', bin: 'Single purpose (thematic)' }, { label: 'FRI', bin: 'Single purpose (thematic)' }, { label: 'Geological / soils', bin: 'Single purpose (thematic)' },
      { label: 'Navigation', bin: 'Single purpose (thematic)' }, { label: 'Electoral', bin: 'Single purpose (thematic)' }, { label: 'Land use', bin: 'Single purpose (thematic)' },
    ],
  },
  {
    id: 'map-scale', title: 'Map scale', prompt: 'Is it a small, medium or large scale map?', bins: ['Small', 'Medium', 'Large'],
    items: [
      { label: '1:1,000,000', bin: 'Small' }, { label: '1:500,000', bin: 'Small' }, { label: '1:250,000', bin: 'Medium' },
      { label: '1:125,000', bin: 'Medium' }, { label: '1:50,000', bin: 'Large' }, { label: '1:25,000', bin: 'Large' },
    ],
  },
  {
    id: 'boundary', title: 'Marking next to a property line', prompt: 'OK or not OK?', bins: ['OK', 'Not OK'],
    items: [
      { label: 'Labelled flagging tape', bin: 'OK' }, { label: 'Paint marking the limit of operations', bin: 'OK' }, { label: 'A buffer where the boundary is uncertain', bin: 'OK' }, { label: 'A written agreement with the neighbour', bin: 'OK' },
      { label: 'Trusting an old fence line', bin: 'Not OK' }, { label: 'Blazing trees along the limit', bin: 'Not OK' }, { label: 'Moving a survey post', bin: 'Not OK' }, { label: 'Telling the neighbour after you start', bin: 'Not OK' },
    ],
  },
];

const RANKS: RankDrill[] = [
  {
    id: 'offset', title: 'Compass offset', prompt: 'You meet a beaver pond on your line. Put the steps in order.',
    order: ['Hang flagging tape up high', 'Turn 90° and go a set distance', 'Go back to your azimuth and pass the obstacle', 'Turn 90° back and go the same distance', 'Set your azimuth and take a back reading'],
    explain: 'Out, along, back, then carry on. The out and back distances must match.',
  },
  {
    id: 'nts', title: 'NTS maps', prompt: 'Put the maps in order, most detail first.',
    order: ['31F/14f (1:25,000)', '31F/14 (1:50,000)', '31F (1:250,000)', '31SW (1:500,000)', '31 (1:1,000,000)'],
    explain: 'More characters in the name means a smaller area and more detail.',
  },
];

export const FOREST_ENVIRONMENT_FINAL: StudyGuide = {
  id: 'forest-environment-final', sections: [PRISMS, COMPASS, UTM, FRI, TERRAIN, MAPS, FIELD, EXTRA], allLabel: 'All topics',
  cards: CARDS, sorts: SORTS, ranks: RANKS,
};
