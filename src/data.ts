import { Product } from './types';

export const PRODUCTS: Product[] = [
  // CATEGORY: CHAUSSURES
  {
    id: 'c1',
    name: 'Nike mind X nocta',
    tagline: 'Une silhouette futuriste exclusive.',
    description: 'Une silhouette révolutionnaire unissant design futuriste, confort absolu et finitions haut de gamme pour un style streetwear d’exception sous le label Nocta.',
    price: 75,
    pricePrefix: 'à partir de ',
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
    sizes: ['40', '41', '42', '43', '44', '45'],
    colors: [
      { name: 'Onyx Doré', hex: '#EAB308' },
      { name: 'Noir Pur', hex: '#111827' },
      { name: 'Gris Carbone', hex: '#4B5563' }
    ],
    rating: 4.8,
    reviewsCount: 37,
    features: [
      'Semelle intercalaire en fibre de carbone réactive',
      'Empiècements en daim de nubuck italien cousu main',
      'Détails en finition or brossé résistant aux rayures',
      'Intérieur respirant à mémoire de forme ultra-confort'
    ],
    isNew: true,
    isPopular: true,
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
    price: 85,
    pricePrefix: 'à partir de ',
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
    sizes: ['39', '40', '41', '42', '43', '44'],
    colors: [
      { name: 'Blanc Royal', hex: '#FFFFFF' },
      { name: 'Or Métallique', hex: '#CA8A04' },
      { name: 'Noir Obsidienne', hex: '#000000' }
    ],
    rating: 4.9,
    reviewsCount: 52,
    features: [
      'Cuir de veau pleine fleur sélectionné rigoureusement',
      'Passants de lacets plaqués en laiton poli',
      'Col rembourré pour un maintien cheville royal',
      'Semelle extérieure vulcanisée pour une adhérence optimale'
    ],
    isPopular: true,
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
    price: 85,
    pricePrefix: 'à partir de ',
    category: 'Chaussures',
    image: 'https://image.noelshack.com/fichiers/2026/24/5/1781281796-photo-2026-06-10-17-23-48.jpg',
    gallery: [
      'https://image.noelshack.com/fichiers/2026/24/5/1781281796-photo-2026-06-10-17-23-48.jpg',
      'https://image.noelshack.com/fichiers/2026/24/5/1781281796-photo-2026-06-10-17-23-47.jpg',
      'https://image.noelshack.com/fichiers/2026/24/5/1781281796-photo-2026-06-10-17-23-46-2.jpg',
      'https://image.noelshack.com/fichiers/2026/24/5/1781281796-photo-2026-06-10-17-23-46.jpg',
      'https://image.noelshack.com/fichiers/2026/24/5/1781281796-photo-2026-06-10-17-23-45.jpg'
    ],
    sizes: ['41', '42', '43', '44', '45'],
    colors: [
      { name: 'Gris Tempête', hex: '#6B7280' },
      { name: 'Sable Chaud', hex: '#D97706' },
      { name: 'Noir Minéral', hex: '#1F2937' }
    ],
    rating: 4.7,
    reviewsCount: 24,
    features: [
      'Mesh technique recyclé stretch et ultra-respirant',
      'Empiècements d’amorti LuxFoam breveté amortissant',
      'Lacets ronds cirés avec embouts métalliques gravés Luxemark',
      'Détails réfléchissants dorés haute visibilité'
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
    price: 115,
    pricePrefix: 'à partir de ',
    category: 'Vêtements',
    image: 'https://image.noelshack.com/fichiers/2026/24/5/1781281907-photo-2026-06-11-16-45-56-2.jpg',
    gallery: [
      'https://image.noelshack.com/fichiers/2026/24/5/1781281907-photo-2026-06-11-16-45-56-2.jpg',
      'https://image.noelshack.com/fichiers/2026/24/5/1781281907-photo-2026-06-11-16-45-56.jpg'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Noir profond', hex: '#000000' },
      { name: 'Sable d’Égypte', hex: '#EAB308' }
    ],
    rating: 4.9,
    reviewsCount: 89,
    features: [
      '100% Coton peigné biologique lourd (500 GSM)',
      'Broderie artisanale LUXEMARK or brossé au coeur',
      'Poche kangourou invisible intégrée dans la couture latérale',
      'Capuche double épaisseur sans cordon pour une esthétique épurée'
    ],
    isNew: true,
    isPopular: true,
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
    price: 110,
    pricePrefix: 'à partir de ',
    category: 'Vêtements',
    image: 'https://image.noelshack.com/fichiers/2026/24/5/1781282040-photo-2026-06-08-18-52-40.jpg',
    gallery: [
      'https://image.noelshack.com/fichiers/2026/24/5/1781282040-photo-2026-06-08-18-52-40.jpg',
      'https://image.noelshack.com/fichiers/2026/24/5/1781282040-photo-2026-06-08-18-52-39.jpg'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Bleu Minuit', hex: '#1E293B' },
      { name: 'Noir Satiné', hex: '#0F172A' }
    ],
    rating: 4.8,
    reviewsCount: 42,
    features: [
      'Satin de nylon japonais hydrofuge haut de gamme',
      'Fermeture zippée dorée YKK à double curseur gravé',
      'Doublure intérieure contrastée orange précieux matelassée',
      'Poches zippées plaquées et poche utilitaire sur la manche'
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
    price: 110,
    pricePrefix: 'à partir de ',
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
      'Anse rigide avec rabat à fermoir aimanté extensible',
      'Bandoulière amovible et ajustable en cuir fin',
      'Signature lettrage en métal doré Jacquemus sur le devant',
      'Confectionné en cuir de veau lisse d’une qualité luxueuse'
    ],
    isNew: true,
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
    price: 45,
    pricePrefix: 'à partir de ',
    category: 'Vêtements',
    image: 'https://image.noelshack.com/fichiers/2026/24/5/1781282464-capture-d-cran-2026-06-12-184048.png',
    gallery: [
      'https://image.noelshack.com/fichiers/2026/24/5/1781282464-capture-d-cran-2026-06-12-184048.png',
      'https://image.noelshack.com/fichiers/2026/24/5/1781282463-photo-2026-06-06-12-40-55.jpg',
      'https://image.noelshack.com/fichiers/2026/24/5/1781282463-photo-2026-06-06-12-40-54.jpg',
      'https://image.noelshack.com/fichiers/2026/24/5/1781282463-photo-2026-06-06-12-40-53.jpg'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Bleu PSG', hex: '#002F6C' },
      { name: 'Rouge Classique', hex: '#DA291C' }
    ],
    rating: 4.9,
    reviewsCount: 34,
    features: [
      'Technologie de tissu respirante et anti-transpiration évacuant la chaleur',
      'Écusson brodé de haute précision du Paris Saint-Germain',
      'Détails exclusifs dorés en hommage à la série de victoires Back2Back',
      'Coupe ajustée moderne offrant une liberté de mouvement maximale'
    ],
    isNew: true,
    isPopular: true,
    reviews: [
      { id: 'r12', user: 'Romain G.', rating: 5, date: '11 Juin 2026', comment: 'Magnifique maillot ! Les finitions dorées pour le Back2Back sont parfaites.' }
    ]
  },
  {
    id: 'a2',
    name: 'Sac de Voyage Eclipse',
    tagline: 'Le compagnon de vos escales prestigieuses.',
    description: 'Un sac de sport et voyage spacieux, façonné manuellement en cuir de veau grainé noir de jais. Équipé de boucles et fermoirs robustes en laiton plaqué or brossé.',
    price: 340,
    category: 'Accessoires',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=800',
    gallery: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=800'
    ],
    sizes: ['Taille Unique (45L)'],
    colors: [
      { name: 'Noir Grainé & Or', hex: '#EAB308' },
      { name: 'Chocolat Royal', hex: '#78350F' }
    ],
    rating: 4.8,
    reviewsCount: 33,
    features: [
      'Cuir de vachette italien grainé de 1.8mm d’épaisseur',
      'Fermoirs et mousquetons dorés massifs résistants haute pression',
      'Bandoulière amovible rembourrée pour un port confortable',
      'Compartiment doublé en velours de nylon noir avec poches secrètes'
    ],
    reviews: [
      { id: 'r14', user: 'Damien F.', rating: 5, date: '14 Mai 2026', comment: 'La taille de 45 litres est optimale pour un weekend. Le cuir sent divinement bon.' }
    ]
  },
  {
    id: 'a3',
    name: 'Lunettes Hexa Pilot Gold Edition',
    tagline: 'Une vision sculptée dans le titane précieux.',
    description: 'Lunettes de soleil emblématiques de la marque avec monture hexagonale d’une grande légèreté sculptée en titane précieux et verres fumés haute définition à traitement d’or réfléchissant.',
    price: 160,
    oldPrice: 195,
    category: 'Accessoires',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=800',
    gallery: [
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=800'
    ],
    sizes: ['Taille Unique (Unisexe)'],
    colors: [
      { name: 'Or Champagne', hex: '#F59E0B' },
      { name: 'Gris Métallique', hex: '#9CA3AF' }
    ],
    rating: 4.6,
    reviewsCount: 19,
    features: [
      'Montre hexagonale ultra fine façonnée en Titane de grade 5',
      'Verres minéraux polarisés indice 3 avec filtres UVA/UVB à 100%',
      'Embouts de branches d’oreilles incurvés lisses pour un confort longue durée',
      'Inserts métalliques dorés discrets LUXEMARK sur les charnières'
    ],
    reviews: [
      { id: 'r15', user: 'Stéphane J.', rating: 5, date: '18 Mai 2026', comment: 'Lunettes légères de grande classe. Les reflets or sur le bord sont subtils et très bien exécutés.' }
    ]
  }
];
