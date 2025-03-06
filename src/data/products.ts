export type Color =
  | 'red'
  | 'green'
  | 'blue'
  | 'yellow'
  | 'pink'
  | 'purple'
  | 'turquoise';

export type Product = {
  name: string;
  tags: string;
  imageSrc: string;
  imageAlt: string;
  price: number;
  originalPrice: number;
  category: string;
  colors?: Color[];
};

export const products: Product[] = [
  {
    name: 'Oil Paint Standard',
    tags: 'Williamsburg',
    imageSrc: 'images/product1.webp',
    imageAlt: 'Product 1',
    price: 19.99,
    originalPrice: 24.99,
    category: 'Oil Paints',
    colors: ['red', 'green', 'blue', 'yellow'],
  },
  {
    name: 'Oil Paint Deluxe',
    tags: 'Winsor & Newton',
    imageSrc: 'images/product2.webp',
    imageAlt: 'Winsor & Newton',
    price: 29.99,
    originalPrice: 39.99,
    category: 'Oil Paints',
    colors: ['pink', 'purple'],
  },
  {
    name: 'Oil Paint Premium',
    tags: 'Mont Marte',
    imageSrc: 'images/product3.jpg',
    imageAlt: 'Product 3',
    price: 15.99,
    originalPrice: 19.99,
    category: 'Acrylic Paints',
    colors: ['blue', 'turquoise'],
  },
  {
    name: 'Oil Paint Mono Special',
    tags: 'Williamsburg',
    imageSrc: 'images/product4.jpg',
    imageAlt: 'Product 4',
    price: 39.99,
    originalPrice: 49.99,
    category: 'Oil Paints',
  },
  {
    name: 'Oil Paint Set of 3',
    tags: 'Gamblin',
    imageSrc: 'images/product5.jpg',
    imageAlt: 'Product 1',
    price: 19.99,
    originalPrice: 24.99,
    category: 'Spray Cans',
  },
  {
    name: 'Oil Paint Set of 5',
    tags: 'Cobra',
    imageSrc: 'images/product6.jpg',
    imageAlt: 'Product 2',
    price: 29.99,
    originalPrice: 39.99,
    category: 'Spray Cans',
  },
  {
    name: 'Oil Paint Set of 10',
    tags: 'kingart',
    imageSrc: 'images/product7.jpg',
    imageAlt: 'Product 3',
    price: 15.99,
    originalPrice: 19.99,
    category: 'Water Colors',
  },
  {
    name: 'Oil Paint Set of 18',
    tags: 'Williamsburg',
    imageSrc: 'images/product8.jpg',
    imageAlt: 'Product 4',
    price: 39.99,
    originalPrice: 49.99,
    category: 'Water Colors',
  },
];
