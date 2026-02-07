export interface Product {
  id: string
  name: string
  category: string
  price: number
  description: string
  image: string
  inStock: boolean
  featured?: boolean
}

export interface Order {
  id: string
  customerName: string
  email: string
  phone: string
  items: OrderItem[]
  totalAmount: number
  status: 'pending' | 'confirmed' | 'paid' | 'shipped'
  paymentLink?: string
  createdAt: string
}

export interface OrderItem {
  productId: string
  productName: string
  quantity: number
  price: number
}

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Premium Whey Protein',
    category: 'Protein',
    price: 2499,
    description: 'High-quality whey protein isolate with 25g of protein per serving. Perfect for post-workout recovery.',
    image: '/products/protein.jpg',
    inStock: true,
    featured: true,
  },
  {
    id: '2',
    name: 'Creatine Monohydrate',
    category: 'Supplements',
    price: 999,
    description: 'Pure creatine monohydrate powder. Supports muscle strength and power output.',
    image: '/products/creatine.jpg',
    inStock: true,
    featured: true,
  },
  {
    id: '3',
    name: 'BCAA Complex',
    category: 'Amino Acids',
    price: 1499,
    description: 'Branched-chain amino acids in optimal ratios. Reduces muscle breakdown during intense training.',
    image: '/products/bcaa.jpg',
    inStock: true,
    featured: false,
  },
  {
    id: '4',
    name: 'Pre-Workout Energy',
    category: 'Pre-Workout',
    price: 1799,
    description: 'Explosive energy and focus formula. Contains caffeine, beta-alanine, and citrulline malate.',
    image: '/products/preworkout.jpg',
    inStock: true,
    featured: true,
  },
  {
    id: '5',
    name: 'Omega-3 Fish Oil',
    category: 'Vitamins',
    price: 899,
    description: 'Premium fish oil supplement with EPA and DHA. Supports heart and joint health.',
    image: '/products/omega3.jpg',
    inStock: true,
    featured: false,
  },
  {
    id: '6',
    name: 'Multivitamin & Mineral',
    category: 'Vitamins',
    price: 1299,
    description: 'Complete daily multivitamin with essential minerals. Fills nutritional gaps in your diet.',
    image: '/products/multivitamin.jpg',
    inStock: true,
    featured: false,
  },
  {
    id: '7',
    name: 'Mass Gainer',
    category: 'Protein',
    price: 3499,
    description: 'High-calorie mass building formula with 50g protein and 100g carbs per serving.',
    image: '/products/massgainer.jpg',
    inStock: true,
    featured: false,
  },
  {
    id: '8',
    name: 'Casein Protein',
    category: 'Protein',
    price: 2199,
    description: 'Slow-digesting casein protein. Ideal for nighttime consumption to support overnight muscle growth.',
    image: '/products/casein.jpg',
    inStock: false,
    featured: false,
  },
]

export const categories = Array.from(new Set(mockProducts.map(p => p.category)))

export const mockOrders: Order[] = [
  {
    id: 'ORD-001',
    customerName: 'Arjun Patel',
    email: 'arjun@example.com',
    phone: '+91-9876543210',
    items: [
      { productId: '1', productName: 'Premium Whey Protein', quantity: 2, price: 2499 },
      { productId: '2', productName: 'Creatine Monohydrate', quantity: 1, price: 999 },
    ],
    totalAmount: 5997,
    status: 'confirmed',
    paymentLink: 'https://payment.link/ORD-001',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
]
