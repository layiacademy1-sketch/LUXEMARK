import { Product } from './types';

export const PRODUCTS: Product[] = [
  // CATEGORY: CHAUSSURES
  {
    id: 'c1',
    name: 'Nike mind X nocta',
    tagline: 'Une silhouette futuriste exclusive.',
    description: 'Une silhouette révolutionnaire unissant design futuriste, confort absolu et finitions haut de gamme pour un style streetwear d’exception sous le label Nocta.',
    price: 60,
    pricePrefix: 'En gros dès 30€ • ',
    category: 'Chaussures',
    image: 'https://image.noelshack.com/fichiers/2026/24/5/1781281100-photo-2026-06-11-16-57-41.jpg',
    gallery: [
      'https://image.noelshack.com/fichiers/2026/24/5/1781281100-photo-2026-06-11-16-57-41.jpg',
      'https://image.noelshack.com/fichiers/2026/24/5/1781281100-photo-2026-06-11-16-57-40-3.jpg',
      'https://image.noelshack.com/fichiers/2026/24/5/1781281100-photo-2026-06-11-16-57-40-2.jpg',
      'https://image.noelshack.com/fichiers/2026/24/5/1781281100-photo-2026-06-11-16-57-40.jpg',
      'https://image.noelshack.com/fichiers/2026/24/5/1781281100-photo-2026-06-11-16-57-39-2.jpg',
      'https://image.noelshack.com/fichiers/2026/24/5/1781281100-photo-2026-06-11-16-57-39.jpg'
    ],
    sizes: ['36', '37', '38', '39', '40', '41', '42', '43', '44', '45', '46'],
    colors: [
      { name: 'Onyx Doré', hex: '#EAB308' },
      { name: 'Noir Pur', hex: '#111827' },
      { name: 'Gris Carbone', hex: '#4B5563' }
    ],
    rating: 4.8,
    reviewsCount: 37,
    features: [
      'Full packaging 🛍️',
      'Semelle retirable 👌',
      'Étiqueté FR 🇫🇷',
      'QRcode valide ✅'
    ],
    isNew: true,
    isPopular: true,
    bulkPricing: [
      { quantity: 1, unitPrice: 60 },
      { quantity: 12, unitPrice: 40 },
      { quantity: 24, unitPrice: 36 },
      { quantity: 48, unitPrice: 30 }
    ],
    reviews: [
      { id: 'r1', user: 'Julien K.', rating: 5, date: '12 Mai 2026', comment: 'Une qualité tout simplement fantastique. Le poids est plume et les détails dorés ressortent magnifiquement sous la lumière.' },
      { id: 'r2', user: 'Sarah M.', rating: 4, date: '28 Avril 2026', comment: 'Très confortable et design futuriste. Livraison express en 24h !' }
    ]
  },
  {
    id: 'c2',
    name: 'Oncloudtilt remix',
    tagline: 'L’élégance ultime de la silhouette urbaine.',
    description: 'Une fusion parfaite de technologie de running brevetée et de design streetwear d’avant-garde. Légère comme un nuage, stylée pour toutes vos aventures urbaines.',
    price: 70,
    pricePrefix: 'En gros dès 33€ • ',
    category: 'Chaussures',
    image: 'https://image.noelshack.com/fichiers/2026/24/5/1781281625-photo-2026-06-11-16-43-52-2.jpg',
    gallery: [
      'https://image.noelshack.com/fichiers/2026/24/5/1781281625-photo-2026-06-11-16-43-52-2.jpg',
      'https://image.noelshack.com/fichiers/2026/24/5/1781281626-photo-2026-06-11-16-43-51-4.jpg',
      'https://image.noelshack.com/fichiers/2026/24/5/1781281625-photo-2026-06-11-16-43-51-3.jpg',
      'https://image.noelshack.com/fichiers/2026/24/5/1781281626-photo-2026-06-11-16-43-50-2.jpg',
      'https://image.noelshack.com/fichiers/2026/24/5/1781281626-photo-2026-06-11-16-43-52.jpg',
      'https://image.noelshack.com/fichiers/2026/24/5/1781281626-photo-2026-06-11-16-43-51-2.jpg',
      'https://image.noelshack.com/fichiers/2026/24/5/1781281626-photo-2026-06-11-16-43-51.jpg',
      'https://image.noelshack.com/fichiers/2026/24/5/1781281626-photo-2026-06-11-16-43-50.jpg',
      'https://image.noelshack.com/fichiers/2026/24/5/1781281626-photo-2026-06-11-16-43-49-3.jpg',
      'https://image.noelshack.com/fichiers/2026/24/5/1781281626-photo-2026-06-11-16-43-49-2.jpg',
      'https://image.noelshack.com/fichiers/2026/24/5/1781281626-photo-2026-06-11-16-43-49.jpg',
      'https://image.noelshack.com/fichiers/2026/24/5/1781281626-photo-2026-06-11-16-43-47.jpg',
      'https://image.noelshack.com/fichiers/2026/24/5/1781281626-photo-2026-06-11-16-43-43.jpg',
      'https://image.noelshack.com/fichiers/2026/24/5/1781281626-photo-2026-06-11-16-43-40.jpg'
    ],
    sizes: ['36', '37', '38', '39', '40', '41', '42', '43', '44', '45', '46'],
    colors: [
      { name: 'Blanc Royal', hex: '#FFFFFF' },
      { name: 'Or Métallique', hex: '#CA8A04' },
      { name: 'Noir Obsidienne', hex: '#000000' }
    ],
    rating: 4.9,
    reviewsCount: 52,
    features: [
      'Full packaging 🛍️',
      'QRcode valide ✅'
    ],
    isPopular: true,
    bulkPricing: [
      { quantity: 1, unitPrice: 70 },
      { quantity: 10, unitPrice: 45 },
      { quantity: 20, unitPrice: 42 },
      { quantity: 30, unitPrice: 40 },
      { quantity: 50, unitPrice: 33 }
    ],
    reviews: [
      { id: 'r3', user: 'Marc-Antoine T.', rating: 5, date: '04 Juin 2026', comment: 'La texture du cuir est somptueuse. C’est du vrai luxe italien. J’attire tous les regards avec !' },
      { id: 'r4', user: 'Amandine G.', rating: 5, date: '19 Mai 2026', comment: 'Très chic, facile à associer avec un pantalon habillé ou un jean streetwear.' }
    ]
  },
  {
    id: 'c3',
    name: 'Claquette Hermès',
    tagline: 'L’élégance décontractée ultime.',
    description: 'Une sandale d’exception signée Hermès, mariant l’excellence du cuir artisanal aux lignes contemporaines épurées pour un confort luxueux et intemporel.',
    price: 70,
    pricePrefix: 'En gros dès 45€ • ',
    category: 'Chaussures',
    image: 'https://image.noelshack.com/fichiers/2026/24/5/1781281796-photo-2026-06-10-17-23-48.jpg',
    gallery: [
      'https://image.noelshack.com/fichiers/2026/24/5/1781281796-photo-2026-06-10-17-23-48.jpg',
      'https://image.noelshack.com/fichiers/2026/24/5/1781281796-photo-2026-06-10-17-23-47.jpg',
      'https://image.noelshack.com/fichiers/2026/24/5/1781281796-photo-2026-06-10-17-23-46-2.jpg',
      'https://image.noelshack.com/fichiers/2026/24/5/1781281796-photo-2026-06-10-17-23-46.jpg',
      'https://image.noelshack.com/fichiers/2026/24/5/1781281796-photo-2026-06-10-17-23-45.jpg'
    ],
    sizes: ['36', '37', '38', '39', '40', '41', '42', '43', '44', '45'],
    colors: [
      { name: 'Gris Tempête', hex: '#6B7280' },
      { name: 'Sable Chaud', hex: '#D97706' },
      { name: 'Noir Minéral', hex: '#1F2937' }
    ],
    rating: 4.7,
    reviewsCount: 24,
    features: [
      'Full packaging 🛍️',
      'Facture 🧾'
    ],
    bulkPricing: [
      { quantity: 1, unitPrice: 70 },
      { quantity: 10, unitPrice: 55 },
      { quantity: 20, unitPrice: 45 }
    ],
    reviews: [
      { id: 'r5', user: 'Thomas P.', rating: 4, date: '02 Juin 2026', comment: 'Idéal pour marcher toute la journée tout en restant parfaitement stylé.' }
    ]
  },

  // CATEGORY: VÊTEMENTS
  {
    id: 'v1',
    name: 'Ensemble loro piana',
    tagline: 'L’excellence du confort en maille.',
    description: 'Un ensemble légendaire conçu dans des matières nobles offrant douceur, confort thermique optimal et un tombé casual chic unique.',
    price: 100,
    pricePrefix: 'En gros dès 55€ • ',
    category: 'Vêtements',
    image: 'https://image.noelshack.com/fichiers/2026/24/5/1781281907-photo-2026-06-11-16-45-56-2.jpg',
    gallery: [
      'https://image.noelshack.com/fichiers/2026/24/5/1781281907-photo-2026-06-11-16-45-56-2.jpg',
      'https://image.noelshack.com/fichiers/2026/24/5/1781281907-photo-2026-06-11-16-45-56.jpg'
    ],
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Noir profond', hex: '#000000' },
      { name: 'Sable d’Égypte', hex: '#EAB308' }
    ],
    rating: 4.9,
    reviewsCount: 89,
    features: [
      'Full packaging 🛍️'
    ],
    isNew: true,
    isPopular: true,
    bulkPricing: [
      { quantity: 1, unitPrice: 100 },
      { quantity: 10, unitPrice: 70 },
      { quantity: 20, unitPrice: 55 }
    ],
    reviews: [
      { id: 'r8', user: 'Karim B.', rating: 5, date: '10 Juin 2026', comment: 'L’épaisseur du sweat est incroyable. Il tient chaud, a un tombé lourd magnifique et résiste parfaitement aux lavages.' },
      { id: 'r9', user: 'Léa D.', rating: 5, date: '01 Juin 2026', comment: 'Le logo brodé en fil doré est juste magnifique. Une pure pépite !' }
    ]
  },
  {
    id: 'v2',
    name: 'Ensemble Prada',
    tagline: 'L’élégance urbaine absolue.',
    description: 'Un ensemble contemporain d’une élégance rare signé Prada, mariant coupes minimalistes structurées et confort absolu pour une silhouette streetwear de haute voltige.',
    price: 90,
    pricePrefix: 'En gros dès 65€ • ',
    category: 'Vêtements',
    image: 'https://image.noelshack.com/fichiers/2026/24/5/1781282040-photo-2026-06-08-18-52-40.jpg',
    gallery: [
      'https://image.noelshack.com/fichiers/2026/24/5/1781282040-photo-2026-06-08-18-52-40.jpg',
      'https://image.noelshack.com/fichiers/2026/24/5/1781282040-photo-2026-06-08-18-52-39.jpg'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Bleu Minuit', hex: '#1E293B' },
      { name: 'Noir Satiné', hex: '#0F172A' }
    ],
    rating: 4.8,
    reviewsCount: 42,
    features: [
      'Full packaging 🛍️'
    ],
    bulkPricing: [
      { quantity: 1, unitPrice: 90 },
      { quantity: 2, unitPrice: 80 },
      { quantity: 10, unitPrice: 65 }
    ],
    reviews: [
      { id: 'r10', user: 'Yassine R.', rating: 5, date: '21 Mai 2026', comment: 'Un classique instantané. Doublure magnifique et zip doré d’une fluidité remarquable.' }
    ]
  },
  {
    id: 'v3',
    name: 'Jacquemus chiquito noeud',
    tagline: 'L’élégance d’un sac d’exception.',
    description: 'Une version sculpturale et romantique du sac emblématique de chez Jacquemus, orné d’une anse noeud originale et confectionné avec soin.',
    price: 90,
    pricePrefix: 'En gros dès 60€ • ',
    category: 'Accessoires',
    image: 'https://image.noelshack.com/fichiers/2026/24/5/1781282186-photo-2026-06-07-14-10-44.jpg',
    gallery: [
      'https://image.noelshack.com/fichiers/2026/24/5/1781282186-photo-2026-06-07-14-10-44.jpg',
      'https://image.noelshack.com/fichiers/2026/24/5/1781282186-photo-2026-06-07-14-10-43.jpg',
      'https://image.noelshack.com/fichiers/2026/24/5/1781282186-photo-2026-06-07-14-10-42.jpg'
    ],
    sizes: ['Taille Unique'],
    colors: [
      { name: 'Rose', hex: '#EC4899' },
      { name: 'Blanc', hex: '#FFFFFF' }
    ],
    rating: 4.9,
    reviewsCount: 28,
    features: [
      'Full packaging 🛍️',
      'Cuir de vache 🐮',
      'Facture 🧾'
    ],
    isNew: true,
    bulkPricing: [
      { quantity: 1, unitPrice: 90 },
      { quantity: 10, unitPrice: 75 },
      { quantity: 20, unitPrice: 60 }
    ],
    reviews: [
      { id: 'r11', user: 'Laura D.', rating: 5, date: '08 Juin 2026', comment: 'Absolument magnifique. La poignée nœud apporte un chic fou !' }
    ]
  },

  // CATEGORY: ACCESSOIRES
  {
    id: 'a1',
    name: 'Maillot PSG Back2Back',
    tagline: 'Célébrez la victoire avec style.',
    description: 'Le maillot officiel de supporters commémorant le titre Back to Back historique. Un design moderne et des matières innovantes pour un confort exceptionnel au terrain comme en ville.',
    price: 35,
    pricePrefix: 'En gros dès 10€ • ',
    category: 'Vêtements',
    image: 'https://image.noelshack.com/fichiers/2026/24/5/1781282464-capture-d-cran-2026-06-12-184048.png',
    gallery: [
      'https://image.noelshack.com/fichiers/2026/24/5/1781282464-capture-d-cran-2026-06-12-184048.png',
      'https://image.noelshack.com/fichiers/2026/24/5/1781282463-photo-2026-06-06-12-40-55.jpg',
      'https://image.noelshack.com/fichiers/2026/24/5/1781282463-photo-2026-06-06-12-40-54.jpg',
      'https://image.noelshack.com/fichiers/2026/24/5/1781282463-photo-2026-06-06-12-40-53.jpg'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Bleu PSG', hex: '#002F6C' },
      { name: 'Rouge Classique', hex: '#DA291C' }
    ],
    rating: 4.9,
    reviewsCount: 34,
    features: [
      'Full packaging 🛍️',
      'QRcode valide ✅'
    ],
    isNew: true,
    isPopular: true,
    bulkPricing: [
      { quantity: 1, unitPrice: 35 },
      { quantity: 15, unitPrice: 15 },
      { quantity: 25, unitPrice: 13 },
      { quantity: 50, unitPrice: 10 }
    ],
    reviews: [
      { id: 'r12', user: 'Romain G.', rating: 5, date: '11 Juin 2026', comment: 'Magnifique maillot ! Les finitions dorées pour le Back2Back sont parfaites.' }
    ]
  },

];
