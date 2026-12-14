// Curated villa collection sourced from the Vacation Nosara partnership.
// Descriptions rewritten in Avela voice. Images from the Vacation Nosara
// listing on its Guesty booking engine.
// Alt text follows pattern: villa + feature + Nosara + Costa Rica for image SEO.
//
// Photo filenames keep their position in the source gallery (70 photos), so a
// swap or a re-download can be traced back to the listing it came from.

import type { Villa } from './alba-villas';

export const vacationNosaraVillas: Villa[] = [
  {
    slug: 'casa-arena',
    name: 'Casa Arena',
    tagline: 'Three minutes on foot from Playa Guiones',
    eyebrow: 'Modern jungle house',
    bedrooms: 4,
    bathrooms: '3.5',
    guests: 10,
    area: 'K Section, Playa Guiones, Nosara',
    features: ['Saltwater pool with waterfall', 'Walk to Playa Guiones', 'Air conditioning throughout', 'Pets allowed'],
    shortDescription:
      'A two-story house in steel, teak and glass, 200 meters from the beach path. Two king suites and two bunk rooms sleep ten, with a lap pool along the garden and a covered lounge off the lawn.',
    longDescription: [
      'Casa Arena sits in the K Section of Playa Guiones, 200 meters from the beach path, close enough that walking back mid-morning is not a decision anyone has to weigh. The house is two stories of dark steel, teak and glass, with eleven-foot doors that slide back until the living room and the garden read as one space.',
      'Four bedrooms sleep ten. Two are king suites, each with its own bathroom and a double sink. The other two are bunk rooms, a queen below and a single above, joined by a shared bathroom between them. That is the arrangement that lets the house take two families rather than one, or a group that wants the kids on their own side.',
      'The pool runs the length of the garden against a dark tiled wall with water falling down it, with a counter and stools at the far end. A covered lounge with a u-shaped sofa and ceiling fans opens onto the grass next to the barbecue and an outdoor table. Hammocks hang at the back under the palms.',
      'Air conditioning runs in every room, living spaces included, which is not a given in a house built this open. A carbon filter treats the whole property, so the tap water is drinkable. There is a gated carport, a board rack and a full-pressure shower by the door, 100 Mbps wifi, and a safe.',
      'El Manglar is thirty meters away. La Ventanita, Beach Dog Cafe, El Ruco and the food truck lot are a five-minute walk. Surf lessons, board rental, chairs and golf carts are across the street, and the break directly in front is the beginner and intermediate one, with the main peak a short walk up the beach.',
    ],
    amenities: [
      '4 bedrooms / 3.5 bathrooms, sleeps 10',
      'Two king suites, each en-suite with a double sink',
      'Two bunk rooms, queen below and single above, three guests each',
      'Saltwater pool with waterfall',
      'Covered outdoor lounge with ceiling fans',
      'Lawn with hammocks',
      "Chef's kitchen with gas stove",
      'Outdoor barbecue with sink and prep space',
      'Air conditioning in every room, living spaces included',
      'Carbon water filtration, drinkable from the tap',
      '100 Mbps wifi',
      'Covered and gated carport',
      'Board storage and a full-pressure outdoor shower',
      'Safe',
      'Pets allowed for an additional fee',
      'Check-in 4:00 PM, check-out 11:00 AM',
      '200 meters to the Playa Guiones beach path',
    ],
    source: 'https://vacationnosara.guestybookings.com/en/properties/65049cf07448ae003d384a01',
    cover: {
      src: '/images/villas/casa-arena/63.jpg',
      alt: 'Casa Arena lit at dusk above its lap pool and lawn, Playa Guiones, Nosara, Costa Rica',
    },
    gallery: [
      { src: '/images/villas/casa-arena/63.jpg', alt: 'Casa Arena lit at dusk above its lap pool and lawn, Playa Guiones, Nosara, Costa Rica' },
      { src: '/images/villas/casa-arena/44.jpg', alt: 'Casa Arena two-story facade in steel and teak with stepping stones across the lawn, Playa Guiones Nosara' },
      { src: '/images/villas/casa-arena/42.jpg', alt: 'Casa Arena lap pool running the length of the garden into the jungle, Nosara, Costa Rica' },
      { src: '/images/villas/casa-arena/39.jpg', alt: 'Casa Arena pool with a dark tiled waterfall wall and stools at the counter, Playa Guiones Nosara' },
      { src: '/images/villas/casa-arena/43.jpg', alt: 'Casa Arena hammocks on the lawn under the palms, Nosara, Costa Rica' },
      { src: '/images/villas/casa-arena/48.jpg', alt: 'Casa Arena covered lounge with a u-shaped sofa under a timber ceiling, Playa Guiones Nosara' },
      { src: '/images/villas/casa-arena/52.jpg', alt: 'Casa Arena outdoor dining table beside the barbecue counter, Nosara, Costa Rica' },
      { src: '/images/villas/casa-arena/13.jpg', alt: 'Casa Arena dining room opening to the pool through sliding glass doors, Playa Guiones Nosara' },
      { src: '/images/villas/casa-arena/02.jpg', alt: 'Casa Arena kitchen island with stools and full-height cabinetry, Nosara, Costa Rica' },
      { src: '/images/villas/casa-arena/11.jpg', alt: 'Casa Arena living room with woven chairs, guitars and surf artwork, Playa Guiones Nosara' },
      { src: '/images/villas/casa-arena/18.jpg', alt: 'Casa Arena floating teak staircase beside the open living space, Nosara, Costa Rica' },
      { src: '/images/villas/casa-arena/04.jpg', alt: 'Casa Arena king bedroom with floor-to-ceiling glass onto the garden, Playa Guiones Nosara' },
      { src: '/images/villas/casa-arena/30.jpg', alt: 'Casa Arena second king bedroom with teak headboard and garden view, Nosara, Costa Rica' },
      { src: '/images/villas/casa-arena/33.jpg', alt: 'Casa Arena bunk room with a queen below and a single above, Playa Guiones Nosara' },
      { src: '/images/villas/casa-arena/26.jpg', alt: 'Casa Arena en-suite bathroom with a double concrete sink and patterned tile, Nosara, Costa Rica' },
      { src: '/images/villas/casa-arena/56.jpg', alt: 'Casa Arena powder room with a stone basin on a teak counter, Playa Guiones Nosara' },
      { src: '/images/villas/casa-arena/60.jpg', alt: 'Casa Arena surfboards on the rack beside the outdoor shower, Nosara, Costa Rica' },
      { src: '/images/villas/casa-arena/69.jpg', alt: 'Casa Arena from the air among the trees with the Pacific beyond, Playa Guiones Nosara, Costa Rica' },
    ],
  },
];
