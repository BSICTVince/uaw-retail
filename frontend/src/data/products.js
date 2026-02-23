// Sample product data for UA Worldwide
export const categories = [
  { id: 'hoodies', name: 'Hoodies', slug: 'hoodies' },
  { id: 't-shirts', name: 'T-Shirts', slug: 't-shirts' },
  { id: 'joggers', name: 'Joggers', slug: 'joggers' },
  { id: 'pants', name: 'Pants', slug: 'pants' },
  { id: 'caps', name: 'Caps', slug: 'caps' },
  { id: 'sneakers', name: 'Sneakers', slug: 'sneakers' },
  { id: 'accessories', name: 'Accessories', slug: 'accessories' },
];

export const products = [
  // Hoodies
  {
    id: '1',
    name: 'UA Premium Hoodie V1.0 - Midnight Black',
    price: 149.99,
    category: 'hoodies',
    image: 'https://images.pexels.com/photos/15759705/pexels-photo-15759705.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/15759705/pexels-photo-15759705.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/15759696/pexels-photo-15759696.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    soldOut: false,
    description: 'Premium heavyweight cotton hoodie with embroidered logo. Perfect for streetwear layering.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'White', 'Gray'],
  },
  {
    id: '2',
    name: 'UA Prime F.C.O. Hoodie White',
    price: 159.99,
    category: 'hoodies',
    image: 'https://images.pexels.com/photos/15759696/pexels-photo-15759696.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/15759696/pexels-photo-15759696.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    soldOut: true,
    description: 'Limited edition white hoodie from the F.C.O. collection.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['White'],
  },
  {
    id: '3',
    name: 'F.C.O. Oversized Hoodie Black',
    price: 169.99,
    category: 'hoodies',
    image: 'https://images.pexels.com/photos/9558712/pexels-photo-9558712.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/9558712/pexels-photo-9558712.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    soldOut: true,
    description: 'Oversized fit hoodie with dropped shoulders and extended length.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black'],
  },
  {
    id: '4',
    name: 'UA Prototype Cropped Hoodie',
    price: 139.99,
    category: 'hoodies',
    image: 'https://images.pexels.com/photos/6311392/pexels-photo-6311392.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/6311392/pexels-photo-6311392.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    soldOut: false,
    description: 'Cropped hoodie with raw hem details and oversized fit.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Cream', 'Black'],
  },
  // T-Shirts
  {
    id: '5',
    name: 'UA Core Tee - Essential Black',
    price: 59.99,
    category: 't-shirts',
    image: 'https://images.pexels.com/photos/8217299/pexels-photo-8217299.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/8217299/pexels-photo-8217299.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    soldOut: false,
    description: 'Essential everyday tee with premium cotton construction.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'White', 'Navy'],
  },
  {
    id: '6',
    name: 'UA Graphic Tee - Street Edition',
    price: 69.99,
    category: 't-shirts',
    image: 'https://images.pexels.com/photos/6311387/pexels-photo-6311387.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/6311387/pexels-photo-6311387.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    soldOut: false,
    description: 'Limited edition graphic tee with screen-printed artwork.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['White', 'Black'],
  },
  {
    id: '7',
    name: 'UA Oversized Tee - Cloud White',
    price: 64.99,
    category: 't-shirts',
    image: 'https://images.pexels.com/photos/6311651/pexels-photo-6311651.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/6311651/pexels-photo-6311651.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    soldOut: false,
    description: 'Relaxed oversized fit with dropped shoulders.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['White', 'Cream'],
  },
  // Joggers
  {
    id: '8',
    name: 'UA Tech Joggers - Stealth Black',
    price: 119.99,
    category: 'joggers',
    image: 'https://images.pexels.com/photos/14609477/pexels-photo-14609477.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/14609477/pexels-photo-14609477.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    soldOut: false,
    description: 'Technical joggers with tapered fit and zippered pockets.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'Gray'],
  },
  {
    id: '9',
    name: 'UA Fleece Joggers - Heather Gray',
    price: 99.99,
    category: 'joggers',
    image: 'https://images.pexels.com/photos/5384423/pexels-photo-5384423.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/5384423/pexels-photo-5384423.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    soldOut: false,
    description: 'Comfortable fleece joggers for everyday wear.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Gray', 'Black', 'Navy'],
  },
  // Pants
  {
    id: '10',
    name: 'UA Cargo Pants - Tactical Black',
    price: 139.99,
    category: 'pants',
    image: 'https://images.pexels.com/photos/13769337/pexels-photo-13769337.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/13769337/pexels-photo-13769337.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    soldOut: false,
    description: 'Utility cargo pants with multiple pockets and adjustable fit.',
    sizes: ['28', '30', '32', '34', '36'],
    colors: ['Black', 'Olive', 'Tan'],
  },
  {
    id: '11',
    name: 'UA Relaxed Chinos - Stone',
    price: 109.99,
    category: 'pants',
    image: 'https://images.pexels.com/photos/6764007/pexels-photo-6764007.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/6764007/pexels-photo-6764007.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    soldOut: false,
    description: 'Relaxed fit chinos with clean minimal design.',
    sizes: ['28', '30', '32', '34', '36'],
    colors: ['Stone', 'Black', 'Navy'],
  },
  // Sneakers
  {
    id: '12',
    name: 'UA Runner V1 - Triple Black',
    price: 189.99,
    category: 'sneakers',
    image: 'https://images.pexels.com/photos/6050910/pexels-photo-6050910.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/6050910/pexels-photo-6050910.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    soldOut: false,
    description: 'Technical running shoe with responsive cushioning.',
    sizes: ['7', '8', '9', '10', '11', '12'],
    colors: ['Black'],
  },
  {
    id: '13',
    name: 'UA Classic Low - White/Gum',
    price: 149.99,
    category: 'sneakers',
    image: 'https://images.pexels.com/photos/19090/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/19090/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800',
    ],
    soldOut: true,
    description: 'Classic low-top sneaker with gum sole.',
    sizes: ['7', '8', '9', '10', '11'],
    colors: ['White/Gum'],
  },
  // Caps
  {
    id: '14',
    name: 'UA Logo Cap - Black',
    price: 45.99,
    category: 'caps',
    image: 'https://images.pexels.com/photos/21820211/pexels-photo-21820211.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/21820211/pexels-photo-21820211.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    soldOut: false,
    description: 'Structured cap with embroidered logo.',
    sizes: ['One Size'],
    colors: ['Black', 'White', 'Navy'],
  },
  {
    id: '15',
    name: 'UA Dad Cap - Vintage Wash',
    price: 39.99,
    category: 'caps',
    image: 'https://images.pexels.com/photos/1878821/pexels-photo-1878821.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/1878821/pexels-photo-1878821.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    soldOut: false,
    description: 'Relaxed fit dad cap with vintage wash finish.',
    sizes: ['One Size'],
    colors: ['Washed Black', 'Washed Navy'],
  },
  // Accessories
  {
    id: '16',
    name: 'UA Crossbody Bag - Tactical',
    price: 79.99,
    category: 'accessories',
    image: 'https://images.pexels.com/photos/16109261/pexels-photo-16109261.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/16109261/pexels-photo-16109261.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    soldOut: false,
    description: 'Functional crossbody bag with multiple compartments.',
    sizes: ['One Size'],
    colors: ['Black', 'Olive'],
  },
  {
    id: '17',
    name: 'UA Beanie - Ribbed Black',
    price: 35.99,
    category: 'accessories',
    image: 'https://images.pexels.com/photos/6311475/pexels-photo-6311475.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/6311475/pexels-photo-6311475.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    soldOut: false,
    description: 'Ribbed knit beanie with embroidered logo.',
    sizes: ['One Size'],
    colors: ['Black', 'Gray', 'Navy'],
  },
  {
    id: '18',
    name: 'UA Socks Pack - Essential',
    price: 29.99,
    category: 'accessories',
    image: 'https://images.pexels.com/photos/6311586/pexels-photo-6311586.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/6311586/pexels-photo-6311586.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    soldOut: false,
    description: '3-pack of essential crew socks with logo detailing.',
    sizes: ['S/M', 'L/XL'],
    colors: ['Black', 'White', 'Mixed'],
  },
];

export const getProductById = (id) => {
  return products.find(p => p.id === id);
};

export const getProductsByCategory = (categorySlug) => {
  return products.filter(p => p.category === categorySlug);
};

export const getFeaturedProducts = () => {
  return products.slice(0, 6);
};

export const getCategoryBySlug = (slug) => {
  return categories.find(c => c.slug === slug);
};
