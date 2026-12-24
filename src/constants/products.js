import placeholderImg from "../assets/products/placeholder.jpg";
import sesameOilImg from "../assets/products/sesame-oil.jpg";
import coconutOilImg from "../assets/products/coconut-oil.jpg";
import blackRiceImg from "../assets/products/black-rice.jpg";
import redRiceImg from "../assets/products/red-rice.jpg";
import turmericPowderImg from "../assets/products/turmeric-powder.jpg";
import palmJaggeryImg from "../assets/products/palm-jaggery.jpg";

export const productCategories = [
  "Traditional Rice Varieties & Flours", // Combined Rice, Aval, Puttu Flour, Kanji Mix
  "Millets",
  "Natural Sweeteners & Honey",
  "Spice Powders & Masalas",
  "Cold-Pressed Oils & Ghee",
  "Dals & Pulses (Paruppu & Payaru)",
  "Herbal & Special Products", // For items like Hair Oil, Pazhangal Kandu Podi
];

const catalog = [
  // --- Traditional Rice Varieties & Flours ---
  {
    id: "trv001",
    name: "கருப்பு கவுனி (Karuppu Kavuni Rice)",
    category: "Traditional Rice Varieties & Flours",
    image: blackRiceImg,
    description: "Black Kavuni Rice", // Simplified
    packs: [
      { size: "500g", price: 110 },
      { size: "1 Kg", price: 220 },
      { size: "2 Kg", price: 440, available: false },
    ]
  },
  {
    id: "trv002",
    name: "கருங் குருவை (Karung Kuruvai Rice)",
    category: "Traditional Rice Varieties & Flours",
    image: placeholderImg,
    description: "Black Kuruvai Rice", // Simplified
    packs: [
      { size: "500g", price: 100 },
      { size: "1 Kg", price: 200 },
      { size: "2 Kg", price: 400, available: false },
    ]
  },
  {
    id: "trv003",
    name: "காட்டு யானம் (Kaatuyanam Rice)",
    category: "Traditional Rice Varieties & Flours",
    image: placeholderImg,
    description: "Wild Elephant Rice", // Simplified
    packs: [
      { size: "500g", price: 95 },
      { size: "1 Kg", price: 190 },
      { size: "2 Kg", price: 380, available: false },
    ]
  },
  {
    id: "trv004",
    name: "மாப்பிள்ளை சம்பா (Mapillai Samba Rice)",
    category: "Traditional Rice Varieties & Flours",
    image: placeholderImg,
    description: "Bridegroom Samba Rice", // Simplified
    packs: [
      { size: "500g", price: 90 },
      { size: "1 Kg", price: 180 },
      { size: "2 Kg", price: 360, available: false },
    ]
  },
  {
    id: "trv005",
    name: "கேரளா மட்டை (Kerala Matta Rice)",
    category: "Traditional Rice Varieties & Flours",
    image: placeholderImg,
    description: "Kerala Matta Rice",
    packs: [
      { size: "500g", price: 80 },
      { size: "1 Kg", price: 160 },
      { size: "2 Kg", price: 320, available: false },
    ]
  },
  {
    id: "trv006",
    name: "தூயமல்லி (Thooyamalli Rice)",
    category: "Traditional Rice Varieties & Flours",
    image: placeholderImg,
    description: "Pure Jasmine Rice",
    packs: [
      { size: "500g", price: 85 },
      { size: "1 Kg", price: 170 },
      { size: "2 Kg", price: 340, available: false },
    ]
  },
  {
    id: "trv007",
    name: "சீரகசம்பா அரிசி (Seeraga Samba Rice)",
    category: "Traditional Rice Varieties & Flours",
    image: placeholderImg,
    description: "Jeera Samba Rice",
    packs: [
      { size: "500g", price: 125 },
      { size: "1 Kg", price: 250 },
      { size: "2 Kg", price: 500, available: false },
    ]
  },
  {
    id: "trv008",
    name: "கைக்குத்தல் அரிசி (Kaikuthal Arisi)",
    category: "Traditional Rice Varieties & Flours",
    image: placeholderImg,
    description: "Hand-pounded Rice",
    packs: [
      { size: "500g", price: 75 },
      { size: "1 Kg", price: 150 },
      { size: "2 Kg", price: 300, available: false },
    ]
  },
  {
    id: "trv009",
    name: "வெள்ளையன் அரிசி (Vellaiyan Arisi)",
    category: "Traditional Rice Varieties & Flours",
    image: placeholderImg, // Replace
    description: "Traditional White Rice",
    packs: [
      { size: "500g", price: 65 },
      { size: "1 Kg", price: 130 },
      { size: "2 Kg", price: 260, available: false },
    ]
  },
  {
    id: "trv010",
    name: "சிவப்பு அரிசி (Sivappu Arisi)",
    category: "Traditional Rice Varieties & Flours",
    image: redRiceImg,
    description: "Red Rice",
    packs: [
      { size: "500g", price: 70 },
      { size: "1 Kg", price: 140 },
      { size: "2 Kg", price: 280, available: false },
    ]
  },
  {
    id: "trv011",
    name: "சீரக சம்பா குருணை (Seeraga Samba Kurunai)",
    category: "Traditional Rice Varieties & Flours",
    image: placeholderImg, // Use broken rice image
    description: "Broken Jeera Samba Rice",
    packs: [
      { size: "500g", price: 60 },
      { size: "1 Kg", price: 120 },
      { size: "2 Kg", price: 240, available: false },
    ]
  },
  {
    id: "trv012",
    name: "மாப்பிள்ளை சம்பா குருணை (Mapillai Samba Kurunai)",
    category: "Traditional Rice Varieties & Flours",
    image: placeholderImg, // Use broken rice image
    description: "Broken Mapillai Samba Rice",
    packs: [
      { size: "500g", price: 50 },
      { size: "1 Kg", price: 100 },
      { size: "2 Kg", price: 200, available: false },
    ]
  },
  {
    id: "trv013",
    name: "கருப்பு கவுனி குருணை (Karuppu Kavuni Kurunai)",
    category: "Traditional Rice Varieties & Flours",
    image: placeholderImg, // Use broken rice image
    description: "Broken Black Kavuni Rice",
    packs: [
      { size: "500g", price: 55 },
      { size: "1 Kg", price: 110 },
      { size: "2 Kg", price: 220, available: false },
    ]
  },
  {
    id: "trv014",
    name: "இலுப்பை பூ சம்பா (Iluppai Poo Samba Rice)",
    category: "Traditional Rice Varieties & Flours",
    image: placeholderImg,
    description: "Mahua Flower Samba Rice",
    packs: [
      { size: "500g", price: 140 },
      { size: "1 Kg", price: 280 },
      { size: "2 Kg", price: 560, available: false },
    ]
  },
  {
    id: "trv015",
    name: "இரத்தசாலி (Rathasali Rice)",
    category: "Traditional Rice Varieties & Flours",
    image: redRiceImg,
    description: "Heritage Red Rice (Rathasali)",
    packs: [
      { size: "500g", price: 130 },
      { size: "1 Kg", price: 260 },
      { size: "2 Kg", price: 520, available: false },
    ]
  },
  {
    id: "trv016",
    name: "கருப்பு கவுனி கஞ்சி மிக்ஸ் (Karuppu Kavuni Kanji Mix)",
    category: "Traditional Rice Varieties & Flours",
    image: placeholderImg, // Use kanji mix image
    description: "Black Kavuni Porridge Mix",
    packs: [
      { size: "250g", price: 150 },
      { size: "500g", price: 300 },
      { size: "1 Kg", price: 600 },
      { size: "2 Kg", price: 1200, available: false },
    ]
  },
  {
    id: "trv017",
    name: "மாப்பிள்ளை சம்பா புட்டு மாவு (Mapillai Samba Puttu Flour)",
    category: "Traditional Rice Varieties & Flours",
    image: placeholderImg, // Use puttu flour image
    description: "Mapillai Samba Puttu Flour",
    packs: [
      { size: "500g", price: 130 },
      { size: "1 Kg", price: 260 },
      { size: "2 Kg", price: 520, available: false },
    ]
  },
  {
    id: "trv018",
    name: "சிவன் சம்பா (Sivan Samba Rice)",
    category: "Traditional Rice Varieties & Flours",
    image: placeholderImg,
    description: "Sacred Samba Rice (Sivan Samba)",
    packs: [
      { size: "500g", price: 120 },
      { size: "1 Kg", price: 240 },
      { size: "2 Kg", price: 480, available: false },
    ]
  },
  {
    id: "trv019",
    name: "மாப்பிள்ளை சம்பா அவல் (Mapillai Samba Aval)",
    category: "Traditional Rice Varieties & Flours",
    image: placeholderImg, // Use aval image
    description: "Flattened Mapillai Samba Rice",
    packs: [
      { size: "250g", price: 90 },
      { size: "500g", price: 180 },
      { size: "1 Kg", price: 360 },
      { size: "2 Kg", price: 720, available: false },
    ]
  },
  {
    id: "trv020",
    name: "கருப்பு கவுனி அவல் (Karuppu Kavuni Aval)",
    category: "Traditional Rice Varieties & Flours",
    image: blackRiceImg, // Use aval image
    description: "Flattened Black Kavuni Rice",
    packs: [
      { size: "250g", price: 100 },
      { size: "500g", price: 200 },
      { size: "1 Kg", price: 400 },
      { size: "2 Kg", price: 800, available: false },
    ]
  },
  {
    id: "trv021",
    name: "தூயமல்லி அவல் (Thooyamalli Aval)",
    category: "Traditional Rice Varieties & Flours",
    image: placeholderImg, // Use aval image
    description: "Flattened Thooyamalli Rice",
    packs: [
      { size: "250g", price: 80 },
      { size: "500g", price: 160 },
      { size: "1 Kg", price: 320 },
      { size: "2 Kg", price: 640, available: false },
    ]
  },
  // --- Millets ---
  {
    id: "mil001",
    name: "குதிரை வாலி (Kuthiraivali Millet)",
    category: "Millets",
    image: placeholderImg,
    description: "Barnyard Millet",
    packs: [
      { size: "500g", price: 60 },
      { size: "1 Kg", price: 120 },
      { size: "2 Kg", price: 240, available: false },
    ]
  },
  {
    id: "mil002",
    name: "சாமை (Saamai Millet)",
    category: "Millets",
    image: placeholderImg,
    description: "Little Millet",
    packs: [
      { size: "500g", price: 65 },
      { size: "1 Kg", price: 130 },
      { size: "2 Kg", price: 260, available: false },
    ]
  },
  {
    id: "mil003",
    name: "வரகு (Varagu Millet)",
    category: "Millets",
    image: placeholderImg,
    description: "Kodo Millet",
    packs: [
      { size: "500g", price: 55 },
      { size: "1 Kg", price: 110 },
      { size: "2 Kg", price: 220, available: false },
    ]
  },
  {
    id: "mil004",
    name: "திணை (Thinai Millet)",
    category: "Millets",
    image: placeholderImg,
    description: "Foxtail Millet",
    packs: [
      { size: "500g", price: 63 },
      { size: "1 Kg", price: 125 },
      { size: "2 Kg", price: 250, available: false },
    ]
  },
  // --- Natural Sweeteners & Honey ---
  {
    id: "swt001",
    name: "நாட்டு சக்கரை (Naatu Sakkarai)",
    category: "Natural Sweeteners & Honey",
    image: placeholderImg,
    description: "Country Sugar / Unrefined Cane Sugar",
    packs: [
      { size: "250g", price: 25 },
      { size: "500g", price: 50 },
      { size: "1 Kg", price: 100 },
    ]
  },
  {
    id: "swt002",
    name: "பனை வெல்லம் (Panai Vellam)",
    category: "Natural Sweeteners & Honey",
    image: palmJaggeryImg,
    description: "Palm Jaggery",
    packs: [
      { size: "250g", price: 75 },
      { size: "500g", price: 150 },
      { size: "1 Kg", price: 300 },
    ]
  },
  {
    id: "swt003",
    name: "பனங் கல்கண்டு (Panang Kalkandu)",
    category: "Natural Sweeteners & Honey",
    image: palmJaggeryImg,
    description: "Palm Sugar Crystals",
    packs: [
      { size: "250g", price: 175 },
      { size: "500g", price: 350 },
      { size: "1 Kg", price: 700, available: false },
    ]
  },
  {
    id: "swt004",
    name: "தேன் (Then)",
    category: "Natural Sweeteners & Honey",
    image: placeholderImg,
    description: "Pure Natural Honey",
    packs: [
      { size: "250g", price: 200 },
      { size: "500g", price: 400 },
      { size: "1 Kg", price: 800, available: false },
    ]
  },

  // --- Spice Powders & Masalas ---
  {
    id: "spm001",
    name: "மஞ்சள் தூள் (Manjal Thool)",
    category: "Spice Powders & Masalas",
    image: turmericPowderImg,
    description: "Turmeric Powder",
    packs: [
      { size: "50g", price: 40 },
      { size: "100g", price: 80 },
      { size: "250g", price: 200, available: false },
    ]
  },
  {
    id: "spm002",
    name: "மிளகாய் தூள் (Milagai Thool)",
    category: "Spice Powders & Masalas",
    image: placeholderImg,
    description: "Chili Powder",
    packs: [
      { size: "50g", price: 45 },
      { size: "100g", price: 90 },
      { size: "250g", price: 225, available: false },
    ]
  },
  {
    id: "spm003",
    name: "மல்லி தூள் (Malli Thool)",
    category: "Spice Powders & Masalas",
    image: placeholderImg,
    description: "Coriander Powder",
    packs: [
      { size: "50g", price: 35 },
      { size: "100g", price: 70 },
      { size: "250g", price: 175, available: false },
    ]
  },
  {
    id: "spm004",
    name: "சாம்பார் தூள் (Sambar Thool)",
    category: "Spice Powders & Masalas",
    image: placeholderImg,
    description: "Sambar Powder Mix",
    packs: [
      { size: "50g", price: 30 },
      { size: "100g", price: 60 },
      { size: "200g", price: 120 },
      { size: "250g", price: 150, available: false },
    ]
  },
  {
    id: "spm005",
    name: "ரசம் தூள் (Rasam Thool)",
    category: "Spice Powders & Masalas",
    image: placeholderImg,
    description: "Rasam Powder Mix",
    packs: [
      { size: "50g", price: 37 },
      { size: "100g", price: 73 },
      { size: "150g", price: 110 },
      { size: "250g", price: 183, available: false },
    ]
  },
  {
    id: "spm006",
    name: "குழம்பு மசாலா (Kuzhambu Masala)",
    category: "Spice Powders & Masalas",
    image: placeholderImg,
    description: "Curry Masala Powder",
    packs: [
      { size: "50g", price: 33 },
      { size: "100g", price: 65 },
      { size: "200g", price: 130 },
      { size: "250g", price: 163, available: false },
    ]
  },
  {
    id: "spm007",
    name: "சிக்கன் மசாலா (Chicken Masala)",
    category: "Spice Powders & Masalas",
    image: placeholderImg,
    description: "Chicken Masala Powder",
    packs: [
      { size: "50g", price: 50 },
      { size: "100g", price: 100 },
      { size: "250g", price: 250, available: false },
    ]
  },
  {
    id: "spm008",
    name: "மட்டன் மசாலா (Mutton Masala)",
    category: "Spice Powders & Masalas",
    image: placeholderImg,
    description: "Mutton Masala Powder",
    packs: [
      { size: "50g", price: 55 },
      { size: "100g", price: 110 },
      { size: "250g", price: 275, available: false },
    ]
  },

  // --- Cold-Pressed Oils & Ghee ---
  {
    id: "cpg001",
    name: "நெய் - நாட்டு மாடு (Ghee – Native Cow Ghee)",
    category: "Cold-Pressed Oils & Ghee",
    image: placeholderImg,
    description: "Native Cow Ghee",
    packs: [
      { size: "250ml", price: 400 },
      { size: "500ml", price: 800 },
      { size: "1 Litre", price: 1600, available: false },
    ]
  },
  {
    id: "cpg002",
    name: "கடலை எண்ணெய் (Kadalai Ennai)",
    category: "Cold-Pressed Oils & Ghee",
    image: placeholderImg,
    description: "Groundnut Oil / Peanut Oil",
    packs: [
      { size: "250ml", price: 85 },
      { size: "500ml", price: 170 },
      { size: "1 Litre", price: 340 },
    ]
  },
  {
    id: "cpg003",
    name: "தேங்காய் எண்ணெய் (Thengai Ennai)",
    category: "Cold-Pressed Oils & Ghee",
    image: coconutOilImg,
    description: "Coconut Oil",
    packs: [
      { size: "250ml", price: 90 },
      { size: "500ml", price: 180 },
      { size: "1 Litre", price: 360 },
    ]
  },
  {
    id: "cpg004",
    name: "விளக்கெண்ணெய் (Vilakku Ennai)",
    category: "Cold-Pressed Oils & Ghee",
    image: placeholderImg, // Often Castor Oil, but can be Gingelly for lamps. Clarify usage.
    description: "Castor Oil",
    packs: [
      { size: "250ml", price: 140 },
      { size: "500ml", price: 280 },
      { size: "1 Litre", price: 560, available: false },
    ]
  },
  {
    id: "cpg005",
    name: "நல்லெண்ணெய் (Nallenai)",
    category: "Cold-Pressed Oils & Ghee",
    image: sesameOilImg,
    description: "Gingelly Oil / Sesame Oil",
    packs: [
      { size: "250ml", price: 98 },
      { size: "500ml", price: 195 },
      { size: "1 Litre", price: 390 },
    ]
  },

  // --- Dals & Pulses (Paruppu & Payaru) ---
  {
    id: "dpp001",
    name: "பாசிப்பருப்பு (Pasiparuppu)",
    category: "Dals & Pulses (Paruppu & Payaru)",
    image: placeholderImg,
    description: "Moong Dal / Split Green Gram",
    packs: [
      { size: "500g", price: 80 },
      { size: "1 Kg", price: 160 },
      { size: "2 Kg", price: 320, available: false },
    ]
  },
  {
    id: "dpp002",
    name: "துவரம் பருப்பு (Thuvaram Paruppu)",
    category: "Dals & Pulses (Paruppu & Payaru)",
    image: placeholderImg,
    description: "Toor Dal / Pigeon Peas",
    packs: [
      { size: "500g", price: 95 },
      { size: "1 Kg", price: 190 },
      { size: "2 Kg", price: 380, available: false },
    ]
  },
  {
    id: "dpp003",
    name: "கொள்ளு (Kollu)",
    category: "Dals & Pulses (Paruppu & Payaru)",
    image: placeholderImg,
    description: "Horse Gram",
    packs: [
      { size: "500g", price: 75 },
      { size: "1 Kg", price: 150 },
      { size: "2 Kg", price: 300, available: false },
    ]
  },
  {
    id: "dpp004",
    name: "உளுந்து (Ulundhu)",
    category: "Dals & Pulses (Paruppu & Payaru)",
    image: placeholderImg,
    description: "Black Gram / Urad Dal",
    packs: [
      { size: "500g", price: 85 },
      { size: "1 Kg", price: 170 },
      { size: "2 Kg", price: 340, available: false },
    ]
  },
  {
    id: "dpp005",
    name: "சுண்டல் கடலை (Sundal Kadalai)",
    category: "Dals & Pulses (Paruppu & Payaru)",
    image: placeholderImg,
    description: "Brown Chana / Whole Bengal Gram",
    packs: [
      { size: "500g", price: 70 },
      { size: "1 Kg", price: 140 },
      { size: "2 Kg", price: 280, available: false },
    ]
  },
  {
    id: "dpp006",
    name: "வெள்ளை சுண்டல் கடலை (Vellai Sundal Kadalai)",
    category: "Dals & Pulses (Paruppu & Payaru)",
    image: placeholderImg,
    description: "White Chana / White Chickpeas",
    packs: [
      { size: "500g", price: 75 },
      { size: "1 Kg", price: 150 },
      { size: "2 Kg", price: 300, available: false },
    ]
  },

  // --- Herbal & Special Products ---
  {
    id: "hsp001",
    name: "ஹேர் ஆயில் (Hair Oil)",
    category: "Herbal & Special Products",
    image: placeholderImg,
    description: "Herbal Hair Oil",
    packs: [{ size: "200ml", price: 250 }]
  },
  {
    id: "hsp002",
    name: "பழங்கள் கண்டு பொடி (Pazhangal Kandu Podi)",
    category: "Herbal & Special Products",
    image: placeholderImg,
    description: "Herbal Fruit & Roots Powder Mix",
    packs: [{ size: "100g", price: 180 }]
  },

];

export const products = catalog.map(product => ({
  ...product,
  isAvailable: product.isAvailable ?? true,
  quantities: product.packs.map(({ size, price, available = true }) => ({
    id: product.id + "-" + size.toLowerCase().replaceAll(" ", ""),
    size,
    price,
    available,
  })),
}));
