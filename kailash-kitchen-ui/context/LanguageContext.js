'use client';
  'use client';

import { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const translations = {
  en: {
    home: 'Home',
    shop: 'Shop',
    categories: 'Categories',
    recipes: 'Recipes',
    language: 'Language',
    about: 'About',
    search: 'Search spices',
    whatsapp: 'WhatsApp us',
    contact: 'Contact us on WhatsApp',
    ourStory: 'Our Story',
    // About page (English)
    'ourStoryEyebrow': 'Our Story · Homemade with Love',
    'ourStoryTitle': 'Traditional flavours, made with love for your home.',
    'storyIntro': 'Welcome to KAILASH HOMEMADE PRODUCTS!',
    'storyP1': 'We believe that every meal becomes special with the right taste and traditional flavours. KAILASH was created with a passion for bringing homemade goodness and familiar Sri Lankan flavours to your kitchen.',
    'storyP2': 'From aromatic coffee powders and traditional spice blends to nutritious powders, rice flour, vadagam and delicious homemade pickles, we offer a variety of products prepared with care.',
    'storyP3': 'Our aim is simple: to bring quality, freshness and authentic taste to every home.',
    'exploreProducts': 'Explore Our Products →',
    'ourCommitment': 'Our Commitment',
    'ourPromise': 'Our Promise',
    'homemadeWithCare': 'Homemade with Care',
    'homemadeWithCareDesc': 'We give attention to every product we prepare.',
    'traditionalTaste': 'Traditional Taste',
    'traditionalTasteDesc': 'We celebrate the familiar flavours and food traditions we love.',
    'qualityFreshness': 'Quality and Freshness',
    'qualityFreshnessDesc': 'We aim to deliver products with care, maintaining their quality and freshness.',
    'madeWithLove': 'Made with Love',
    'madeWithLoveDesc': 'Every product reflects our passion for homemade goodness.',
    'productCollection': 'Our Product Collection',
    'coffeeCollection': 'Coffee Collection',
    'normalCoffeePowder': 'Normal Coffee Powder',
    'sukkuCoffeePowder': 'Sukku Coffee Powder',
    'masalaCoffeePowder': 'Masala Coffee Powder',
    'spiceCollection': 'Spice Collection',
    'chilliPowder': 'Chilli Powder',
    'turmericPowder': 'Turmeric Powder',
    'curryMasalaPowder': 'Curry Masala Powder',
    'jaffnaTasteCurryPowder': 'Jaffna Taste Curry Powder',
    'traditionalProducts': 'Traditional Products',
    'thiriposa': 'Pori Arisi Maa (Roasted Rice Flour)',
    'riceFlour': 'Rice Flour',
    'vadagam': 'Vadagam',
    'homemadeSpecialities': 'Homemade Specialities',
    'homemadePickles': 'Homemade Pickles',
    'bringingGoodness': 'Bringing Homemade Goodness to Your Home',
    'ctaP1': 'Whether you enjoy a warm cup of coffee, prepare a traditional Sri Lankan meal or love homemade pickles, KAILASH has something special for your kitchen.',
    'ctaP2': 'Thank you for supporting our homemade business and being part of our journey.',
    'shopNow': 'Shop Now →',
    // Recipes (English)
    'recipesHeading': 'Recipes and cooking ideas',
    'recipesSubheading': 'Everyday Sri Lankan curries, aromatic rice, and warming infusions—click any recipe to shop its exact spices.',
    'allRecipes': 'All Recipes',
    'redChili': 'Red Chili',
    'ceylonCinnamon': 'Ceylon Cinnamon',
    'garamMasala': 'Garam Masala',
    'kkKitchen': 'KK Kitchen',
    'viewRecipe': 'View Recipe & Shop Spices →',
    'spicesUsedInRecipe': 'Spices used in this recipe',
    'method': 'Method',
    'askAboutSpices': 'Ask about these spices on WhatsApp',
    'askPrice': 'Ask price',
    'starAniseTitle': 'Star Anise & Cinnamon Spiced Tamarind Glaze',
    'starAniseSummary': 'Sweet-savory sticky glaze infused with whole star anise, true Ceylon cinnamon, and warm finishing masala.',
    'coffeeCardamomTitle': 'Nuwara Eliya Coffee & Cardamom Brew',
    'coffeeCardamomSummary': 'A silky highland coffee brewed with crushed cardamom and a hint of Ceylon cinnamon — rich, warming, and deeply aromatic.',
    'categories-heading': 'All Categories',
    // Categories (English)
    'Coffee Powder Collection': 'Coffee Powder Collection',
    'Spice Collection': 'Spice Collection',
    'Traditional Powder Collection': 'Traditional Powder Collection',
    'Traditional Homemade Specialities': 'Traditional Homemade Specialities',
    'Pickle Collection': 'Pickle Collection',
    // Category descriptions (English)
    'cat_Coffee Powder Collection': 'Premium roasted & ground Ceylon coffee with spice blends',
    'cat_Spice Collection': 'Pure, vibrant spices & masala blends for everyday cooking',
    'cat_Traditional Powder Collection': 'Classic powders & flours for traditional Sri Lankan recipes',
    'cat_Traditional Homemade Specialities': 'Time-tested recipes ground fresh in small batches',
    'cat_Pickle Collection': 'Homemade pickles with authentic, natural spices',
    // Product names (English)
    'normal-coffee-powder': 'Normal Coffee Powder',
    'sukku-coffee-powder': 'Sukku Coffee Powder',
    'masala-coffee-powder': 'Masala Coffee Powder',
    'chilli-powder': 'Chilli Powder',
    'turmeric-powder-spice': 'Turmeric Powder',
    'jaffna-taste-curry-powder': 'Jaffna Taste Curry Powder',
    'thiriposa-powder': 'Pori Arisi Maa (Roasted Rice Flour)',
    'rice-flour': 'Rice Flour',
    'vadagam-powder': 'Vadagam',
    'pickles-mixed': 'Homemade Pickles',
    // Product Page (English)
    'origin': 'Origin',
    'batch': 'Batch',
    'reviews': 'reviews',
    'aromaFlavourProfile': 'Aroma & Flavour Profile',
    'bestUsedIn': 'Best Used In',
    'originBatchPurity': 'Origin, Batch & Purity',
    'storageFreshness': 'Storage & Freshness',
    'harvestedIn': 'Harvested in',
    'sriLanka': 'Sri Lanka',
    'sriLankaText': 'Sun-dried and packed with zero added fillers, artificial colours, or preservatives.',
    'pairsWellWith': 'Pairs Well',
    'with': 'With',
    'browseAllSpices': 'Browse all spices →',
    // Categories Page (English)
    'categoriesEyebrow': 'Curated Families',
    'categoriesTitle': 'Browse by category',
    'categoriesDesc': 'Pure whole spices, vibrant single-origin powders, and house-roasted blends for every kitchen.',
    'products': 'products',
    home: 'முகப்பு',
    shop: 'கடை',
    categories: 'வகைகள்',
    recipes: 'சமையல்',
    language: 'மொழி',
    about: 'பற்றி',
    search: 'மசாலா தேடு',
    whatsapp: 'WhatsApp',
    contact: 'WhatsApp இல் எங்களை தொடர்பு கொள்ளவும்',
    ourStory: 'எங்கள் கதை',
    // About page (Tamil)
    'ourStoryEyebrow': 'எங்கள் கதை · வீட்டுப் பராமரிப்புடன் செய்யப்பட்டது',
    'ourStoryTitle': 'பாரம்பரிய சுவைகள், உங்கள் வீட்டிற்கான அன்புடன் செய்யப்பட்டது.',
    'storyIntro': 'KAILASH HOMEMADE PRODUCTS க்கு வரவேற்கிறோம்!',
    'storyP1': 'ஒவ்வொரு உணவும் சரியான சுவை மற்றும் பாரம்பரிய சுவைகள் உடன் சிறப்பாக இருக்கிறது என்பதை நாங்கள் நம்புகிறோம். KAILASH வீட்டுப் பொருட்கள் மற்றும் பரிச்சயமான இலங்கைய சுவைகளை உங்கள் சமையலறையில் கொண்டு வரும் பொருட்டு உருவாக்கப்பட்டது.',
    'storyP2': 'நறுமண கலவையான காபி பொடிகள் மற்றும் பாரம்பரிய மசாலா கலவைகள் முதல் ஊட்டச்சத்தான பொடிகள், அரிசி மாவு, வடையம் மற்றும்맛있는வீட்டுப் ஊறுகாய் வரை, நாங்கள் பல்வேறு பொருட்களை பராமரிப்புடன் தயாரிக்கிறோம்.',
    'storyP3': 'எங்கள் நோக்கம் எளிமையானது: ஒவ்வொரு வீட்டிற்கும் தரம், புதுமை மற்றும் உண்மையான சுவை கொண்டு வருவது.',
    'exploreProducts': 'எங்கள் பொருட்களை பார்க்கவும் →',
    'ourCommitment': 'எங்கள் உறுதி',
    'ourPromise': 'எங்கள் வாக்குறுதி',
    'homemadeWithCare': 'வீட்டுப் பராமரிப்புடன் செய்யப்பட்டது',
    'homemadeWithCareDesc': 'நாங்கள் தயாரிக்கும் ஒவ்வொரு பொருட்டிலும் கவனம் செலுத்துகிறோம்.',
    'traditionalTaste': 'பாரம்பரிய சுவை',
    'traditionalTasteDesc': 'நாங்கள் நேசிக்கும் பரிச்சயமான சுவைகள் மற்றும் உணவு பாரம்பரியங்களை கொண்டாடுகிறோம்.',
    'qualityFreshness': 'தரம் மற்றும் புதுமை',
    'qualityFreshnessDesc': 'நாங்கள் பொருட்களை தரம் மற்றும் புதுமை பராமரிப்புடன் வழங்குவதை இலக்கமாக வைத்திருக்கிறோம்.',
    'madeWithLove': 'அன்புடன் செய்யப்பட்டது',
    'madeWithLoveDesc': 'ஒவ்வொரு பொருளும் வீட்டுப் பொருட்களிற்கான எங்கள் உற்சாகத்தை பிரதிபலிக்கிறது.',
    'productCollection': 'எங்கள் பொருட்கள் தொகுப்பு',
    'coffeeCollection': 'காபி தொகுப்பு',
    'normalCoffeePowder': 'சாதாரண காபி பொடி',
    'sukkuCoffeePowder': 'சுக்கு காபி பொடி',
    'masalaCoffeePowder': 'மசாலா காபி பொடி',
    'spiceCollection': 'மசாலா தொகுப்பு',
    'chilliPowder': 'மிளகாய் பொடி',
    'turmericPowder': 'மஞ்சள் பொடி',
    'curryMasalaPowder': 'கறிபொடி',
    'jaffnaTasteCurryPowder': 'யாழ்ப்பாண சுவை கறிபொடி',
    'traditionalProducts': 'பாரம்பரிய பொருட்கள்',
    'thiriposa': 'பொரி அரிசி மா (Roasted Rice Flour)',
    'riceFlour': 'அரிசி மாவு',
    'vadagam': 'வடையம்',
    'homemadeSpecialities': 'வீட்டுப் சிறப்புக்கள்',
    'homemadePickles': 'வீட்டுப் ஊறுகாய்',
    'bringingGoodness': 'உங்கள் வீட்டிற்கு வீட்டுப் பொருட்களை கொண்டு வருதல்',
    'ctaP1': 'நீங்கள் ஒரு சூடான குவளைக்கான காபி, ஒரு பாரம்பரிய இலங்கைய உணவை தயாரிப்பதற்கு அல்லது வீட்டுப் ஊறுகாயை நேசிக்கும் போது, KAILASH உங்கள் சமையலறைக்கு ஏதாவது சிறப்பான ஒன்று கொண்டுள்ளது.',
    'ctaP2': 'எங்கள் வீட்டுப் வணிகத்தை ஆதரிப்பதற்கு மற்றும் எங்கள் பயணத்தின் பகுதியாக இருப்பதற்கு நன்றி.',
    'shopNow': 'இப்போது வாங்குக →',
    // Recipes (Tamil)
    'recipesHeading': 'சமையல் மற்றும்요리ні ஐடியாக்கள்',
    'recipesSubheading': 'தினசரி இலங்கைய கறிகள், நறுமண அரிசி, மற்றும் வெப்பம் தரும் உபயாய்கள் — எந்த சமையலையும் கிளிக் செய்து அதன் சரியான மசாலாக்களை வாங்குங்கள்।',
    'allRecipes': 'அனைத்து சமையல்கள்',
    'redChili': 'சிவப்பு மிளகாய்',
    'ceylonCinnamon': 'செயிலோன் பட்டை',
    'garamMasala': 'கரம் மசாலா',
    'kkKitchen': 'KK சமையலறை',
    'viewRecipe': 'சமையல் பார்க்க & மசாலாக்களை வாங்கவும் →',
    'spicesUsedInRecipe': 'இந்த சமையலில் பயன்படுத்தப்படும் மசாலாக்கள்',
    'method': 'முறை',
    'askAboutSpices': 'WhatsApp இல் இந்த மசாலாக்களைப் பற்றி கேளுங்கள்',
    'askPrice': 'விலை கேளுங்கள்',
    'starAniseTitle': 'விண்மீன் அனிஸ் & பட்டை மசாலா தামரிந்து மழை',
    'starAniseSummary': 'முழு விண்மீன் அனிஸ், உண்மையான செயிலோன் பட்டை, மற்றும் வெப்பம் தரும் மசாலாவுடன் நிரப்பப்பட்ட இனிய-கருவிய ஒரு மறையாய் மழை।',
    'coffeeCardamomTitle': 'நுவரா எலியா காபி & ஏலக்காய் நீர்',
    'coffeeCardamomSummary': 'நசுக்கப்பட்ட ஏலக்காய் மற்றும் செயிலோன் பட்டையின் ஒரு சிறிய குறிப்புடன் பொங்கும் மெட்டக் காபி — வசந்தம், வெப்பம் தரும், மற்றும் ஆழ்ந்த நறுமண।',
    'categories-heading': 'அனைத்து வகைகள்',
    // Categories (Tamil)
    'Coffee Powder Collection': 'காபி பொடி தொகுப்பு',
    'Spice Collection': 'மசாலா தொகுப்பு',
    'Traditional Powder Collection': 'பாரம்பரிய பொடி தொகுப்பு',
    'Traditional Homemade Specialities': 'பாரம்பரிய வீட்டுப் சிறப்புக்கள்',
    'Pickle Collection': 'ஊறுகாய் தொகுப்பு',
    // Category descriptions (Tamil)
    'cat_Coffee Powder Collection': 'சிறந்த வறுத்த செயிலோன் காபி பொடி மசாலா கலவையுடன்',
    'cat_Spice Collection': 'தினசரி சமையலுக்கான தூய, ஜீவன்த மசாலா கலவைகள்',
    'cat_Traditional Powder Collection': 'பாரம்பரிய இலங்கை சமையல் சமையலுக்கான பொடிகள்',
    'cat_Traditional Homemade Specialities': 'சிறிய பட்டியில் புதிதாக அரைக்கப்பட்ட கால சோதிக்கப்பட்ட சமையல்',
    'cat_Pickle Collection': 'உண்மை, இயற்கை மசாலாக்களுடன் வீட்டில் செய்யப்பட்ட ஊறுகாய்',
    // Product names (Tamil)
    'normal-coffee-powder': 'சாதாரண காபி பொடி',
    'sukku-coffee-powder': 'சுக்கு காபி பொடி',
    'masala-coffee-powder': 'மசாலா காபி பொடி',
    'chilli-powder': 'மிளகாய் பொடி',
    'turmeric-powder-spice': 'மஞ்சள் பொடி',
    'jaffna-taste-curry-powder': 'யாழ்ப்பாண சுவை கறிபொடி',
    'thiriposa-powder': 'பொரி அரிசி மா (வறுத்த அரிசி மாவு)',
    'rice-flour': 'அரிசி மாவு',
    'vadagam-powder': 'வடையம்',
    'pickles-mixed': 'வீட்டில் செய்த ஊறுகாய்',
    // Product Page (Tamil)
    'origin': 'தோற்றம்',
    'batch': 'பேட்ச்',
    'reviews': 'மதிப்புரைகள்',
    'aromaFlavourProfile': 'வாசம் & சுவை சுயவிவரம்',
    'bestUsedIn': 'சிறந்ததாக பயன்படுத்தப்படும்',
    'originBatchPurity': 'தோற்றம், பேட்ச் & தூய்மை',
    'storageFreshness': 'சேமிப்பு & புதுமை',
    'harvestedIn': 'அறுவடை செய்யப்பட்டது',
    'sriLanka': 'இலங்கை',
    'sriLankaText': 'சூரிய வறுத்த மற்றும் பூஜ்ய சேர்க்கப்பட்ட நிரப்புகளோ, செயற்கை வண்ணங்களோ, அல்லது பாதுகாப்புக்களோ இல்லாமல் பொதிக்கப்பட்டது.',
    'pairsWellWith': 'நன்றாக இணைக்க',
    'with': 'உடன்',
    'browseAllSpices': 'அனைத்து மசாலாக்களை உலாவவும் →',
    // Categories Page (Tamil)
    'categoriesEyebrow': 'தேர்ந்தெடுக்கப்பட்ட குடும்பங்கள்',
    'categoriesTitle': 'வகையின் மூலம் உலாவவும்',
    'categoriesDesc': 'தூய முழு மசாலாக்கள், ஜீவன்த ஒற்றை-தோற்றம் பொடிகள், மற்றும் வீட்டுப் வறுத்த கலவைகள் ஒவ்வொரு சமையலறைக்கும்।',
    'products': 'பொருட்கள்',
  },
};
  const [language, setLanguage] = useState('en');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Load language from localStorage on mount
    const saved = localStorage.getItem('kailash-language') || 'en';
    setLanguage(saved);
    setMounted(true);
  }, []);

  const switchLanguage = (lang) => {
    setLanguage(lang);
    localStorage.setItem('kailash-language', lang);
  };

  return (
    <LanguageContext.Provider value={{ language, switchLanguage, mounted }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
