// Kailash Kitchen catalog, Sri Lankan origins, recipes, and delivery rules.
// Prices are in Sri Lankan rupees (LKR).

export const FREE_DELIVERY_THRESHOLD = 3500;

export const DELIVERY_ZONES = [
  { id: 'colombo', label: 'Colombo & Suburbs (1–2 days)', fee: 350 },
  { id: 'western', label: 'Western Province (2–3 days)', fee: 400 },
  { id: 'island', label: 'Islandwide Courier (2–4 days)', fee: 450 },
];

export const PRODUCTS = [
  {
    id: 'normal-coffee-powder',
    name: 'Normal Coffee Powder',
    cat: 'Coffee Powder Collection',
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
    description:
      'Grown in the cool misty highlands of Nuwara Eliya, these Arabica beans are hand-picked, sun-dried, and slow-roasted in small batches at Kailash Kitchen. Ground fresh to order for maximum aroma and flavour.',
    uses: ['Filter coffee', 'Espresso-style brew', 'Cold brew', 'Coffee-spiced desserts & rubs'],
    storage: 'Store in an airtight container away from light and heat. Best within 3 weeks of opening.',
    inStock: true,
  },
  {
    id: 'sukku-coffee-powder',
    name: 'Sukku Coffee Powder',
    cat: 'Coffee Powder Collection',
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
    description:
      'Premium coffee blend infused with dried ginger powder for enhanced warmth and digestive benefits. Perfect for mornings or evening comfort.',
    uses: ['Traditional filter coffee', 'Spiced coffee shots', 'Morning brew', 'Wellness drinks'],
    storage: 'Store in an airtight container away from light and heat. Best within 3 weeks of opening.',
    inStock: true,
  },
  {
    id: 'masala-coffee-powder',
    name: 'Masala Coffee Powder',
    cat: 'Coffee Powder Collection',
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
    description:
      'Artisanal coffee blend combined with our signature masala spices including cardamom, cinnamon, and cloves. A sophisticated warming beverage.',
    uses: ['Masala coffee brew', 'Spiced dessert drinks', 'Premium beverages', 'Ceremonial drinks'],
    storage: 'Store in an airtight container away from light and heat. Best within 3 weeks of opening.',
    inStock: true,
  },
  {
    id: 'chilli-powder',
    name: 'Chilli Powder',
    cat: 'Spice Collection',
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
    description:
      'Stone-milled from sun-cured northern chilies picked at peak ripeness. Delivers clean, lingering warmth and natural deep-red colour with zero artificial dyes.',
    uses: ['Curries', 'Pol sambol', 'Roasted meat & seafood rubs', 'Devilled dishes'],
    storage: 'Keep sealed in a cool, dark pantry away from steam. Best aroma within 12 months.',
    inStock: true,
  },
  {
    id: 'turmeric-powder-spice',
    name: 'Turmeric Powder',
    cat: 'Spice Collection',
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
    description:
      'Grown in mineral-rich Matale soil, gently cured and cold-ground to preserve essential oils and vivid golden pigment. Premium anti-inflammatory properties.',
    uses: ['Parippu (red lentil dhal)', 'Golden turmeric milk', 'Marinades', 'Yellow rice'],
    storage: 'Store airtight out of direct sunlight to protect natural curcumin vibrancy.',
    inStock: true,
  },
  {
    id: 'jaffna-taste-curry-powder',
    name: 'Jaffna Taste Curry Powder',
    cat: 'Spice Collection',
    origin: 'Jaffna',
    form: 'blend',
    image: '/images/Curry_powder_and_spices_2cbbe054.jpg',
    price: 480,
    color: '#9B2C1E',
    heat: 4,
    rating: 4.7,
    reviews: 112,
    batch: 'SH-26-JF06',
    flavorNote: 'Bold northern blend with aromatic heat and depth',
    description:
      'Specially crafted Jaffna-style curry powder with sun-dried chilies, roasted spices, and traditional proportions. Authentic northern Sri Lankan flavour.',
    uses: ['Jaffna curries', 'Fish & seafood dishes', 'Meat preparations', 'Traditional stews'],
    storage: 'Keep sealed in a cool, dark pantry away from steam. Best aroma within 12 months.',
    inStock: true,
  },
  {
    id: 'thiriposa-powder',
    name: 'Pori Arisi Maa (Roasted Rice Flour)',
    cat: 'Traditional Powder Collection',
    origin: 'Kandy',
    form: 'blend',
    image: '/images/Thiriposa_powder_in_ceramic_bowl_520b712b.jpg',
    price: 390,
    color: '#7A5A3A',
    heat: 2,
    rating: 4.6,
    reviews: 89,
    batch: 'SH-26-KD24',
    flavorNote: 'Mild aromatic blend with subtle citrus notes',
    description:
      'Three-spice traditional blend featuring the perfect balance of coriander, cumin, and fenugreek. Ideal for mild curries and everyday cooking.',
    uses: ['Mild curries', 'Vegetable dishes', 'Dhal preparations', 'Rice seasonings'],
    storage: 'Store in an airtight container away from moisture. Best within 10 months.',
    inStock: true,
  },
  {
    id: 'rice-flour',
    name: 'Rice Flour',
    cat: 'Traditional Powder Collection',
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
    description:
      'Stone-ground from premium white rice grains. Pure, fine texture ideal for making string hoppers, appam, and traditional Sri Lankan flour-based dishes.',
    uses: ['String hoppers', 'Appam', 'Rice pancakes', 'Traditional rotis'],
    storage: 'Store in an airtight container in a cool, dry place. Best within 8 months.',
    inStock: true,
  },
  {
    id: 'vadagam-powder',
    name: 'Vadagam',
    cat: 'Traditional Homemade Specialities',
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
    description:
      'Traditional Jaffna vadagam powder made from roasted lentils, rice, and spices. Perfect for making crispy vadas or adding to curries for extra depth.',
    uses: ['Vada preparation', 'Curry thickener', 'Spice mix base', 'Seasoning blend'],
    storage: 'Keep sealed in a cool, dark pantry. Best aroma and crispness within 6 months.',
    inStock: true,
  },
  {
    id: 'pickles-mixed',
    name: 'Homemade Pickles',
    cat: 'Pickle Collection',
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
    description:
      'Homemade style mixed vegetable pickle with selected spices, dried chilies, and vinegar. Handcrafted in small batches for authentic taste and quality.',
    uses: ['Side with rice & curry', 'Sandwich spread', 'Appetizer', 'Flavor enhancer'],
    storage: 'Store in a cool place away from direct sunlight. Refrigerate after opening. Best within 6 months.',
    inStock: true,
  },
];

export const CATS = [
  'Coffee Powder Collection',
  'Spice Collection',
  'Traditional Powder Collection',
  'Traditional Homemade Specialities',
  'Pickle Collection',
];

export const CAT_NOTES = {
  'Coffee Powder Collection': 'Premium roasted & ground Ceylon coffee with spice blends',
  'Spice Collection': 'Pure, vibrant spices & masala blends for everyday cooking',
  'Traditional Powder Collection': 'Classic powders & flours for traditional Sri Lankan recipes',
  'Traditional Homemade Specialities': 'Time-tested recipes ground fresh in small batches',
  'Pickle Collection': 'Homemade pickles with authentic, natural spices',
};

export const SIZES = {
  '100g': 0.4,
  '250g': 1,
  '500g': 1.9,
};

export const RECIPES = [
  {
    id: 'jaffna-chili-curry',
    name: 'Jaffna Red Chili & Roasted Coriander Curry',
    time: '35 min',
    difficulty: 'Medium',
    serves: 4,
    color: '#B3261E',
    image: '/images/Chilli_powder_in_bowl_59384765.jpg',
    spiceIds: ['chilli-powder', 'turmeric-powder-spice', 'curry-masala-powder'],
    summary:
      'A deeply aromatic northern-style coconut curry balanced with toasted coriander, vivid turmeric, and fiery Jaffna chili.',
    steps: [
      'Toast curry leaves, shallots, garlic, and ginger in coconut oil until fragrant.',
      'Stir in 2 tsp Red Chili Powder, 1.5 tbsp Coriander Powder, and ½ tsp Turmeric Powder on low heat for 45 seconds.',
      'Simmer with tamarind water and thick coconut milk until glossy and rich.',
    ],
  },
  {
    id: 'golden-tempering-dhal',
    name: 'Golden Matale Turmeric & Tempered Cumin Dhal',
    time: '25 min',
    difficulty: 'Easy',
    serves: 4,
    color: '#E0A100',
    image: '/images/Turmeric_powder_in_ceramic_bowl_7d74480d.jpg',
    spiceIds: ['turmeric-powder-spice', 'chilli-powder', 'rice-flour'],
    summary:
      'Silky red lentils simmered in turmeric and coconut milk, finished with crackling cumin seeds and crushed chili.',
    steps: [
      'Simmer rinsed red lentils with ½ tsp Turmeric Powder, sliced onion, and water until tender.',
      'Swirl in coconut milk and season with sea salt.',
      'Bloom 1 tsp Cumin Seeds and a pinch of Red Chili Powder in hot oil, then pour sizzling over the dhal.',
    ],
  },
  {
    id: 'ceylon-spiced-chai',
    name: 'Highland Cardamom & Ceylon Cinnamon Chai',
    time: '12 min',
    difficulty: 'Easy',
    serves: 2,
    color: '#9C5B2E',
    image: '/images/Masala_coffee_powder_in_bowl_28a00888.jpg',
    spiceIds: ['masala-coffee-powder', 'sukku-coffee-powder', 'normal-coffee-powder'],
    summary:
      'Warming single-origin spice infusion steeped with crushed Knuckles cardamom, sweet Galle cinnamon, and star anise.',
    steps: [
      'Lightly crush 4 Cardamom Pods and snap 1 Ceylon Cinnamon Stick into pieces.',
      'Simmer spices with 1 Star Anise pod in water for 5 minutes to extract essential oils.',
      'Add Ceylon black tea leaves and milk, bring to a gentle boil, strain, and sweeten with jaggery.',
    ],
  },
  {
    id: 'aromatic-ghee-rice',
    name: 'Fragrant Spiced Yellow & Whole-Spice Rice',
    time: '30 min',
    difficulty: 'Easy',
    serves: 4,
    color: '#7E9A4B',
    image: '/images/Rice_flour_in_bowl_8eb74e51.jpg',
    spiceIds: ['rice-flour', 'curry-masala-powder', 'turmeric-powder-spice'],
    summary:
      'Fluffy basmati grains perfumed with toasted whole cardamom, cinnamon quills, cumin, and golden Matale turmeric.',
    steps: [
      'Warm ghee or coconut oil and toast Cumin Seeds, 3 bruised Cardamom Pods, and 1 Cinnamon Stick.',
      'Toss rinsed rice with ½ tsp Turmeric Powder until grains glisten.',
      'Simmer covered with stock or coconut milk until light and aromatic.',
    ],
  },
  {
    id: 'roasted-garam-skillet',
    name: 'Garam Masala & Cumin Roasted Chickpeas',
    time: '20 min',
    difficulty: 'Easy',
    serves: 3,
    color: '#8A3B1B',
    image: '/images/Curry_powder_and_spices_2cbbe054.jpg',
    spiceIds: ['curry-masala-powder', 'chilli-powder', 'turmeric-powder-spice'],
    summary:
      'Crisp pan-roasted chickpeas and sweet potatoes coated in house-roasted Garam Masala and toasted coriander.',
    steps: [
      'Roast chickpeas in coconut oil until crisp around the edges.',
      'Turn heat low and toss with 1.5 tsp Garam Masala, 1 tsp Coriander Powder, and toasted Cumin Seeds.',
      'Finish with fresh lime juice and flaky salt.',
    ],
  },
  {
    id: 'slow-star-anise-braise',
    name: 'Star Anise & Cinnamon Spiced Tamarind Glaze',
    time: '45 min',
    difficulty: 'Medium',
    serves: 4,
    color: '#5B2E1E',
    image: '/images/Thiriposa_powder_in_ceramic_bowl_520b712b.jpg',
    spiceIds: ['jaffna-taste-curry-powder', 'thiriposa-powder', 'vadagam-powder'],
    summary:
      'Sweet-savory sticky glaze infused with whole star anise, true Ceylon cinnamon, and warm finishing masala.',
    steps: [
      'Steep 2 Star Anise pods and 1 Ceylon Cinnamon Stick in tamarind pulp and kithul treacle.',
      'Reduce gently until syrupy, then stir in ½ tsp Garam Masala.',
      'Brush over roasted vegetables, jackfruit, or grilled proteins.',
    ],
  },
  {
    id: 'ceylon-coffee-cardamom',
    name: 'Nuwara Eliya Coffee & Cardamom Brew',
    time: '10 min',
    difficulty: 'Easy',
    serves: 2,
    color: '#3B1A08',
    image: '/images/Coffee_powder_in_ceramic_bowl_7c9bd68a.jpg',
    spiceIds: ['normal-coffee-powder', 'sukku-coffee-powder', 'masala-coffee-powder'],
    summary:
      'A silky highland coffee brewed with crushed cardamom and a hint of Ceylon cinnamon — rich, warming, and deeply aromatic.',
    steps: [
      'Lightly crush 2 Cardamom Pods and add with a small piece of Ceylon Cinnamon Stick to your coffee pot.',
      'Add 2 heaped tsp of Coffee Powder per cup and brew with hot (not boiling) water.',
      'Strain into cups, sweeten with jaggery or honey, and top with warm milk if desired.',
    ],
  },
];

export const fmt = (n) => 'Rs. ' + Math.round(n).toLocaleString('en-LK');
export const unitPrice = (p, size) => Math.round(p.price * SIZES[size]);
export const per100g = (p, size) => {
  const grams = parseInt(size, 10);
  return Math.round((unitPrice(p, size) / grams) * 100);
};
export const findProduct = (id) => PRODUCTS.find((p) => p.id === id);
export const grad = (c) =>
  `radial-gradient(circle at 35% 30%, color-mix(in srgb, ${c} 65%, #fff), ${c} 58%, color-mix(in srgb, ${c} 70%, #000))`;
