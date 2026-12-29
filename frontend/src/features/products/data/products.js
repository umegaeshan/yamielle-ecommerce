import bouquet from '../../../assets/images/hero-bouquet.png'

export const products = [
  {
    id: 1,
    name: 'Blush Lily Bouquet',
    slug: 'blush-lily-bouquet',
    category: 'pipe-cleaner-flowers',
    price: 2450,
    stock: 5,
    featured: true,
    image: bouquet,
    description: 'A beautiful handcrafted floral bouquet.',
    personalization: {
    flowerColors: ['Pink', 'Lavender', 'Cream'],
    ribbonColors: ['Burgundy', 'Gold', 'Ivory'],
    giftMessage: true,
},
  },
  {
    id: 2,
    name: 'Sweet Memories Gift',
    slug: 'sweet-memories-gift',
    category: 'bouquets-and-gifts',
    price: 3500,
    stock: 3,
    featured: true,
    image: null,
    description: 'A thoughtfully prepared handmade gift.',
    personalization: {
    ribbonColors: ['Burgundy', 'Gold', 'Ivory'],
    giftMessage: true,
},
  },
  {
    id: 3,
    name: 'Little Love Charm',
    slug: 'little-love-charm',
    category: 'keytags-and-charms',
    price: 650,
    stock: 0,
    featured: true,
    image: null,
    description: 'A charming handmade keepsake.',
  },
]