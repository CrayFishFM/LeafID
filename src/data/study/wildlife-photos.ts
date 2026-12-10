/**
 * Photo ID cards for the Wildlife final review. The images come from the owl, songbird, nest, ungulate
 * and fur bearer lectures; the raptor ones are reused from the forest raptor quiz.
 */

import { RAPTORS } from '../topics/raptors';
import { photoCards, type Photo } from './photos';
import { mc, type StudyCard } from './types';

const NEST = 'Who made this nest (or is it not a nest)?';
const SIGN = 'What made this sign?';

const PHOTOS: Photo[] = [
  // Owls
  { file: 'great-horned-owl', name: 'Great horned owl', alt: 'Brown mottled owl with tall ear tufts and yellow eyes', clues: ['Large ear tufts and yellow eyes, with a white throat.', 'Nests in natural cavities or old red-tailed hawk nests.'], wrong: ['Eastern screech-owl', 'Barred owl', 'Great gray owl'] },
  { file: 'great-gray-owl', name: 'Great gray owl', alt: 'Tall grey owl with a very large round face, perched on a bare treetop', clues: ['A huge facial disk with a pale X between yellow eyes and a white “bow tie”.', 'No ear tufts.'], wrong: ['Barred owl', 'Great horned owl', 'Snowy owl'] },
  { file: 'barred-owl', name: 'Barred owl', alt: 'Round-headed brown and white owl with dark eyes and streaks down the belly', clues: ['Dark eyes, no ear tufts, whitish beak.', 'Calls “who cooks for you, who cooks for you all”.'], wrong: ['Great gray owl', 'Great horned owl', 'Eastern screech-owl'] },
  { file: 'screech-owl', name: 'Eastern screech-owl', alt: 'Small rusty-red owl with ear tufts sitting in a tree cavity', clues: ['Small, with ear tufts. Comes in red and grey forms.', 'Nests in cavities and nest boxes.'], wrong: ['Great horned owl', 'Barred owl', 'Great gray owl'] },
  { file: 'snowy-owl', name: 'Snowy owl', alt: 'White owl with fine dark bars and yellow eyes standing on a rock', clues: ['White, with dark bars on females and young birds.', 'Open fields and airports in winter; breeds on the arctic tundra.'], wrong: ['Great gray owl', 'Barred owl', 'Great horned owl'] },
  // Woodpeckers
  { file: 'pileated', name: 'Pileated woodpecker', alt: 'Large black woodpecker with a pointed red crest on a trunk', clues: ['Crow-sized and black with a red crest.', 'A keystone species: its big cavities house many other animals.'], wrong: ['Red-headed woodpecker', 'Hairy woodpecker', 'Yellow-bellied sapsucker'] },
  { file: 'downy', name: 'Downy woodpecker', alt: 'Small black and white woodpecker with a short bill and a red patch on the back of the head', clues: ['The bill is only about a third to half as long as the head.', 'The smallest woodpecker in North America.'], wrong: ['Hairy woodpecker', 'Yellow-bellied sapsucker', 'Northern flicker'] },
  { file: 'hairy', name: 'Hairy woodpecker', alt: 'Black and white woodpecker with a long bill and a red patch on the back of the head', clues: ['The bill is about as long as the head.', 'Looks like a downy, but is larger.'], wrong: ['Downy woodpecker', 'Yellow-bellied sapsucker', 'Pileated woodpecker'] },
  { file: 'red-headed', name: 'Red-headed woodpecker', alt: 'Woodpecker with an all-red head, black back and large white wing patches', clues: ['The whole head is crimson: a “flying checkerboard”.', 'A species at risk.'], wrong: ['Pileated woodpecker', 'Yellow-bellied sapsucker', 'Northern flicker'] },
  { file: 'flicker', name: 'Northern flicker', alt: 'Brown spotted woodpecker with a black bib and a red patch on the nape', clues: ['Brown with black spots and a black bib; a white rump shows in flight.', 'Often feeds on ants on the ground.'], wrong: ['Yellow-bellied sapsucker', 'Downy woodpecker', 'Red-headed woodpecker'] },
  { file: 'sapsucker', name: 'Yellow-bellied sapsucker', alt: 'Black and white woodpecker with a red forehead and throat and a white stripe down the wing', clues: ['Red forehead and throat, with a long white wing stripe.', 'Drills horizontal rows of sap wells.'], wrong: ['Hairy woodpecker', 'Red-headed woodpecker', 'Downy woodpecker'] },
  { file: 'sap-wells', name: 'Yellow-bellied sapsucker', ask: 'Which bird made the rows of holes in this trunk?', alt: 'Tree trunk covered in horizontal rows of small holes', clues: ['Neat horizontal rows of small sap wells.'], wrong: ['Pileated woodpecker', 'Northern flicker', 'Downy woodpecker'] },
  // Songbirds and game birds
  { file: 'crow', name: 'American crow', alt: 'All-black bird with a straight bill standing on a trunk', clues: ['A smaller bill and smooth throat; the tail is square or rounded.', 'Caws.'], wrong: ['Common raven', 'Turkey vulture', 'Chimney swift'] },
  { file: 'raven', name: 'Common raven', alt: 'All-black bird with a very heavy bill and shaggy throat feathers', clues: ['A heavy “Bowie knife” bill and shaggy throat feathers.', 'Croaks, and has a wedge-shaped tail.'], wrong: ['American crow', 'Turkey vulture', 'Golden eagle'] },
  { file: 'raven-flight', name: 'Common raven', alt: 'Black bird in flight with a tail that comes to a point in the middle', clues: ['The tail is wedge or diamond shaped.'], wrong: ['American crow', 'Turkey vulture', 'Merlin'] },
  { file: 'crow-flight', name: 'American crow', alt: 'Black bird in flight with a square, slightly rounded tail', clues: ['The tail is square or gently rounded, not a wedge.'], wrong: ['Common raven', 'Turkey vulture', 'Peregrine falcon'] },
  { file: 'canada-jay', name: 'Canada jay', alt: 'Fluffy grey bird with a white face and dark back of the head in a conifer', clues: ['Fluffy and grey, in spruce and fir forest. Used to be called the gray jay.'], wrong: ['Loggerhead shrike', 'Black-capped chickadee', 'Canada warbler'] },
  { file: 'chimney-swift', name: 'Chimney swift', alt: 'Small dark bird in flight with long curved wings and a short body', clues: ['Long, curved, narrow wings on a short tube-shaped body.', 'Threatened. Naturally nests in hollow trees and caves.'], wrong: ['Common nighthawk', 'American kestrel', 'Olive-sided flycatcher'] },
  { file: 'kirtlands-warbler', name: 'Kirtland’s warbler', alt: 'Small blue-grey bird with a yellow belly and dark streaks on its sides', clues: ['Blue-grey above and yellow below, with dark streaks on the sides.', 'Endangered. Nests in young jack pine.'], wrong: ['Canada warbler', 'Evening grosbeak', 'Ovenbird'] },
  { file: 'jack-pine', name: 'Kirtland’s warbler', ask: 'Which species at risk nests in this young jack pine stand?', alt: 'Dense young pine stand with small openings', clues: ['Needs large young jack pine stands, which used to come from fire.'], wrong: ['Canada warbler', 'Chimney swift', 'Red-headed woodpecker'] },
  { file: 'shrike', name: 'Loggerhead shrike', alt: 'Grey, black and white bird with a black mask on barbed wire', clues: ['A grey bird with a black mask and a hooked bill.', 'Impales prey on hawthorn thorns and barbed wire. Endangered.'], wrong: ['Canada jay', 'Snow bunting', 'Black-capped chickadee'] },
  { file: 'crossbill', name: 'White-winged crossbill', alt: 'Red bird with black wings and white wing bars feeding on a cone', clues: ['The crossed bill tips pry conifer cones open; two white wing bars.'], wrong: ['Northern cardinal', 'Evening grosbeak', 'Robin'] },
  { file: 'snow-bunting', name: 'Snow bunting', alt: 'White songbird with a black back and black wing tips on dark ground', clues: ['Mostly white; flocks in open fields in winter.'], wrong: ['Snowy owl', 'Black-capped chickadee', 'White-throated sparrow'] },
  { file: 'nighthawk', name: 'Common nighthawk', alt: 'Mottled brown bird with a tiny bill resting flat on a log', clues: ['Camouflaged, with a tiny bill; white wing bars show in flight.', 'Special Concern. Calls a nasal “peent”.'], wrong: ['American woodcock', 'Spruce grouse', 'Ruffed grouse'] },
  { file: 'woodcock', name: 'American woodcock', alt: 'Plump orange-brown bird with a very long straight bill', clues: ['A very long bill for probing for earthworms.', '“Peents” on the ground, then spirals up in a display flight.'], wrong: ['Common nighthawk', 'Ruffed grouse', 'Eastern whip-poor-will'] },
  { file: 'ruffed-grouse', name: 'Ruffed grouse', alt: 'Brown chicken-like bird with a pointed crest', clues: ['A pointed crest and barred sides, in deciduous and mixed forest.', 'The male drums with his wings.'], wrong: ['Spruce grouse', 'Wild turkey', 'American woodcock'] },
  { file: 'grouse-display', name: 'Drumming', ask: 'What is this ruffed grouse doing?', alt: 'Grouse standing on a mossy log beating its wings', clues: ['The male beats his wings on a log to make a deep, speeding-up thump.'], wrong: ['Roosting', 'Defending a nest', 'Dust bathing'] },
  { file: 'spruce-grouse', name: 'Spruce grouse', alt: 'Dark grouse with a red patch above the eye in conifer branches', clues: ['A red “eyebrow” and no crest, in conifer forest.'], wrong: ['Ruffed grouse', 'Wild turkey', 'American woodcock'] },
  { file: 'wild-turkey', name: 'Wild turkey', alt: 'Large dark bird with a fanned tail and a bare red and blue head', clues: ['A male (tom) with a fanned tail and bare head. Reintroduced to Ontario.'], wrong: ['Turkey vulture', 'Ruffed grouse', 'Spruce grouse'] },
  { file: 'canada-warbler', name: 'Canada warbler', alt: 'Small blue-grey bird with a yellow throat and a necklace of dark streaks', clues: ['A dark “necklace” across a yellow breast, with a pale eye ring.', 'Special Concern.'], wrong: ['Kirtland’s warbler', 'Red-eyed vireo', 'Evening grosbeak'] },
  { file: 'chickadee', name: 'Black-capped chickadee', alt: 'Small bird with a black cap and bib and white cheeks', clues: ['Black cap and bib with white cheeks.', '“Cheeseburger” and “chick-a-dee-dee-dee”.'], wrong: ['Red-breasted nuthatch', 'Canada jay', 'Snow bunting'] },
  { file: 'nuthatch', name: 'Red-breasted nuthatch', alt: 'Small blue-grey bird facing down a trunk with a black stripe through its eye', clues: ['Walks head first down trunks; a black stripe runs through the eye.', 'A nasal “yank, yank”.'], wrong: ['Black-capped chickadee', 'Downy woodpecker', 'Red-eyed vireo'] },
  { file: 'red-eyed-vireo', name: 'Red-eyed vireo', alt: 'Slim olive-green bird with a white eyebrow in green leaves', clues: ['Olive-green back, white eyebrow and red eye.', 'Sings “here I am, where are you?”.'], wrong: ['Ovenbird', 'Eastern wood-pewee', 'Canada warbler'] },
  { file: 'ovenbird', name: 'Ovenbird', alt: 'Brown bird with a white eye ring and a black-streaked white breast', clues: ['A streaked breast and bold eye ring.', 'Sings “tea-cher, TEA-cher, TEA-CHER”, getting louder.'], wrong: ['Song sparrow', 'Red-eyed vireo', 'White-throated sparrow'] },
  { file: 'white-throated-sparrow', name: 'White-throated sparrow', alt: 'Brown bird with black and white head stripes, yellow spots by the bill and a white throat', clues: ['A white throat and a yellow spot in front of the eye.', 'Sings “Oh sweet Canada, Canada, Canada”.'], wrong: ['Song sparrow', 'Ovenbird', 'Black-capped chickadee'] },
  { file: 'song-sparrow', name: 'Song sparrow', alt: 'Streaky brown bird on a branch', clues: ['Heavy brown streaks on the breast; the song has buzzes and trills.'], wrong: ['White-throated sparrow', 'Ovenbird', 'Eastern wood-pewee'] },
  { file: 'evening-grosbeak', name: 'Evening grosbeak', alt: 'Yellow and black bird with a thick pale bill and a yellow eyebrow', clues: ['A very thick bill and a yellow eyebrow.', 'Special Concern.'], wrong: ['Canada warbler', 'White-winged crossbill', 'Northern cardinal'] },
  { file: 'olive-sided-flycatcher', name: 'Olive-sided flycatcher', alt: 'Grey bird with dark sides like an open vest on a bare twig', clues: ['Dark sides that look like an unbuttoned vest.', 'Sings “quick, three beers!”. Special Concern.'], wrong: ['Eastern wood-pewee', 'Canada jay', 'Red-eyed vireo'] },
  { file: 'wood-pewee', name: 'Eastern wood-pewee', alt: 'Plain grey-brown bird with two pale wing bars on a stub', clues: ['Plain, with two pale wing bars; sings its own name, “pee-a-wee”.', 'Special Concern.'], wrong: ['Olive-sided flycatcher', 'Red-eyed vireo', 'Song sparrow'] },
  // Nests and look-alikes
  { file: 'nest-bald-eagle', name: 'Bald eagle', ask: NEST, alt: 'Very large nest below the top of a big white pine', clues: ['Huge, in a living white pine, below the top of the crown where it gets shade.'], wrong: ['Osprey', 'Great blue heron', 'Sharp-shinned hawk'] },
  { file: 'nest-osprey', name: 'Osprey', ask: NEST, alt: 'Large stick nest on a wooden platform with birds on it', clues: ['Right at the top and fully open to the sky: a platform, pole or dead tree near water.'], wrong: ['Bald eagle', 'Great blue heron', 'Red-tailed hawk'] },
  { file: 'nest-heron', name: 'Great blue heron', ask: NEST, alt: 'Several large nests high in dead trees standing in a swamp', clues: ['Many big nests close together in trees standing in water: a colony.'], wrong: ['Osprey', 'Red-shouldered hawk', 'American crow'] },
  { file: 'nest-red-tailed', name: 'Red-tailed hawk', ask: NEST, alt: 'Bulky dark stick nest about two thirds of the way up a bare hardwood', clues: ['Bulky, made of thumb-size sticks, about two thirds of the way up the crown.'], wrong: ['Sharp-shinned hawk', 'Squirrel', 'Osprey'] },
  { file: 'nest-sharp-shinned', name: 'Sharp-shinned hawk', ask: NEST, alt: 'Drawing of a shallow platform nest against the trunk of a dense conifer', clues: ['A shallow platform of straw-size twigs, well hidden in a conifer (only conifers).'], wrong: ['Red-tailed hawk', 'Osprey', 'Great blue heron'] },
  { file: 'nest-bear', name: 'Black bear', ask: NEST, alt: 'Messy clump of broken branches with dead brown leaves still on them', clues: ['Large broken branches with the leaves still on, in a beech or oak.', 'It is a feeding platform, not a real nest.'], wrong: ['Squirrel', 'Red-tailed hawk', 'Common raven'] },
  { file: 'nest-squirrel', name: 'Squirrel', ask: NEST, alt: 'Compact round ball high in a leafless hardwood', clues: ['A bulky ball of hardwood leaves and twigs.'], wrong: ['Black bear', 'Broad-winged hawk', 'Great blue heron'] },
  { file: 'witches-broom', name: 'Witches’ broom', ask: NEST, alt: 'Dense dark clump at the top of a conifer on a lakeshore', clues: ['A deformity: a dense mass of shoots growing from one point.'], wrong: ['Squirrel', 'Black bear', 'Great blue heron'], check: 'Named by its place on the slide (“bear nests, squirrel nests & witches brooms”). From this far away it could pass for an osprey nest.' },
  { file: 'nest-raven', name: 'Common raven', ask: NEST, alt: 'Large nest of thick sticks with black young birds in it', clues: ['Large, made of thick, even sticks and lined with hair; here, with black young in it.'], wrong: ['Osprey', 'Squirrel', 'Red-tailed hawk'] },
  // Mammals
  { file: 'beaver', name: 'Beaver', alt: 'Brown rodent sitting up in water holding a stick', clues: ['The largest rodent here, with a wide flat tail and orange teeth.', 'A keystone species.'], wrong: ['Muskrat', 'River otter', 'Porcupine'] },
  { file: 'muskrat', name: 'Muskrat', alt: 'Small brown rodent with a thin tail on the edge of ice', clues: ['Small (about 1 kg), with a thin tail flattened from side to side.'], wrong: ['Beaver', 'Mink', 'River otter'] },
  { file: 'beaver-dam', name: 'Beaver dam', ask: 'What is the structure across the water?', alt: 'Long low wall of sticks holding back a pond', clues: ['Sticks and mud across the flow, holding back a pond. The lodge is the separate dome in the water.'], wrong: ['Beaver lodge', 'Muskrat house', 'Log jam from a spring flood'] },
  { file: 'muskrat-house', name: 'Muskrat house', ask: 'What built this mound?', alt: 'Mound of reeds and cattails at the edge of open water', clues: ['Made of cattails and bulrushes, not logs: smaller than a beaver lodge.'], wrong: ['Beaver lodge', 'Beaver dam', 'Otter den'] },
  { file: 'least-weasel', name: 'Least weasel', ask: 'Which weasel is this, in its winter coat?', alt: 'Small all-white animal with no black on its tail', clues: ['All white with NO black tail tip.'], wrong: ['Long-tailed weasel', 'Mink', 'Marten'] },
  { file: 'mink', name: 'Mink', alt: 'Sleek dark brown animal with a bushy tail', clues: ['Dark brown all year: it does NOT turn white.'], wrong: ['Fisher', 'Marten', 'Long-tailed weasel'] },
  { file: 'marten', name: 'Marten', alt: 'Golden brown animal with large pale ears on a conifer branch', clues: ['Fox-like face, big ears and an orange throat patch.', 'Lives in old conifer forest.'], wrong: ['Fisher', 'Mink', 'Red fox'] },
  { file: 'fisher', name: 'Fisher', alt: 'Dark brown grizzled face with small rounded ears', clues: ['Bigger and darker than a marten, with small round ears.', 'Eats porcupines; hardly ever eats fish.'], wrong: ['Marten', 'Wolverine', 'Black bear'] },
  { file: 'wolverine', name: 'Wolverine', alt: 'Stocky dark animal with pale bands along its sides', clues: ['Like a small bear, with pale side stripes.', 'Threatened.'], wrong: ['Fisher', 'Black bear', 'River otter'] },
  { file: 'otter', name: 'River otter', alt: 'Long sleek brown animal with a thick tapering tail on a rock', clues: ['Long body and thick tapered tail. Slides on snow and mud.'], wrong: ['Beaver', 'Mink', 'Fisher'] },
  { file: 'porcupine', name: 'Porcupine', alt: 'Round animal covered in long pale-tipped quills', clues: ['About 30,000 quills. Chews the inner bark of trees.'], wrong: ['Beaver', 'Wolverine', 'Muskrat'] },
  { file: 'little-brown-myotis', name: 'Little brown myotis', alt: 'Small brown bat in flight', clues: ['Endangered by white-nose syndrome, a fungus that hits bats as they hibernate.'], wrong: ['Southern flying squirrel', 'Chimney swift', 'Common nighthawk'] },
  { file: 'hare-winter', name: 'Snowshoe hare', alt: 'White animal with long black-tipped ears hopping on snow', clues: ['Turns from brown to white in winter; big hind feet.'], wrong: ['Eastern cottontail', 'Least weasel', 'Red fox'] },
  { file: 'cottontail', name: 'Eastern cottontail', alt: 'Brown animal with long ears and a white puff tail on a lawn', clues: ['A white cotton-ball tail; stays brown all year.'], wrong: ['Snowshoe hare', 'Muskrat', 'Porcupine'] },
  { file: 'bobcat', name: 'Bobcat', alt: 'Spotted reddish-brown cat with short ear tufts and black bars on its legs', clues: ['Short ear tufts, smaller feet and a spotted coat.', 'Avoids deep snow.'], wrong: ['Canada lynx', 'Cougar', 'Red fox'] },
  { file: 'lynx', name: 'Canada lynx', alt: 'Grey long-legged cat with long ear tufts and a black-tipped tail on snow', clues: ['Long ear tufts, huge feet and a fully black tail tip.', 'A snowshoe hare specialist.'], wrong: ['Bobcat', 'Cougar', 'Coyote'] },
  { file: 'cougar', name: 'Cougar', alt: 'Large plain tan cat with a long tail climbing down a rock', clues: ['Large and plain tan, with a long tail.', 'Endangered in Ontario.'], wrong: ['Canada lynx', 'Bobcat', 'Coyote'] },
  { file: 'red-fox', name: 'Red fox', alt: 'Orange animal with black legs and a bushy tail on a branch', clues: ['Orange, with black legs and a bushy white-tipped tail.'], wrong: ['Coyote', 'Marten', 'Wolf'] },
  { file: 'coyote', name: 'Coyote', alt: 'Slim grey-brown dog-like animal with large pointed ears', clues: ['Smaller than a wolf, with a narrow snout and tall pointed ears.', 'Carries its tail down.'], wrong: ['Grey wolf', 'Red fox', 'Bobcat'] },
  { file: 'wolf', name: 'Grey wolf', alt: 'Large heavy-bodied grey and black dog-like animal walking on snow', clues: ['Large, with a broad snout, rounded ears and big feet.'], wrong: ['Coyote', 'Red fox', 'Wolverine'] },
  { file: 'black-bear', name: 'Black bear', alt: 'Black bear with a brown muzzle at the base of a tree', clues: ['No shoulder hump; a straight face.'], wrong: ['Grizzly bear', 'Wolverine', 'Fisher'] },
  { file: 'grizzly', name: 'Grizzly bear', alt: 'Large brown bear with a raised shoulder walking in grass', clues: ['A shoulder hump, dished (concave) face and long claws.'], wrong: ['Black bear', 'Wolverine', 'Wild pig'] },
  { file: 'moose', name: 'Moose', alt: 'Very large dark animal with broad flat antlers standing in water', clues: ['Wide palm-shaped antlers, humped shoulders and a flap (bell) under the chin.'], wrong: ['Elk', 'Caribou', 'White-tailed deer'] },
  { file: 'elk', name: 'Elk', alt: 'Tan animal with a dark neck mane and tall branching antlers', clues: ['A dark mane and long swept-back antlers. Bulls bugle.', 'Brought back to Ontario in 1998–2001.'], wrong: ['Moose', 'Caribou', 'White-tailed deer'] },
  { file: 'caribou', name: 'Caribou', alt: 'Pale grey-brown animal with antlers nursing a calf', clues: ['Both males and females grow antlers.', 'Wide hooves; eats lichen.'], wrong: ['Elk', 'Moose', 'White-tailed deer'] },
  { file: 'wild-pig', name: 'Wild pig', ask: 'Which invasive animal is this?', alt: 'Group of dark bristly animals with long snouts in a field', clues: ['Invasive: rooting causes erosion and crop damage, and they spread disease.'], wrong: ['Black bear', 'Plains bison', 'Muskrat'] },
  // Tracks and sign
  { file: 'deer-scrape', name: 'White-tailed deer', ask: SIGN, alt: 'Bare patch of dark soil pawed out of the needles on the forest floor', clues: ['A scrape: a buck paws the litter down to bare soil during the rut.'], wrong: ['Black bear', 'Wild turkey', 'Porcupine'] },
  { file: 'deer-rub', name: 'White-tailed deer', ask: SIGN, alt: 'Small trunks with bark stripped off and bare orange wood showing', clues: ['A rub: a buck strips the bark with his antlers.'], wrong: ['Beaver', 'Porcupine', 'Yellow-bellied sapsucker'] },
  { file: 'deer-track', name: 'White-tailed deer', ask: 'Who left these tracks?', alt: 'Paired two-toed prints in thin snow', clues: ['Two narrow toes, pointed at the front: a hoofed animal.'], wrong: ['Coyote', 'Bobcat', 'Snowshoe hare'] },
  { file: 'moose-browse', name: 'Moose', ask: SIGN, alt: 'Shrub with several stems torn and stripped to bare red wood high up', clues: ['High, ragged browse: they have no upper front teeth, so twigs are torn, not cut.'], wrong: ['Snowshoe hare', 'Beaver', 'Porcupine'] },
  { file: 'beaver-cut', name: 'Beaver', ask: SIGN, alt: 'Trees gnawed to points near the ground with wood chips around them', clues: ['Pointed stumps and wood chips near water.'], wrong: ['Porcupine', 'Black bear', 'Pileated woodpecker'] },
  { file: 'pileated-holes', name: 'Pileated woodpecker', ask: SIGN, alt: 'Trunk with deep, large rectangular holes', clues: ['Large, deep, roughly rectangular holes.'], wrong: ['Yellow-bellied sapsucker', 'Porcupine', 'Northern flicker'] },
  { file: 'porcupine-sign', name: 'Porcupine', ask: SIGN, alt: 'Large pile of droppings spilling from the base of a hollow tree in snow', clues: ['A big pile of droppings at the base of a den tree.'], wrong: ['Beaver', 'Moose', 'Snowshoe hare'] },
  { file: 'scat-bear', name: 'Black bear', ask: 'Whose scat is this?', alt: 'Large dark pile full of seeds', clues: ['A large pile full of seeds and berries: bears eat about 75% plants.'], wrong: ['Wolf or coyote', 'White-tailed deer', 'Beaver'] },
  { file: 'scat-canid', name: 'Wolf or coyote', ask: 'Whose scat is this?', alt: 'Grey rope-like twisted droppings made of hair', clues: ['Rope-like and full of hair: a meat eater.'], wrong: ['Black bear', 'White-tailed deer', 'Porcupine'] },
  { file: 'scat-deer', name: 'White-tailed deer', ask: 'Whose scat is this?', alt: 'Pile of small shiny oval pellets on grass', clues: ['Small oval pellets in a pile: a browser.'], wrong: ['Wolf or coyote', 'Black bear', 'River otter'] },
  { file: 'hare-track', name: 'Snowshoe hare', ask: 'Who left these tracks?', alt: 'Groups of prints in deep snow with two large prints at the front', clues: ['The two large hind feet land ahead of the small front feet.'], wrong: ['Canada lynx', 'White-tailed deer', 'Coyote'] },
  { file: 'bobcat-track', name: 'Bobcat', ask: 'Who left these tracks?', alt: 'Drawing of two round four-toed prints with no claw marks', clues: ['Four toes and NO claw marks: a cat. Cats pull in their claws.'], wrong: ['Coyote', 'Red fox', 'Wolverine'] },
  { file: 'wolf-track', name: 'Grey wolf', ask: 'Who left this track?', alt: 'Drawing of a four-toed print with claw marks', clues: ['Four toes WITH claw marks: the dog family.'], wrong: ['Bobcat', 'Cougar', 'Black bear'] },
  { file: 'bear-track', name: 'Black bear', ask: 'Who left these tracks?', alt: 'Drawing of a long five-toed foot and a wide five-toed foot', clues: ['Five toes with claws; the hind print looks like a wide human foot.'], wrong: ['Grey wolf', 'Cougar', 'Beaver'] },
  { file: 'beaver-track', name: 'Beaver', ask: 'Who left these tracks?', alt: 'Drawing of a large webbed five-toed foot beside a smaller hand-like foot', clues: ['Large webbed hind feet and small hand-like front feet.'], wrong: ['Black bear', 'Snowshoe hare', 'Porcupine'] },
];

const GROUP_NAMES: Record<string, string> = { accipiters: 'Accipiter', buteos: 'Buteo', falcons: 'Falcon' };
const GROUP_WHY: Record<string, string> = {
  accipiters: 'Accipiter: short wide wings and a long narrow tail.',
  buteos: 'Buteo: long wide wings and a short wide tail.',
  falcons: 'Falcon: streamlined, with pointed wings.',
};

/** The raptor quiz photos, asking for the group as well as the name. */
export const raptorCards = (section: string): StudyCard[] =>
  RAPTORS.items.map((bird, i) => {
    const q = `Raptor photo ${i + 1}: Which raptor is this, and which group is it in?`;
    const lookalikes = (bird.lookalikes ?? []).map((id) => RAPTORS.items.find((b) => b.id === id)!.name);
    const group = GROUP_NAMES[bird.group];
    return {
      section, extra: true, q,
      a: [`${bird.name} (${group ?? RAPTORS.groups[bird.group]}).`, ...bird.tips],
      image: { src: `/quizzes/raptors/${bird.images[1]}`, alt: 'Raptor to identify' },
      test: [
        mc('Which raptor is this?', [bird.name, ...lookalikes], 0, bird.tips[0]),
        ...(group ? [mc('Which group is this raptor in?', [group, ...['Accipiter', 'Buteo', 'Falcon', 'Eagle'].filter((g) => g !== group)], 0, GROUP_WHY[bird.group])] : []),
      ],
    };
  });

export const wildlifePhotos = (section: string): StudyCard[] => photoCards('wildlife', PHOTOS, section, 'What species is this?');
