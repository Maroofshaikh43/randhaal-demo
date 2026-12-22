export interface SignatureDish {
  id: string;
  name: string;
  description: string;
  image: string;
  alt: string;
}

export interface ReasonItem {
  index: string;
  title: string;
  description: string;
}

export const RESTAURANT = {
  name: 'Raandhal by Mishwar',
  category: 'Kerala Restaurant',
  tagline: 'A taste of Kerala on Hosur Road',
  address:
    '1st Floor, #11, Krishna Nagar, Hosur Main Road, Koramangala Industrial Layout, S.G. Palya, Bengaluru, Karnataka 560030',
  shortLocation: 'Koramangala',
  phoneDisplay: '+91 89700 20084',
  phoneHref: 'tel:+918970020084',
  whatsappNumber: '918970020084',
  hours: 'Open daily, 11:30 AM – 10:30 PM',
  hoursToday: 'Open today 11:30 AM – 10:30 PM',
  averageCost: 'About ₹1,100 for two',
  rating: '4.6',
  reviewCount: '818',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Raandhal+by+Mishwar+Koramangala',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=1st+Floor,+%2311,+Krishna+Nagar,+Hosur+Main+Road,+Koramangala+Industrial+Layout,+S.G.+Palya,+Bengaluru,+Karnataka+560030',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Raandhal+by+Mishwar+1st+Floor+%2311+Krishna+Nagar+Hosur+Main+Road+Koramangala+Industrial+Layout+S.G.+Palya+Bengaluru+Karnataka+560030&t=&z=16&ie=UTF8&iwloc=&output=embed',
  heroImage: '/src/assets/images/hero_kerala_feast_1797924265251.jpg',
  heroImageAlt:
    'Kerala feast on a banana leaf with red fish curry in a clay pot, golden kappa, seafood fry, and fragrant Malabar biryani',
  samplePhotoCaption: "Sample photos — to be replaced with the restaurant's own",
} as const;

export const SIGNATURE_DISHES: SignatureDish[] = [
  {
    id: 'kappa-meen',
    name: 'Kappa & Meen Curry',
    description:
      'Soft, tempered tapioca paired with tangy, fiery red Kerala fish curry simmered in a clay pot.',
    image: '/src/assets/images/dish_kappa_meen_1797924264387.jpg',
    alt: 'Kappa and red Malabar fish curry served on a banana leaf',
  },
  {
    id: 'seafood-platter',
    name: 'Seafood Platter',
    description:
      'A generous coastal spread of masala-seared fish, roasted prawns, and crisp spiced squid.',
    image: '/src/assets/images/dish_seafood_platter_1797924267507.jpg',
    alt: 'Coastal Kerala seafood platter with seared fish, roasted prawns, and crispy squid rings',
  },
  {
    id: 'mutton-soup',
    name: 'Mutton Soup',
    description:
      'Slow-simmered bone broth warmed with crushed black pepper, shallots, and fresh curry leaves.',
    image: '/src/assets/images/dish_mutton_soup_1797924265174.jpg',
    alt: 'Steaming bowl of peppery Kerala mutton soup with shallots and herbs',
  },
  {
    id: 'kerala-biryani',
    name: 'Kerala Biryani',
    description:
      'Fragrant short-grain rice layered with tender spiced meat, caramelized onions, cashews, and raisins.',
    image: '/src/assets/images/dish_kerala_biryani_1797924264984.jpg',
    alt: 'Malabar Kerala biryani served in a brass uruli vessel on a banana leaf',
  },
];

export const CUISINES: string[] = [
  'Kerala',
  'Seafood',
  'Biryani',
  'South Indian',
  'North Indian',
  'Chinese',
];

export const REASONS: ReasonItem[] = [
  {
    index: '01',
    title: 'Home-style Kerala flavours',
    description:
      'Comforting coastal curries, coconut-tempered sides, and spice blends that feel close to home for Malayalis in Bengaluru.',
  },
  {
    index: '02',
    title: 'Fresh seafood',
    description:
      'Coastal favourites cooked to order — from clay-pot fish curry to masala-roasted prawns and platters made for sharing.',
  },
  {
    index: '03',
    title: 'Family-friendly dining',
    description:
      'Relaxed seating and a broad menu across Kerala, South Indian, North Indian, and Chinese so every table finds something to enjoy.',
  },
  {
    index: '04',
    title: 'Parking & free Wi-Fi',
    description:
      'Easy for weekday office lunches around Koramangala and Hosur Road as well as unhurried weekend dinners with family.',
  },
];

export function buildWhatsAppUrl(message?: string): string {
  const defaultMsg =
    'Hi Raandhal by Mishwar, I would like to reserve a table.';
  const text = encodeURIComponent(message || defaultMsg);
  return `https://wa.me/${RESTAURANT.whatsappNumber}?text=${text}`;
}
