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
    id: 'red-chili-powder',
    name: 'Red Chili Powder',
    cat: 'Chili & Pepper',
    origin: 'Jaffna',
    form: 'powder',
    image: '/images/spice-chili.jpg',
    price: 299,
    color: '#B3261E',
    heat: 5,
    rating: 4.9,
    reviews: 231,
    batch: 'SH-26-JF04',
    flavorNote: 'Sun-dried, vibrant crimson heat with smoky depth',
    description:
      'Stone-milled from sun-cured northern chilies picked at peak ripeness. Delivers clean, lingering warmth and natural deep-red colour with zero artificial dyes.',
    uses: ['Jaffna curries', 'Pol sambol', 'Roasted meat & seafood rubs', 'Devilled dishes'],
    storage: 'Keep sealed in a cool, dark pantry away from steam. Best aroma within 12 months.',
  },
  {
    id: 'turmeric-powder',
    name: 'Turmeric Powder',
    cat: 'Turmeric',
    origin: 'Matale',
    form: 'powder',
    image: '/images/spice-turmeric.jpg',
    price: 249,
    color: '#E0A100',
    heat: 1,
    rating: 4.8,
    reviews: 189,
    batch: 'SH-26-MT11',
    flavorNote: 'High-curcumin golden root, earthy & citrus-warm',
    description:
      'Grown in mineral-rich Matale soil, gently cured and cold-ground to preserve essential oils and vivid golden pigment.',
    uses: ['Parippu (red lentil dhal)', 'Golden turmeric milk', 'Marinades', 'Yellow rice'],
    storage: 'Store airtight out of direct sunlight to protect natural curcumin vibrancy.',
  },
  {
    id: 'coriander-powder',
    name: 'Coriander Powder',
    cat: 'Coriander',
    origin: 'Kandy',
    form: 'powder',
    image: '/images/spice-coriander.jpg',
    price: 229,
    color: '#A68A5B',
    heat: 1,
    rating: 4.9,
    reviews: 142,
    batch: 'SH-26-KD08',
    flavorNote: 'Lightly toasted, bright citrus & nutty sweetness',
    description:
      'Slow-roasted whole coriander seeds ground in small weekly batches for a mellow, citrus-forward backbone in everyday curries.',
    uses: ['Coconut milk curries', 'Roasted curry blends', 'Vegetable stir-fries', 'Pickles'],
    storage: 'Reseal jar immediately after scooping; stays fragrant for up to 10 months.',
  },
  {
    id: 'cumin-seeds',
    name: 'Cumin Seeds',
    cat: 'Cumin',
    origin: 'Matale',
    form: 'seeds',
    image: '/images/spice-cumin.jpg',
    price: 279,
    color: '#7A5A3A',
    heat: 2,
    rating: 4.8,
    reviews: 176,
    batch: 'SH-26-MT19',
    flavorNote: 'Warm, nutty, deeply aromatic whole seeds for tempering',
    description:
      'Plump, oil-rich whole cumin seeds cleaned and packed unbleached—ready to bloom in hot coconut oil or dry-toast before grinding.',
    uses: ['Hot oil tempering (tadka)', 'Biriyani & pilaf rice', 'Lentil soups', 'Spice rubs'],
    storage: 'Whole seeds retain peak essential oils for 18 months in an airtight container.',
  },
  {
    id: 'cinnamon-sticks',
    name: 'Ceylon Cinnamon Sticks',
    cat: 'Cinnamon',
    origin: 'Galle',
    form: 'quills',
    image: '/images/spice-cinnamon.jpg',
    price: 450,
    color: '#9C5B2E',
    heat: 1,
    rating: 4.9,
    reviews: 98,
    batch: 'SH-26-GL02',
    flavorNote: 'Delicate Alba-grade quills, sweet floral warmth',
    description:
      'True Sri Lankan Cinnamomum verum hand-rolled in coastal Galle estates. Paper-thin concentric layers offer honeyed, citrus-floral complexity without harsh bite.',
    uses: ['Fragrant rice & biriyani', 'Slow-simmered curries', 'Spiced tea & baking', 'Mulled drinks'],
    storage: 'Keep dry in glass jar; snap or grind fresh just before cooking.',
  },
  {
    id: 'cardamom-pods',
    name: 'Cardamom Pods',
    cat: 'Cardamom',
    origin: 'Knuckles',
    form: 'pods',
    image: '/images/spice-cardamom.jpg',
    price: 650,
    color: '#7E9A4B',
    heat: 1,
    rating: 4.8,
    reviews: 76,
    batch: 'SH-26-KN05',
    flavorNote: 'Emerald highland pods, crisp eucalyptus & sweet floral lift',
    description:
      'Hand-picked green cardamom from misty Knuckles mountain slopes, shade-dried to lock in vibrant colour and fragrant black seeds.',
    uses: ['Ceylon masala chai', 'Watalappan & desserts', 'Meat curries', 'Cardamom rice'],
    storage: 'Store whole pods sealed tightly; crush lightly just before steeping.',
  },
  {
    id: 'star-anise',
    name: 'Star Anise',
    cat: 'Whole Spices',
    origin: 'Uva',
    form: 'star',
    image: '/images/spice-staranise.jpg',
    price: 380,
    color: '#5B2E1E',
    heat: 2,
    rating: 4.7,
    reviews: 54,
    batch: 'SH-26-UV03',
    flavorNote: 'Rich licorice sweetness & warming woodsy aroma',
    description:
      'Whole eight-pointed pods dried slowly to preserve sweet anethole oils. A single star transforms slow braises, broths, and spiced syrups.',
    uses: ['Slow-braised beef & pork', 'Aromatic broths', 'Spiced rice', 'Chai concentrates'],
    storage: 'Keep dry and tightly lidded away from light.',
  },
  {
    id: 'garam-masala',
    name: 'Garam Masala',
    cat: 'Blends & Mixes',
    origin: 'Kandy',
    form: 'blend',
    image: '/images/spice-garam.jpg',
    price: 320,
    color: '#8A3B1B',
    heat: 3,
    rating: 4.8,
    reviews: 120,
    batch: 'SH-26-KD22',
    flavorNote: 'House-roasted 9-spice finishing blend, warm & balanced',
    description:
      'Our signature small-batch roast of Ceylon cinnamon, green cardamom, cloves, cumin, coriander, and black pepper—milled cool for vibrant finishing aroma.',
    uses: ['Finishing curries off-heat', 'Grilled skewers', 'Spiced chickpea bowls', 'Kottu seasoning'],
    storage: 'Best within 9 months; sprinkle near the end of cooking to keep aromatics bright.',
  },
  {
    id: 'coffee-powder',
    name: 'Coffee Powder',
    cat: 'Coffee',
    origin: 'Nuwara Eliya',
    form: 'powder',
    image: '/images/spice-coffee.jpg',
    price: 490,
    color: '#3B1A08',
    heat: 1,
    rating: 4.9,
    reviews: 87,
    batch: 'KKH-26-NE01',
    flavorNote: 'Dark-roasted highland beans, bold & full-bodied with a chocolate finish',
    description:
      'Grown in the cool misty highlands of Nuwara Eliya, these Arabica beans are hand-picked, sun-dried, and slow-roasted in small batches at Kailash Kitchen. Ground fresh to order for maximum aroma and flavour.',
    uses: ['Filter coffee', 'Espresso-style brew', 'Cold brew', 'Coffee-spiced desserts & rubs'],
    storage: 'Store in an airtight container away from light and heat. Best within 3 weeks of opening.',
  },
];

export const CATS = [
  'Chili & Pepper',
  'Turmeric',
  'Coriander',
  'Cumin',
  'Cardamom',
  'Cinnamon',
  'Whole Spices',
  'Blends & Mixes',
  'Coffee',
];

export const CAT_NOTES = {
  'Chili & Pepper': 'Vibrant northern heat & smoky sun-cured colour',
  Turmeric: 'High-curcumin Matale roots with earthy warmth',
  Coriander: 'Toasted citrus-sweet seeds for creamy curries',
  Cumin: 'Oil-rich seeds built for fragrant oil tempering',
  Cardamom: 'Shade-dried emerald highland pods',
  Cinnamon: 'Hand-rolled Alba-grade true Ceylon quills',
  'Whole Spices': 'Unbroken aromatics for slow braises & infusions',
  'Blends & Mixes': 'Small-batch house roasts ready for the pan',
  Coffee: 'Small-batch roasted & ground Ceylon coffee powder',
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
    image: '/images/spice-chili.jpg',
    spiceIds: ['red-chili-powder', 'coriander-powder', 'turmeric-powder'],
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
    image: '/images/spice-turmeric.jpg',
    spiceIds: ['turmeric-powder', 'cumin-seeds', 'red-chili-powder'],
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
    image: '/images/spice-cinnamon.jpg',
    spiceIds: ['cinnamon-sticks', 'cardamom-pods', 'star-anise'],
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
    image: '/images/spice-cardamom.jpg',
    spiceIds: ['cardamom-pods', 'cinnamon-sticks', 'turmeric-powder', 'cumin-seeds'],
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
    image: '/images/spice-garam.jpg',
    spiceIds: ['garam-masala', 'cumin-seeds', 'coriander-powder'],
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
    image: '/images/spice-staranise.jpg',
    spiceIds: ['star-anise', 'cinnamon-sticks', 'garam-masala'],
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
    image: '/images/spice-coffee.jpg',
    spiceIds: ['coffee-powder', 'cardamom-pods', 'cinnamon-sticks'],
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
