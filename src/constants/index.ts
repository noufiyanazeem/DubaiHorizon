import type { Destination, DestinationType } from '@/types';

export const DESTINATION_TYPES: { value: DestinationType; label: string }[] = [
  { value: 'adventure', label: 'Adventure' },
  { value: 'luxury', label: 'Luxury' },
  { value: 'cultural', label: 'Cultural' },
  { value: 'desert', label: 'Desert' },
  { value: 'relaxation', label: 'Relaxation' },
  { value: 'family', label: 'Family Friendly' },
];

export const MOCK_DESTINATIONS: Destination[] = [
  {
    id: '1',
    name: 'Burj Khalifa Observation Deck',
    shortDescription: 'Iconic skyscraper with breathtaking city views.',
    description:
      'Experience Dubai from the clouds at the Burj Khalifa, the world\'s tallest building. The observation decks on levels 124, 125, and 148 offer unparalleled panoramic views of the city, desert, and ocean. A must-visit for any traveler to Dubai.',
    images: [
      'https://placehold.co/800x600.png?text=Burj+Khalifa+View',
      'https://placehold.co/600x400.png?text=Observation+Deck',
      'https://placehold.co/600x400.png?text=City+Skyline',
    ],
    type: ['luxury', 'cultural', 'adventure'],
    price: 159,
    currency: 'AED',
    rating: 4.8,
    reviews: [
      { id: 'r1', user: 'Alice', comment: 'Absolutely stunning views!', rating: 5, date: '2024-05-10' },
      { id: 'r2', user: 'Bob', comment: 'A bit pricey but worth it.', rating: 4, date: '2024-05-12' },
    ],
    location: { lat: 25.1972, lng: 55.2744, address: '1 Sheikh Mohammed bin Rashid Blvd - Downtown Dubai' },
    availability: 'Daily, 8:30 AM - 10:00 PM',
    features: ['Observation Deck', 'High-speed elevators', 'Gift shop'],
    tags: ['skyscraper', 'views', 'iconic'],
  },
  {
    id: '2',
    name: 'Dubai Desert Safari',
    shortDescription: 'Thrilling dune bashing, camel rides, and Bedouin camp.',
    description:
      'Embark on an unforgettable adventure into the Arabian desert. Enjoy exhilarating dune bashing in a 4x4 vehicle, try camel riding, sandboarding, and witness a stunning desert sunset. The experience culminates with a traditional Bedouin camp featuring a BBQ dinner, henna painting, and cultural performances.',
    images: [
      'https://placehold.co/800x600.png?text=Desert+Safari',
      'https://placehold.co/600x400.png?text=Dune+Bashing',
      'https://placehold.co/600x400.png?text=Bedouin+Camp',
    ],
    type: ['adventure', 'desert', 'cultural', 'family'],
    price: 250,
    currency: 'AED',
    rating: 4.7,
    reviews: [
      { id: 'r3', user: 'Charlie', comment: 'So much fun! The BBQ was delicious.', rating: 5, date: '2024-04-20' },
      { id: 'r4', user: 'Diana', comment: 'A true taste of Arabian culture.', rating: 5, date: '2024-04-22' },
    ],
    location: { lat: 25.0750, lng: 55.5900, address: 'Various locations, typically Al Awir Desert' },
    availability: 'Daily, Afternoon to Evening',
    features: ['Dune bashing', 'Camel ride', 'BBQ Dinner', 'Cultural shows'],
    tags: ['desert', 'adventure', 'culture', '4x4'],
  },
  {
    id: '3',
    name: 'The Dubai Mall & Fountain Show',
    shortDescription: 'World-class shopping, dining, and spectacular water show.',
    description:
      'Visit The Dubai Mall, one of the world\'s largest shopping centers, offering an unparalleled retail mix combined with world-class dining, entertainment, and leisure attractions. Don\'t miss the captivating Dubai Fountain show, a choreographed water and light spectacle on Burj Khalifa Lake.',
    images: [
      'https://placehold.co/800x600.png?text=Dubai+Mall',
      'https://placehold.co/600x400.png?text=Dubai+Fountain',
      'https://placehold.co/600x400.png?text=Shopping+Interior',
    ],
    type: ['luxury', 'family', 'relaxation'],
    price: 0, // Entry to mall and fountain show is free, activities priced individually
    currency: 'AED',
    rating: 4.6,
    reviews: [
      { id: 'r5', user: 'Eve', comment: 'Endless shops and the fountain show is magical!', rating: 5, date: '2024-05-01' },
      { id: 'r6', user: 'Frank', comment: 'Can get very crowded, but worth it.', rating: 4, date: '2024-05-05' },
    ],
    location: { lat: 25.1981, lng: 55.2797, address: 'Financial Center Rd - Downtown Dubai' },
    availability: 'Mall: Daily, 10 AM - Midnight; Fountain: Daily, evenings',
    features: ['Shopping', 'Dining', 'Aquarium', 'Ice Rink', 'Cinema'],
    tags: ['shopping', 'entertainment', 'fountain', 'family'],
  },
  {
    id: '4',
    name: 'Jumeirah Beach Relaxation',
    shortDescription: 'Pristine white sand beach with views of Burj Al Arab.',
    description:
      'Relax and unwind at Jumeirah Beach, one of Dubai\'s most popular public beaches. Enjoy the soft white sands, clear turquoise waters, and stunning views of the iconic Burj Al Arab. Perfect for sunbathing, swimming, or a leisurely stroll along the shore.',
    images: [
      'https://placehold.co/800x600.png?text=Jumeirah+Beach',
      'https://placehold.co/600x400.png?text=Burj+Al+Arab+View',
      'https://placehold.co/600x400.png?text=Beach+Relaxation',
    ],
    type: ['relaxation', 'family'],
    price: 0,
    currency: 'AED',
    rating: 4.5,
    reviews: [
      { id: 'r7', user: 'Grace', comment: 'Beautiful beach, very clean.', rating: 5, date: '2024-03-15' },
      { id: 'r8', user: 'Hank', comment: 'Great spot for sunset photos.', rating: 4, date: '2024-03-18' },
    ],
    location: { lat: 25.1926, lng: 55.2300, address: 'Jumeirah St - Jumeirah' },
    availability: 'Accessible 24/7',
    features: ['Public beach', 'Lifeguards', 'Showers', 'Nearby cafes'],
    tags: ['beach', 'relaxation', 'sunbathing', 'swimming'],
  },
  {
    id: '5',
    name: 'Al Fahidi Historical Neighbourhood (Old Dubai)',
    shortDescription: 'Explore traditional Emirati architecture and culture.',
    description:
      'Step back in time at Al Fahidi Historical Neighbourhood, also known as Al Bastakiya. Wander through narrow alleyways, admire traditional windtower houses, visit museums, art galleries, and enjoy a traditional Abra (water taxi) ride across Dubai Creek. This area offers a glimpse into Dubai\'s rich heritage.',
    images: [
      'https://placehold.co/800x600.png?text=Al+Fahidi',
      'https://placehold.co/600x400.png?text=Old+Dubai+Architecture',
      'https://placehold.co/600x400.png?text=Dubai+Creek+Abra',
    ],
    type: ['cultural', 'adventure'],
    price: 5, // Abra ride cost
    currency: 'AED',
    rating: 4.7,
    reviews: [
      { id: 'r9', user: 'Ivy', comment: 'A charming escape from modern Dubai. Loved the atmosphere.', rating: 5, date: '2024-04-10' },
      { id: 'r10', user: 'Jack', comment: 'The Abra ride is a must-do!', rating: 4, date: '2024-04-11' },
    ],
    location: { lat: 25.2637, lng: 55.2993, address: 'Al Fahidi St - Bur Dubai' },
    availability: 'Daily, best visited during daytime',
    features: ['Museums', 'Art galleries', 'Cafes', 'Souks nearby', 'Abra rides'],
    tags: ['history', 'culture', 'old city', 'heritage'],
  },
];

export const getDestinationById = (id: string): Destination | undefined => {
  return MOCK_DESTINATIONS.find(dest => dest.id === id);
};
