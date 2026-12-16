import { MongoClient } from 'mongodb';
import dotenv from 'dotenv';

dotenv.config({ path: './kailash-kitchen-backend/.env' });

const PRODUCTS = [
  {
    id: 'normal-coffee-powder',
    name: 'Normal Coffee Powder',
    cat: 'Coffee',
    origin: 'Nuwara Eliya',
    form: 'powder',
    image: '/images/Coffee_powder_in_ceramic_bowl_7c9bd68a.jpg',
    price: 490,
    color: '#3B1A08',
    heat: 1,
    rating: 4.8,
    reviews: 92,
    batch: 'KKH-26-NE01',
    flavorNote: 'Dark-roasted highland beans, bold & full-bodied with a chocolate finish',
    description: 'Grown in the cool misty highlands of Nuwara Eliya, these Arabica beans are hand-picked, sun-dried, and slow-roasted in small batches at KAILASH. Ground fresh to order for maximum aroma and flavour.',
    uses: ['Filter coffee', 'Espresso-style brew', 'Cold brew', 'Coffee-spiced desserts & rubs'],
    storage: 'Store in an airtight container away from light and heat. Best within 3 weeks of opening.',
    inStock: true,
  },
  {
    id: 'sukku-coffee-powder',
    name: 'Sukku Coffee Powder',
    cat: 'Coffee',
    origin: 'Nuwara Eliya',
    form: 'powder',
    image: '/images/Sukku_coffee_powder_and_ingredients_d8481a07.jpg',
    price: 520,
    color: '#2D1810',
    heat: 2,
    rating: 4.7,
    reviews: 78,
    batch: 'KKH-26-NE02',
    flavorNote: 'Roasted coffee with warming dry ginger notes',
    description: 'Premium coffee blend infused with dried ginger powder for enhanced warmth and digestive benefits. Perfect for mornings or evening comfort.',
    uses: ['Traditional filter coffee', 'Spiced coffee shots', 'Morning brew', 'Wellness drinks'],
    storage: 'Store in an airtight container away from light and heat. Best within 3 weeks of opening.',
    inStock: true,
  },
  {
    id: 'masala-coffee-powder',
    name: 'Masala Coffee Powder',
    cat: 'Coffee',
    origin: 'Nuwara Eliya',
    form: 'powder',
    image: '/images/Masala_coffee_powder_in_bowl_28a00888.jpg',
    price: 540,
    color: '#1F0F06',
    heat: 3,
    rating: 4.9,
    reviews: 105,
    batch: 'KKH-26-NE03',
    flavorNote: 'Dark roast with cardamom, cinnamon, and clove spice notes',
    description: 'Artisanal coffee blend combined with our signature masala spices including cardamom, cinnamon, and cloves. A sophisticated warming beverage.',
    uses: ['Masala coffee brew', 'Spiced dessert drinks', 'Premium beverages', 'Ceremonial drinks'],
    storage: 'Store in an airtight container away from light and heat. Best within 3 weeks of opening.',
    inStock: true,
  },
  {
    id: 'chilli-powder',
    name: 'Chilli Powder',
    cat: 'Spices',
    origin: 'Jaffna',
    form: 'powder',
    image: '/images/Chilli_powder_in_bowl_59384765.jpg',
    price: 380,
    color: '#B3261E',
    heat: 4,
    rating: 4.8,
    reviews: 156,
    batch: 'SH-26-JF05',
    flavorNote: 'Sun-dried vibrant crimson heat with smoky depth',
    description: 'Stone-milled from sun-cured northern chilies picked at peak ripeness. Delivers clean, lingering warmth and natural deep-red colour with zero artificial dyes.',
    uses: ['Curries', 'Pol sambol', 'Roasted meat & seafood rubs', 'Devilled dishes'],
    storage: 'Keep sealed in a cool, dark pantry away from steam. Best aroma within 12 months.',
    inStock: true,
  },
  {
    id: 'turmeric-powder-spice',
    name: 'Turmeric Powder',
    cat: 'Spices',
    origin: 'Matale',
    form: 'powder',
    image: '/images/Turmeric_powder_in_ceramic_bowl_7d74480d.jpg',
    price: 420,
    color: '#E0A100',
    heat: 1,
    rating: 4.9,
    reviews: 134,
    batch: 'SH-26-MT12',
    flavorNote: 'High-curcumin golden root, earthy & citrus-warm',
    description: 'Grown in mineral-rich Matale soil, gently cured and cold-ground to preserve essential oils and vivid golden pigment. Premium anti-inflammatory properties.',
    uses: ['Parippu (red lentil dhal)', 'Golden turmeric milk', 'Marinades', 'Yellow rice'],
    storage: 'Store airtight out of direct sunlight to protect natural curcumin vibrancy.',
    inStock: true,
  },
  {
    id: 'curry-masala-powder',
    name: 'Curry Masala Powder',
    cat: 'Masala',
    origin: 'Kandy',
    form: 'blend',
    image: '/images/Curry_powder_and_spices_2cbbe054.jpg',
    price: 450,
    color: '#8A3B1B',
    heat: 3,
    rating: 4.8,
    reviews: 128,
    batch: 'SH-26-KD23',
    flavorNote: 'House-roasted 9-spice finishing blend, warm & balanced',
    description: 'Our signature small-batch roast of Ceylon cinnamon, green cardamom, cloves, cumin, coriander, and black pepper—milled cool for vibrant finishing aroma.',
    uses: ['Finishing curries off-heat', 'Grilled skewers', 'Spiced chickpea bowls', 'Kottu seasoning'],
    storage: 'Best within 9 months; sprinkle near the end of cooking to keep aromatics bright.',
    inStock: true,
  },
  {
    id: 'jaffna-taste-curry-powder',
    name: 'Jaffna Taste Curry Powder',
    cat: 'Masala',
    origin: 'Jaffna',
    form: 'blend',
    image: '/images/Thiriposa_powder_in_ceramic_bowl_520b712b.jpg',
    price: 480,
    color: '#9B2C1E',
    heat: 4,
    rating: 4.7,
    reviews: 112,
    batch: 'SH-26-JF06',
    flavorNote: 'Bold northern blend with aromatic heat and depth',
    description: 'Specially crafted Jaffna-style curry powder with sun-dried chilies, roasted spices, and traditional proportions. Authentic northern Sri Lankan flavour.',
    uses: ['Jaffna curries', 'Fish & seafood dishes', 'Meat preparations', 'Traditional stews'],
    storage: 'Keep sealed in a cool, dark pantry away from steam. Best aroma within 12 months.',
    inStock: true,
  },
  {
    id: 'thiriposa-powder',
    name: 'Pori Arisi Maa (Roasted Rice Flour)',
    cat: 'Masala',
    origin: 'Kandy',
    form: 'blend',
    image: '/images/Curry_powder_and_spices_2cbbe054.jpg',
    price: 390,
    color: '#7A5A3A',
    heat: 2,
    rating: 4.6,
    reviews: 89,
    batch: 'SH-26-KD24',
    flavorNote: 'Mild aromatic blend with subtle citrus notes',
    description: 'Three-spice traditional blend featuring the perfect balance of coriander, cumin, and fenugreek. Ideal for mild curries and everyday cooking.',
    uses: ['Mild curries', 'Vegetable dishes', 'Dhal preparations', 'Rice seasonings'],
    storage: 'Store in an airtight container away from moisture. Best within 10 months.',
    inStock: true,
  },
  {
    id: 'rice-flour',
    name: 'Rice Flour',
    cat: 'Flours',
    origin: 'Kurunegala',
    form: 'flour',
    image: '/images/Rice_flour_in_bowl_8eb74e51.jpg',
    price: 320,
    color: '#E8D5B7',
    heat: 1,
    rating: 4.5,
    reviews: 76,
    batch: 'SH-26-KG01',
    flavorNote: 'Fine, light, naturally sweet rice grain',
    description: 'Stone-ground from premium white rice grains. Pure, fine texture ideal for making string hoppers, appam, and traditional Sri Lankan flour-based dishes.',
    uses: ['String hoppers', 'Appam', 'Rice pancakes', 'Traditional rotis'],
    storage: 'Store in an airtight container in a cool, dry place. Best within 8 months.',
    inStock: true,
  },
  {
    id: 'vadagam-powder',
    name: 'Vadagam',
    cat: 'Powders',
    origin: 'Jaffna',
    form: 'powder',
    image: '/images/Arranging_vadagam_in_ceramic_bowl_fc72753a.jpg',
    price: 350,
    color: '#B8860B',
    heat: 2,
    rating: 4.7,
    reviews: 98,
    batch: 'SH-26-JF07',
    flavorNote: 'Spicy lentil & rice blend with dried herbs',
    description: 'Traditional Jaffna vadagam powder made from roasted lentils, rice, and spices. Perfect for making crispy vadas or adding to curries for extra depth.',
    uses: ['Vada preparation', 'Curry thickener', 'Spice mix base', 'Seasoning blend'],
    storage: 'Keep sealed in a cool, dark pantry. Best aroma and crispness within 6 months.',
    inStock: true,
  },
  {
    id: 'pickles-mixed',
    name: 'Pickles',
    cat: 'Pickles',
    origin: 'Colombo',
    form: 'paste',
    image: '/images/Pickle_jar_with_spices_6b8e3ae6.jpg',
    price: 400,
    color: '#6B4423',
    heat: 3,
    rating: 4.8,
    reviews: 143,
    batch: 'SH-26-CB01',
    flavorNote: 'Tangy, spicy, and aromatic traditional blend',
    description: 'Homemade style mixed vegetable pickle with selected spices, dried chilies, and vinegar. Handcrafted in small batches for authentic taste and quality.',
    uses: ['Side with rice & curry', 'Sandwich spread', 'Appetizer', 'Flavor enhancer'],
    storage: 'Store in a cool place away from direct sunlight. Refrigerate after opening. Best within 6 months.',
    inStock: true,
  },
];

async function seedProducts() {
  const uri = process.env.MONGODB_URI;
  const dbName = process.env.MONGODB_DB || 'kailash_Homade_Product_app';

  if (!uri) {
    console.error('❌ MONGODB_URI not found in .env');
    process.exit(1);
  }

  const client = new MongoClient(uri);

  try {
    await client.connect();
    console.log('✅ Connected to MongoDB');

    const db = client.db(dbName);
    const productsCol = db.collection('products');

    // Clear existing products
    const deleteResult = await productsCol.deleteMany({});
    console.log(`🗑️  Deleted ${deleteResult.deletedCount} existing products`);

    // Insert new products
    const insertResult = await productsCol.insertMany(PRODUCTS);
    console.log(`✅ Successfully inserted ${insertResult.insertedIds.length} products`);

    // Verify
    const count = await productsCol.countDocuments();
    console.log(`📊 Products in database: ${count}`);

    console.log('\n✨ Database seeded successfully!');
  } catch (err) {
    console.error('❌ Error:', err.message);
    process.exit(1);
  } finally {
    await client.close();
  }
}

seedProducts();
