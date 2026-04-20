require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

const products = [
  {
    title: 'Elite Hoodie',
    category: 'Hoodie',
    price: '₹9,999',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=500',
    desc: 'Premium heavyweight hoodie crafted from 400GSM French terry cotton. Features a kangaroo pocket, adjustable drawstring, and ribbed cuffs for a streetwear-ready silhouette.',
    isFavorite: false,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['#1C1B1F', '#FFFFFF', '#EF4444'],
    rating: 4.8,
    reviewCount: 124,
  },
  {
    title: 'Crimson Wave',
    category: 'Hoodie',
    price: '₹7,499',
    image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=500',
    desc: 'Minimal streetwear hoodie designed for everyday comfort. Soft-touch fleece interior paired with a clean logo embroidery on the chest.',
    isFavorite: false,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['#DC2626', '#1C1B1F', '#6B7280'],
    rating: 4.5,
    reviewCount: 89,
  },
  {
    title: 'Vault Signature',
    category: 'Hoodie',
    price: '₹8,995',
    image: 'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?q=80&w=500',
    desc: 'Signature streetwear piece with a premium cotton blend. Oversized fit with dropped shoulders and a bold embroidered vault logo.',
    isFavorite: false,
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: ['#FFFFFF', '#1C1B1F', '#F59E0B'],
    rating: 4.9,
    reviewCount: 201,
  },
  {
    title: 'Minimalist Cap',
    category: 'Face Cap',
    price: '₹2,499',
    image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=500',
    desc: 'Classic adjustable cap featuring a sleek logo, ideal for adding a touch of flair to any outfit. 6-panel structured crown with a pre-curved brim.',
    isFavorite: false,
    sizes: ['One Size'],
    colors: ['#1C1B1F', '#FFFFFF', '#6B7280'],
    rating: 4.3,
    reviewCount: 56,
  },
  {
    title: 'Urban Runner',
    category: 'Sneaker',
    price: '₹12,999',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=500',
    desc: 'Lightweight performance sneaker with a breathable mesh upper and cushioned EVA sole. Built for the streets, ready for anything.',
    isFavorite: false,
    sizes: ['7', '8', '9', '10', '11'],
    colors: ['#FFFFFF', '#1C1B1F', '#3B82F6'],
    rating: 4.7,
    reviewCount: 312,
  },
  {
    title: 'Shadow Flex',
    category: 'Sneaker',
    price: '₹10,499',
    image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=500',
    desc: 'Bold low-top sneaker with a premium leather-look upper and chunky rubber outsole for maximum grip and style on every surface.',
    isFavorite: false,
    sizes: ['6', '7', '8', '9', '10', '11'],
    colors: ['#1C1B1F', '#EF4444', '#F5F5F5'],
    rating: 4.6,
    reviewCount: 178,
  },
  {
    title: 'Street Visor',
    category: 'Face Cap',
    price: '₹1,999',
    image: 'https://images.unsplash.com/photo-1556306535-0f09a537f0a3?q=80&w=500',
    desc: 'Wide-brim visor cap made from washed cotton twill. Unstructured low-profile fit with a metal buckle closure for a relaxed, vintage look.',
    isFavorite: false,
    sizes: ['One Size'],
    colors: ['#D97706', '#1C1B1F', '#FFFFFF'],
    rating: 4.2,
    reviewCount: 34,
  },
  {
    title: 'Frost Pullover',
    category: 'Hoodie',
    price: '₹6,999',
    image: 'https://images.unsplash.com/photo-1509942774463-acf339cf87d5?q=80&w=500',
    desc: 'Ultra-soft fleece pullover hoodie with a relaxed fit. Perfect for layering in cold weather. Features a spacious front pocket and a cozy lined hood.',
    isFavorite: false,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['#BFDBFE', '#FFFFFF', '#1C1B1F'],
    rating: 4.4,
    reviewCount: 67,
  },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅  Connected to MongoDB');

    // Clear existing products
    await Product.deleteMany({});
    console.log('🗑️   Cleared existing products');

    // Insert new products
    const inserted = await Product.insertMany(products);
    console.log(`🌱  Successfully seeded ${inserted.length} products`);

    mongoose.connection.close();
    console.log('🔌  Database connection closed');
  } catch (error) {
    console.error('❌  Seeding failed:', error.message);
    process.exit(1);
  }
}

seed();
