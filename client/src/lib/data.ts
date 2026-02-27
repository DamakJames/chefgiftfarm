
export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  weight: string;
  description: string;
  benefits?: string[];
  ingredients?: string[];
  image: string;
  images?: string[];
  featured?: boolean;
  isGroupBuy?: boolean;
  minGroupParticipants?: number;
  currentParticipants?: number;
  isPromo?: boolean;
  promoLabel?: string;
}

export interface GroupBuyPackage {
  id: string;
  name: string;
  totalPrice: number;
  members: number;
  splitPrice: number;
  months: number;
  monthlyPayment: number;
  groupType: string;
}

export const groupBuyPackages: GroupBuyPackage[] = [
  { id: 'sapphire', name: 'Sapphire Group', totalPrice: 300000, members: 3, splitPrice: 100000, months: 10, monthlyPayment: 10000, groupType: 'SAPPHIRE' },
  { id: 'ruby', name: 'Ruby Group', totalPrice: 300000, members: 2, splitPrice: 150000, months: 10, monthlyPayment: 15000, groupType: 'RUBY' },
  { id: 'emerald', name: 'Emerald Group', totalPrice: 400000, members: 2, splitPrice: 200000, months: 10, monthlyPayment: 20000, groupType: 'EMERALD' },
  { id: 'bronze', name: 'Bronze Group', totalPrice: 500000, members: 5, splitPrice: 100000, months: 10, monthlyPayment: 10000, groupType: 'BRONZE' },
  { id: 'silver', name: 'Silver Group', totalPrice: 1000000, members: 10, splitPrice: 100000, months: 10, monthlyPayment: 10000, groupType: 'SILVER' },
  { id: 'diamond', name: 'Diamond Group', totalPrice: 750000, members: 5, splitPrice: 150000, months: 10, monthlyPayment: 15000, groupType: 'DIAMOND' },
  { id: 'gold', name: 'Gold Group', totalPrice: 1000000, members: 5, splitPrice: 200000, months: 10, monthlyPayment: 20000, groupType: 'GOLD' },
];

export const categories = [
  { id: 'livestock', name: 'Livestock', image: '/images/cat-livestock.png' },
  { id: 'poultry', name: 'Poultry', image: '/images/cat-poultry.png' },
  { id: 'grains', name: 'Grains', image: '/images/cat-grains.png' },
  { id: 'vegetables', name: 'Vegetables', image: '/images/cat-vegetables.png' },
  { id: 'fruits', name: 'Fruits', image: '/images/cat-fruits.png' },
  { id: 'frozen-meat', name: 'Frozen Meat', image: '/images/cat-meat.png' },
  { id: 'promo', name: 'Mega Promo', image: '/images/cat-meat.png' },
];

export const products: Product[] = [
  // LIVESTOCK - COWS
  { 
    id: 'cow-live-small', 
    name: 'Live Cow (Small)', 
    category: 'livestock', 
    price: 550000, 
    weight: 'Small', 
    description: 'Healthy, grass-fed small cow reared in local Nigerian farms. Perfect for small family celebrations or retail processing.', 
    benefits: ['Rich in protein', 'Locally reared', 'Organic feeding'],
    ingredients: ['100% Live Cattle'],
    image: '/images/cat-livestock.png', 
    images: ['/images/cat-livestock.png', '/images/cat-meat.png'],
    featured: true 
  },
  { 
    id: 'cow-live-medium', 
    name: 'Live Cow (Medium)', 
    category: 'livestock', 
    price: 825000, 
    weight: 'Medium', 
    description: 'Sturdy medium-sized cow with excellent meat yield. Hand-picked for quality and health.', 
    benefits: ['High meat-to-bone ratio', 'Healthy fat content', 'Superior taste'],
    ingredients: ['100% Live Cattle'],
    image: '/images/cat-livestock.png', 
    images: ['/images/cat-livestock.png', '/images/cat-meat.png'],
    featured: true 
  },
  { 
    id: 'cow-live-large', 
    name: 'Live Cow (Large)', 
    category: 'livestock', 
    price: 1150000, 
    weight: 'Large', 
    description: 'Premium large cow, ideal for major events like weddings and large gatherings. Guaranteed health and vigor.', 
    benefits: ['Maximum yield', 'Elite quality', 'Perfect for big events'],
    ingredients: ['100% Live Cattle'],
    image: '/images/cat-livestock.png', 
    images: ['/images/cat-livestock.png', '/images/cat-meat.png'],
    featured: true 
  },
  { 
    id: 'cow-half-processed', 
    name: 'Half Cow (Processed)', 
    category: 'livestock', 
    price: 190000, 
    weight: 'Half Cow', 
    description: 'Freshly slaughtered and hygienically processed half cow. Cut into manageable portions and ready for your freezer.', 
    benefits: ['Convenient packaging', 'Save time on processing', 'Very cost effective'],
    ingredients: ['Fresh Beef'],
    image: '/images/cat-meat.png', 
    images: ['/images/cat-meat.png', '/images/cat-livestock.png'],
    featured: true 
  },
  
  // LIVESTOCK - RAMS
  { 
    id: 'ram-small', 
    name: 'Ram (Small)', 
    category: 'livestock', 
    price: 65000, 
    weight: 'Small', 
    description: 'Young, healthy ram with tender meat. Reared with care in Northern Nigeria.', 
    benefits: ['Tender meat', 'Affordable celebration option'],
    ingredients: ['100% Live Ram'],
    image: '/images/cat-livestock.png', 
    featured: true 
  },

  // VEGETABLES
  { 
    id: 'tomatoes-custard', 
    name: 'Tomatoes (6 custard rubber)', 
    category: 'vegetables', 
    price: 10000, 
    weight: 'Wholesale', 
    description: 'Fresh, firm, and red tomatoes sourced directly from Jos farms. High juice content and excellent flavor.', 
    benefits: ['Rich in Lycopene', 'Essential for stews', 'Very fresh'],
    ingredients: ['Fresh Red Tomatoes'],
    image: '/images/cat-vegetables.png', 
    featured: true 
  },

  // GRAINS
  { 
    id: 'corn-50kg', 
    name: 'Yellow Corn (50kg)', 
    category: 'grains', 
    price: 31500, 
    weight: '50kg bag', 
    description: 'Sun-dried premium yellow corn. Cleaned and free from stones or debris.', 
    benefits: ['Energy booster', 'Versatile use', 'Long shelf life'],
    ingredients: ['100% Dry Yellow Corn'],
    image: '/images/cat-grains.png', 
    featured: true 
  },

  // PROMO PACKAGES
  { 
    id: 'promo-1', 
    name: '1st Package: Ram + 10kg Rice', 
    category: 'promo', 
    price: 160000, 
    weight: 'Package', 
    description: 'Ultimate value package! Purchase a large healthy ram and receive a complimentary 10kg bag of premium parboiled rice.', 
    benefits: ['Complete meal solution', 'Significant savings', 'Free delivery inclusion'],
    ingredients: ['1x Large Ram', '1x 10kg Rice Bag'],
    image: '/images/cat-livestock.png', 
    isPromo: true, 
    promoLabel: 'BEST VALUE', 
    featured: true 
  },
  // ADDING BACK MISSING PRODUCTS
  { id: 'ram-medium', name: 'Ram (Medium)', category: 'livestock', price: 115000, weight: 'Medium', description: 'Healthy ram (Range: ₦90k-₦140k). Locally reared and well-fed.', image: '/images/cat-livestock.png', featured: true },
  { id: 'ram-large', name: 'Ram (Large)', category: 'livestock', price: 185000, weight: 'Large', description: 'Healthy ram (Range: ₦150k-₦220k). Ideal for big celebrations.', image: '/images/cat-livestock.png', featured: true },
  { id: 'goat-small', name: 'Goat (Small)', category: 'livestock', price: 32500, weight: 'Small', description: 'Healthy goat (Range: ₦25k-₦40k). Tender meat.', image: '/images/cat-livestock.png', featured: true },
  { id: 'goat-medium', name: 'Goat (Medium)', category: 'livestock', price: 55000, weight: 'Medium', description: 'Healthy goat (Range: ₦45k-₦65k). Perfect for family meals.', image: '/images/cat-livestock.png', featured: true },
  { id: 'goat-large', name: 'Goat (Large)', category: 'livestock', price: 80000, weight: 'Large', description: 'Healthy goat (Range: ₦70k-₦90k). Great value.', image: '/images/cat-livestock.png', featured: true },
  { id: 'chicken-live', name: 'Live Chicken', category: 'poultry', price: 4750, weight: 'per bird', description: 'Live farm chicken (Range: ₦3.5k-₦6k). Fresh and healthy.', image: '/images/cat-poultry.png', featured: true },
  { id: 'chicken-dressed', name: 'Dressed Chicken', category: 'poultry', price: 6500, weight: 'per bird', description: 'Hygienically dressed chicken (Range: ₦5.5k-₦7.5k).', image: '/images/cat-poultry.png', featured: true },
  { id: 'turkey-live', name: 'Live Turkey', category: 'poultry', price: 24000, weight: 'per bird', description: 'Large healthy turkey (Range: ₦18k-₦30k).', image: '/images/cat-poultry.png', featured: true },
  { id: 'guinea-fowl', name: 'Live Guinea Fowl', category: 'poultry', price: 6500, weight: 'per bird', description: 'Fresh guinea fowl (Range: ₦5k-₦8k).', image: '/images/cat-poultry.png', featured: true },
  { id: 'corn-25kg', name: 'Yellow Corn (25kg)', category: 'grains', price: 16250, weight: '25kg bag', description: 'Dry yellow corn (Range: ₦14.5k-₦18k).', image: '/images/cat-grains.png', featured: true },
  { id: 'tatashe-bag', name: 'Tatashe (Bag)', category: 'vegetables', price: 40000, weight: 'Bag', description: 'Large bag of Tatashe peppers.', image: '/images/cat-vegetables.png', featured: true },
  { id: 'shombo-bag', name: 'Shombo (Bag)', category: 'vegetables', price: 28000, weight: 'Bag', description: 'Large bag of Shombo peppers.', image: '/images/cat-vegetables.png', featured: true },
  { id: 'miango-pepper', name: 'Miango Pepper (Bag)', category: 'vegetables', price: 25000, weight: 'Bag', description: 'Fresh Miango peppers wholesale.', image: '/images/cat-vegetables.png', featured: true },
  { id: 'cucumber-bag', name: 'Cucumber (Bag)', category: 'vegetables', price: 30000, weight: 'Bag', description: 'Full bag of fresh cucumbers.', image: '/images/cat-vegetables.png', featured: true },
  { id: 'irish-potato-bag', name: 'Irish Potato Bag', category: 'vegetables', price: 80000, weight: 'Bag', description: 'Wholesale bag of Jos Irish potatoes.', image: '/images/cat-vegetables.png', featured: true },
  { id: 'strawberries-carton', name: 'Strawberries (Carton)', category: 'fruits', price: 20000, weight: '1 Carton', description: 'Fresh farm strawberries.', image: '/images/cat-fruits.png', featured: true },
  { id: 'grapes-1kg', name: 'Grapes (1kg)', category: 'fruits', price: 6000, weight: '1kg', description: 'Sweet fresh grapes.', image: '/images/cat-fruits.png', featured: true },
  { id: 'apple-carton', name: 'Apple (100 pcs)', category: 'fruits', price: 70000, weight: 'Carton', description: 'Full carton of sweet apples.', image: '/images/cat-fruits.png', featured: true },
  { id: 'sweet-apple', name: 'Sweet Apple (Each)', category: 'fruits', price: 600, weight: '1 pc', description: 'Premium sweet apple.', image: '/images/cat-fruits.png', featured: true },
  { id: 'beef-kg', name: 'Frozen Beef', category: 'frozen-meat', price: 4250, weight: 'per kg', description: 'Frozen beef (Range: ₦3.5k-₦5k).', image: '/images/cat-meat.png', featured: true },
  { id: 'goat-meat-kg', name: 'Frozen Goat Meat', category: 'frozen-meat', price: 5500, weight: 'per kg', description: 'Frozen goat meat (Range: ₦4.5k-₦6.5k).', image: '/images/cat-meat.png', featured: true },
  { id: 'meat-pack-mixed', name: 'Mixed Frozen Meat Pack', category: 'frozen-meat', price: 60000, weight: 'Mixed Pack', description: 'Value pack (Range: ₦20k-₦100k).', image: '/images/cat-meat.png', featured: true },
  { id: 'promo-2', name: '2nd Package: Ram + Poultry Combo', category: 'promo', price: 200000, weight: 'Package', description: 'Buy a Ram of ₦200k and get 1 Free Chicken and A Guinea Fowl.', image: '/images/cat-livestock.png', isPromo: true, featured: true },
  { id: 'promo-3', name: '3rd Package: Ram + Turkey', category: 'promo', price: 250000, weight: 'Package', description: 'Buy A Ram of ₦250k and get 1 free Turkey.', image: '/images/cat-livestock.png', isPromo: true, featured: true },
  { id: 'promo-4', name: '4th Package: Ram + Baby Goat', category: 'promo', price: 350000, weight: 'Package', description: 'Buy a Ram of ₦350k and get A Free Baby Goat.', image: '/images/cat-livestock.png', isPromo: true, featured: true },
  { id: 'promo-5', name: '5th Package: Camel + Baby Cow', category: 'promo', price: 1200000, weight: 'Package', description: 'Buy a Camel of ₦1.2m and get A Free Baby Cow.', image: '/images/cat-livestock.png', isPromo: true, featured: true }
];

export const blogPosts = [
  { id: '1', title: 'Wholesale vs Retail: Why Buying Bags Saves Money', excerpt: 'Check out our new wholesale price list and see how much you can save.', content: 'Buying in bulk is one of the best ways to manage your kitchen budget. At Chef Gift Farms, we offer wholesale prices for grains, vegetables, and livestock. When you buy a bag of corn or a whole cow, the cost per unit drops significantly compared to buying in small measures.', date: 'Jan 27, 2026', author: 'Chef Gift', image: '/images/hero-farm.png' },
  { id: '2', title: 'The Health Benefits of Farm-Fresh Livestock', excerpt: 'Know what goes into your body. Why farm-reared livestock is superior.', content: 'Our livestock are raised in healthy environments with organic feed. This ensures that the meat you consume is free from harmful chemicals and high in nutritional value.', date: 'Feb 5, 2026', author: 'Chef Gift', image: '/images/cat-livestock.png' },
  { id: '3', title: 'Mega Promo: Best Value for Your Money', excerpt: 'Our latest promo packages explained. Get free rice, chickens, and more.', content: 'We believe in giving back to our customers. Our current Mega Promo features packages that include free items like 10kg bags of rice, chickens, and even baby goats when you purchase specific livestock.', date: 'Feb 10, 2026', author: 'Chef Gift', image: '/images/cat-meat.png' }
];
