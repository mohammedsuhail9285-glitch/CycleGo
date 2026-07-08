import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectDB from '../config/db.js';
import User from '../models/User.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
import bcrypt from 'bcryptjs';

dotenv.config();

connectDB();

const seedProducts = [
  // Mountain Bikes
  {
    name: 'Hero Sprint Pro Carbon 29T',
    slug: 'hero-sprint-pro-carbon-29t',
    brand: 'Hero',
    category: 'Mountain Bikes',
    description: 'A premium carbon fibre mountain bike designed for rough terrains and professional trails.',
    pricing: { mrp: 25000, price: 19999, discount: 20, emiStartingFrom: 1500 },
    specifications: { frameSize: '19"', wheelSize: '29"', brakeType: 'Dual Disc', frameMaterial: 'Carbon Fibre', gearDetails: '21 Speed Shimano', weight: '14.5 kg', colors: ['Matte Black', 'Neon Green'] },
    assets: { images: ['https://images.unsplash.com/photo-1576435728678-68ce06050e41?q=80&w=2000&auto=format&fit=crop'] },
    inventory: { stockCount: 15 },
    ratings: { average: 4.5, count: 12 },
    questions: []
  },
  {
    name: 'Hercules Roadeo A50',
    slug: 'hercules-roadeo-a50',
    brand: 'Hercules',
    category: 'Mountain Bikes',
    description: 'Aggressive styling with dual suspension for extreme shock absorption.',
    pricing: { mrp: 15000, price: 15000, discount: 0 },
    specifications: { frameSize: '17"', wheelSize: '26"', brakeType: 'Dual Disc', frameMaterial: 'Steel', gearDetails: '21 Speed', weight: '18 kg', colors: ['Red', 'Black'] },
    assets: { images: ['https://images.unsplash.com/photo-1511994298241-608e28f14fde?q=80&w=2000&auto=format&fit=crop'] },
    inventory: { stockCount: 2 }, // Low stock
    ratings: { average: 4.8, count: 45 },
    questions: []
  },
  
  // Road Bikes
  {
    name: 'Trek Domane AL 2',
    slug: 'trek-domane-al-2',
    brand: 'Trek',
    category: 'Road Bikes',
    description: 'The perfect gateway to comfortable road biking. It\'s stable, light, easy to accessorize, and fun to ride.',
    pricing: { mrp: 85000, price: 79999, discount: 5, emiStartingFrom: 5000 },
    specifications: { frameSize: '54cm', wheelSize: '700C', brakeType: 'Caliper', frameMaterial: 'Aluminium', gearDetails: '16 Speed Shimano Claris', weight: '10 kg', colors: ['Gloss Black', 'Trek White'] },
    assets: { images: ['https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?q=80&w=2000&auto=format&fit=crop'] },
    inventory: { stockCount: 5 }, // Low stock threshold
    ratings: { average: 4.7, count: 24 },
    questions: []
  },
  {
    name: 'Giant Contend 3',
    slug: 'giant-contend-3',
    brand: 'Giant',
    category: 'Road Bikes',
    description: 'Smooth, fast and fun. This versatile aluminium road bike has been revamped to give it a well-rounded performance ride quality.',
    pricing: { mrp: 60000, price: 54000, discount: 10 },
    specifications: { frameSize: 'M', wheelSize: '700C', brakeType: 'Caliper', frameMaterial: 'Aluminium', gearDetails: '16 Speed', weight: '9.8 kg', colors: ['Blue', 'Charcoal'] },
    assets: { images: ['https://images.unsplash.com/photo-1511994714008-b6d68af4ce1f?q=80&w=2000&auto=format&fit=crop'] },
    inventory: { stockCount: 12 },
    ratings: { average: 4.6, count: 18 },
    questions: []
  },

  // Hybrid Bikes
  {
    name: 'Firefox Momentum 700C',
    slug: 'firefox-momentum-700c',
    brand: 'Firefox',
    category: 'Hybrid Bikes',
    description: 'Perfect for city commutes and long highway rides. Lightweight aluminium frame.',
    pricing: { mrp: 18500, price: 16200, discount: 12, emiStartingFrom: 1200 },
    specifications: { frameSize: '18"', wheelSize: '700C', brakeType: 'V-Brakes', frameMaterial: 'Aluminium Alloy', gearDetails: '7 Speed Shimano', weight: '13 kg', colors: ['Silver', 'Blue'] },
    assets: { images: ['https://images.unsplash.com/photo-1485965120184-e220f721d03e?q=80&w=2000&auto=format&fit=crop'] },
    inventory: { stockCount: 8 },
    ratings: { average: 4.2, count: 8 },
    questions: []
  },
  {
    name: 'Montra Trance Pro',
    slug: 'montra-trance-pro',
    brand: 'Montra',
    category: 'Hybrid Bikes',
    description: 'The Trance Pro is built for riders who want the speed of a road bike and the comfort of a mountain bike.',
    pricing: { mrp: 22000, price: 18500, discount: 15 },
    specifications: { frameSize: 'M', wheelSize: '700C', brakeType: 'Mechanical Disc', frameMaterial: 'Alloy', gearDetails: '21 Speed', weight: '12.5 kg', colors: ['Matte Grey'] },
    assets: { images: ['https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2000&auto=format&fit=crop'] },
    inventory: { stockCount: 10 },
    ratings: { average: 4.4, count: 32 },
    questions: []
  },

  // City Bikes
  {
    name: 'Mach City iBike',
    slug: 'mach-city-ibike',
    brand: 'Mach City',
    category: 'City Bikes',
    description: 'Explore your city like never before with the Mach City iBike.',
    pricing: { mrp: 12000, price: 10500, discount: 12 },
    specifications: { frameSize: '19"', wheelSize: '26"', brakeType: 'V-Brakes', frameMaterial: 'Steel', gearDetails: 'Single Speed', weight: '14 kg', colors: ['Matte Black'] },
    assets: { images: ['https://images.unsplash.com/photo-1520625983792-66fcddb86d90?q=80&w=2000&auto=format&fit=crop'] },
    inventory: { stockCount: 25 },
    ratings: { average: 4.1, count: 56 },
    questions: []
  },

  // Electric Bikes
  {
    name: 'Hero Lectro C6',
    slug: 'hero-lectro-c6',
    brand: 'Hero',
    category: 'Electric Bikes',
    description: 'Smart electric cycle with a 250W BLDC motor and a range of up to 30 km per charge.',
    pricing: { mrp: 35000, price: 29999, discount: 14, emiStartingFrom: 2000 },
    specifications: { frameSize: '18"', wheelSize: '27.5"', brakeType: 'Disc', frameMaterial: 'Alloy', gearDetails: '7 Speed', weight: '22 kg', colors: ['Electric Blue'] },
    assets: { images: ['https://images.unsplash.com/photo-1558618666-fcd25c85f82e?q=80&w=2000&auto=format&fit=crop'] },
    inventory: { stockCount: 4 }, // Low stock
    ratings: { average: 4.9, count: 88 },
    questions: []
  },
  {
    name: 'Avon E-Mate',
    slug: 'avon-e-mate',
    brand: 'Avon',
    category: 'Electric Bikes',
    description: 'Eco-friendly and efficient electric commuting cycle.',
    pricing: { mrp: 40000, price: 34500, discount: 13 },
    specifications: { frameSize: '18"', wheelSize: '26"', brakeType: 'Disc Brakes', frameMaterial: 'Steel', gearDetails: 'Single Speed', weight: '24 kg', colors: ['Red', 'White'] },
    assets: { images: ['https://images.unsplash.com/photo-1520625983792-66fcddb86d90?q=80&w=2000&auto=format&fit=crop'] }, // Reused image
    inventory: { stockCount: 6 },
    ratings: { average: 4.3, count: 15 },
    questions: []
  },

  // Kids Cycles
  {
    name: 'BSA Champ',
    slug: 'bsa-champ',
    brand: 'BSA',
    category: 'Kids Cycles',
    description: 'Safe, fun and colourful cycle designed specifically for kids.',
    pricing: { mrp: 6500, price: 5500, discount: 15 },
    specifications: { frameSize: '14"', wheelSize: '20"', brakeType: 'Caliper', frameMaterial: 'Steel', gearDetails: 'Single Speed', weight: '10 kg', colors: ['Yellow', 'Blue'] },
    assets: { images: ['https://images.unsplash.com/photo-1565620731-169b546c0c28?q=80&w=2000&auto=format&fit=crop'] },
    inventory: { stockCount: 30 },
    ratings: { average: 4.8, count: 120 },
    questions: []
  },
  
  // Ladies Cycles
  {
    name: 'BSA Ladybird Shine',
    slug: 'bsa-ladybird-shine',
    brand: 'BSA',
    category: 'Ladies Cycles',
    description: 'The classic step-through frame with modern aesthetics and comfortable seating.',
    pricing: { mrp: 8500, price: 6800, discount: 20 }, // High discount
    specifications: { frameSize: '16"', wheelSize: '26"', brakeType: 'Caliper Brakes', frameMaterial: 'Steel', gearDetails: 'Single Speed', weight: '16 kg', colors: ['Pink', 'Purple'] },
    assets: { images: ['https://images.unsplash.com/photo-1623039405147-547794f92e9e?q=80&w=2000&auto=format&fit=crop'] },
    inventory: { stockCount: 15 },
    ratings: { average: 4.9, count: 120 },
    questions: []
  },

  // Accessories
  {
    name: 'Giro Register Helmet',
    slug: 'giro-register-helmet',
    brand: 'Giant', // Using existing brand enum
    category: 'Accessories',
    description: 'The Register helmet combines sleek design and lightweight construction with features that complement your style on the road or trail.',
    pricing: { mrp: 4500, price: 3999, discount: 11 },
    specifications: { colors: ['Matte Black'] },
    assets: { images: ['https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=2000&auto=format&fit=crop'] },
    inventory: { stockCount: 50 },
    ratings: { average: 4.7, count: 230 },
    questions: []
  },
  {
    name: 'Kryptonite Evolution U-Lock',
    slug: 'kryptonite-evolution-u-lock',
    brand: 'Trek', // Using existing brand enum
    category: 'Accessories',
    description: 'High security U-Lock perfect for urban environments and campuses.',
    pricing: { mrp: 5500, price: 4200, discount: 23 }, // Deal of the day candidate
    specifications: { colors: ['Orange/Black'] },
    assets: { images: ['https://images.unsplash.com/photo-1596704149021-f1110e53a3ff?q=80&w=2000&auto=format&fit=crop'] },
    inventory: { stockCount: 20 },
    ratings: { average: 4.9, count: 512 },
    questions: []
  },
  {
    name: 'Lezyne Micro Drive Pro 800XL Front Light',
    slug: 'lezyne-micro-drive-pro-800xl',
    brand: 'Firefox', // Using existing brand enum
    category: 'Accessories',
    description: 'A highly versatile LED cycling light offering up to 800 lumens of output.',
    pricing: { mrp: 6200, price: 4500, discount: 27 }, // High discount
    specifications: { colors: ['Black'] },
    assets: { images: ['https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2000&auto=format&fit=crop'] }, // Reused image
    inventory: { stockCount: 15 },
    ratings: { average: 4.6, count: 89 },
    questions: []
  },
  {
    name: 'CamelBak Podium Water Bottle',
    slug: 'camelbak-podium',
    brand: 'Hero', // Using existing brand enum
    category: 'Accessories',
    description: 'The standard for fast, reliable hydration.',
    pricing: { mrp: 1200, price: 950, discount: 20 },
    specifications: { colors: ['Clear/Black'] },
    assets: { images: ['https://images.unsplash.com/photo-1623039405147-547794f92e9e?q=80&w=2000&auto=format&fit=crop'] }, // Reused image
    inventory: { stockCount: 100 },
    ratings: { average: 4.8, count: 1045 },
    questions: []
  }
];

const importData = async () => {
  try {
    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('admin123', salt);

    const createdUsers = await User.insertMany([
      { name: 'Admin User', email: 'admin@cyclestores.com', password: hashedPassword, role: 'admin' },
      { name: 'Test Customer', email: 'test@example.com', password: hashedPassword, role: 'customer' },
      { name: 'Verified Buyer', email: 'buyer@example.com', password: hashedPassword, role: 'customer' }
    ]);

    const adminUser = createdUsers[0]._id;
    const verifiedBuyer = createdUsers[2]._id;

    const sampleProducts = seedProducts.map((product) => {
      // Add mock Q&A to the first few products
      if (product.slug === 'hero-sprint-pro-carbon-29t' || product.slug === 'trek-domane-al-2') {
         product.questions = [
           {
             user: verifiedBuyer,
             name: 'Verified Buyer',
             question: 'Is this suitable for someone who is 6 feet tall?',
             answer: 'Yes, this frame size is perfectly suitable for heights between 5\'9" and 6\'2".',
             answeredAt: new Date()
           }
         ];
      }

      return { ...product, user: adminUser };
    });

    await Product.insertMany(sampleProducts);

    console.log('Data Imported successfully!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

importData();
