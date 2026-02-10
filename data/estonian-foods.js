// ================================
// ESTONIAN FOODS DATABASE - 170+ ITEMS
// ================================

const ESTONIAN_FOODS = [
    // === LIHA (marked popular items) ===
    { name: "Kana rind", calories: 165, protein: 31, carbs: 0, fats: 3.6, category: "liha", popular: true },
    { name: "Kana kints", calories: 172, protein: 28, carbs: 0, fats: 5.7, category: "liha", popular: true },
    { name: "Kana tiib", calories: 203, protein: 30, carbs: 0, fats: 8.1, category: "liha" },
    { name: "Kalkuni rind", calories: 135, protein: 30, carbs: 0, fats: 0.7, category: "liha" },
    { name: "Sealiha rind", calories: 242, protein: 27, carbs: 0, fats: 14, category: "liha" },
    { name: "Veiseliha rind", calories: 250, protein: 26, carbs: 0, fats: 15, category: "liha" },
    { name: "Hakiliha sega", calories: 250, protein: 17, carbs: 0, fats: 20, category: "liha", popular: true },
    { name: "Grillvorst", calories: 301, protein: 12, carbs: 3, fats: 27, category: "liha" },
    { name: "Sink", calories: 145, protein: 21, carbs: 1.5, fats: 6, category: "liha", popular: true },
    { name: "Bacon", calories: 541, protein: 37, carbs: 1.4, fats: 42, category: "liha" },
    { name: "Verivorst", calories: 379, protein: 15, carbs: 19, fats: 28, category: "eesti_toit" },
    { name: "Maksavorst", calories: 310, protein: 14, carbs: 5, fats: 26, category: "eesti_toit" },
    
    // === KALA ===
    { name: "Lõhe", calories: 208, protein: 20, carbs: 0, fats: 13, category: "kala", popular: true },
    { name: "Tuunikala konservis", calories: 116, protein: 26, carbs: 0, fats: 0.8, category: "kala", popular: true },
    { name: "Forell", calories: 119, protein: 20, carbs: 0, fats: 3.5, category: "kala" },
    { name: "Räim", calories: 158, protein: 17, carbs: 0, fats: 9.6, category: "kala" },
    { name: "Heeringas", calories: 158, protein: 18, carbs: 0, fats: 9, category: "kala" },
    { name: "Tursa", calories: 82, protein: 18, carbs: 0, fats: 0.7, category: "kala" },
    { name: "Krevett", calories: 99, protein: 24, carbs: 0.2, fats: 0.3, category: "kala" },
    
    // === PIIMATOOTED ===
    { name: "Piim 2.5%", calories: 50, protein: 3.3, carbs: 4.7, fats: 2.5, category: "piim", popular: true },
    { name: "Piim 3.5%", calories: 64, protein: 3.3, carbs: 4.7, fats: 3.5, category: "piim" },
    { name: "Piim 0.5%", calories: 35, protein: 3.4, carbs: 4.8, fats: 0.5, category: "piim" },
    { name: "Kohupiim 5%", calories: 105, protein: 16.5, carbs: 3, fats: 5, category: "piim", popular: true },
    { name: "Kohupiim 9%", calories: 159, protein: 16.7, carbs: 2, fats: 9, category: "piim" },
    { name: "Kohupiim 0.2%", calories: 76, protein: 18, carbs: 3.3, fats: 0.2, category: "piim" },
    { name: "Kreeka jogurt 10%", calories: 133, protein: 3.5, carbs: 5, fats: 10, category: "piim" },
    { name: "Kreeka jogurt 2%", calories: 59, protein: 10.3, carbs: 3.6, fats: 1.9, category: "piim", popular: true },
    { name: "Jogurt", calories: 61, protein: 5, carbs: 7, fats: 1.5, category: "piim" },
    { name: "Kefir", calories: 56, protein: 3, carbs: 4, fats: 3.2, category: "piim" },
    { name: "Hapukoor 20%", calories: 193, protein: 2.8, carbs: 3.5, fats: 20, category: "piim" },
    { name: "Juust Edam", calories: 357, protein: 25, carbs: 1.4, fats: 28, category: "piim" },
    { name: "Juust Gouda", calories: 356, protein: 25, carbs: 2.2, fats: 27, category: "piim" },
    { name: "Juust Cheddar", calories: 403, protein: 23, carbs: 3.1, fats: 33, category: "piim" },
    { name: "Juust Mozzarella", calories: 280, protein: 28, carbs: 3.1, fats: 17, category: "piim" },
    { name: "Juust Feta", calories: 264, protein: 14, carbs: 4.1, fats: 21, category: "piim" },
    { name: "Või", calories: 717, protein: 0.9, carbs: 0.1, fats: 81, category: "piim" },
    
    // === MUNAD ===
    { name: "Muna keedetud", calories: 155, protein: 13, carbs: 1.1, fats: 11, category: "muna", popular: true },
    { name: "Muna praetud", calories: 196, protein: 14, carbs: 0.8, fats: 15, category: "muna" },
    { name: "Munavalge", calories: 52, protein: 11, carbs: 0.7, fats: 0.2, category: "muna" },
    { name: "Omlett", calories: 154, protein: 11, carbs: 2, fats: 12, category: "muna" },
    
    // === TERAVILJAD ===
    { name: "Riis valge keedetud", calories: 130, protein: 2.7, carbs: 28, fats: 0.3, category: "teravili", popular: true },
    { name: "Riis pruun keedetud", calories: 112, protein: 2.6, carbs: 24, fats: 0.9, category: "teravili" },
    { name: "Pasta keedetud", calories: 131, protein: 5, carbs: 25, fats: 1.1, category: "teravili", popular: true },
    { name: "Kartul keedetud", calories: 86, protein: 1.7, carbs: 20, fats: 0.1, category: "köögivili", popular: true },
    { name: "Kartul praetud", calories: 312, protein: 3.4, carbs: 41, fats: 15, category: "köögivili" },
    { name: "Bataat", calories: 86, protein: 1.6, carbs: 20, fats: 0.1, category: "köögivili" },
    { name: "Kaerahelbed", calories: 379, protein: 13, carbs: 67, fats: 6.5, category: "teravili", popular: true },
    { name: "Kaerapuder", calories: 68, protein: 2.4, carbs: 12, fats: 1.4, category: "teravili", popular: true },
    { name: "Must leib", calories: 259, protein: 8.5, carbs: 48, fats: 3.3, category: "eesti_toit", popular: true },
    { name: "Valge leib", calories: 265, protein: 9, carbs: 49, fats: 3.2, category: "teravili" },
    { name: "Sai", calories: 277, protein: 7.6, carbs: 51, fats: 4.2, category: "teravili" },
    { name: "Kvinoa keedetud", calories: 120, protein: 4.4, carbs: 21, fats: 1.9, category: "teravili" },
    { name: "Tatrapuder", calories: 92, protein: 3.4, carbs: 20, fats: 0.6, category: "teravili" },
    { name: "Kama", calories: 371, protein: 12, carbs: 60, fats: 7.5, category: "eesti_toit" },
    
    // === KAUNVILJAD & PÄHKLID ===
    { name: "Oad punased", calories: 127, protein: 8.7, carbs: 23, fats: 0.5, category: "kaunviljad" },
    { name: "Kikerhernes", calories: 164, protein: 8.9, carbs: 27, fats: 2.6, category: "kaunviljad" },
    { name: "Läätsed", calories: 116, protein: 9, carbs: 20, fats: 0.4, category: "kaunviljad" },
    { name: "Maapähklid", calories: 567, protein: 26, carbs: 16, fats: 49, category: "pähkel", popular: true },
    { name: "Mandlid", calories: 579, protein: 21, carbs: 22, fats: 50, category: "pähkel" },
    { name: "Kreeka pähklid", calories: 654, protein: 15, carbs: 14, fats: 65, category: "pähkel" },
    { name: "Cashew", calories: 553, protein: 18, carbs: 30, fats: 44, category: "pähkel" },
    
    // === KÖÖGIVILJAD ===
    { name: "Paprika", calories: 31, protein: 1, carbs: 6, fats: 0.3, category: "köögivili", popular: true },
    { name: "Tomat", calories: 18, protein: 0.9, carbs: 3.9, fats: 0.2, category: "köögivili", popular: true },
    { name: "Kurk", calories: 15, protein: 0.7, carbs: 3.6, fats: 0.1, category: "köögivili", popular: true },
    { name: "Salat", calories: 15, protein: 1.4, carbs: 2.9, fats: 0.2, category: "köögivili" },
    { name: "Brokkoli", calories: 34, protein: 2.8, carbs: 7, fats: 0.4, category: "köögivili", popular: true },
    { name: "Lillkapsas", calories: 25, protein: 1.9, carbs: 5, fats: 0.3, category: "köögivili" },
    { name: "Porgand", calories: 41, protein: 0.9, carbs: 10, fats: 0.2, category: "köögivili" },
    { name: "Sibul", calories: 40, protein: 1.1, carbs: 9, fats: 0.1, category: "köögivili" },
    { name: "Spinat", calories: 23, protein: 2.9, carbs: 3.6, fats: 0.4, category: "köögivili" },
    { name: "Kapsas", calories: 25, protein: 1.3, carbs: 6, fats: 0.1, category: "köögivili" },
    { name: "Hapukapsas", calories: 19, protein: 0.9, carbs: 4.3, fats: 0.1, category: "eesti_toit" },
    { name: "Avokaado", calories: 160, protein: 2, carbs: 9, fats: 15, category: "puuvili", popular: true },
    { name: "Mais", calories: 86, protein: 3.3, carbs: 19, fats: 1.4, category: "köögivili" },
    
    // === PUUVILJAD ===
    { name: "Õun", calories: 52, protein: 0.3, carbs: 14, fats: 0.2, category: "puuvili", popular: true },
    { name: "Banaan", calories: 89, protein: 1.1, carbs: 23, fats: 0.3, category: "puuvili", popular: true },
    { name: "Apelsin", calories: 47, protein: 0.9, carbs: 12, fats: 0.1, category: "puuvili" },
    { name: "Mandarin", calories: 53, protein: 0.8, carbs: 13, fats: 0.3, category: "puuvili" },
    { name: "Maasikas", calories: 32, protein: 0.7, carbs: 8, fats: 0.3, category: "puuvili" },
    { name: "Mustikas", calories: 57, protein: 0.7, carbs: 14, fats: 0.3, category: "puuvili" },
    { name: "Vaarik", calories: 52, protein: 1.2, carbs: 12, fats: 0.7, category: "puuvili" },
    { name: "Pirn", calories: 57, protein: 0.4, carbs: 15, fats: 0.1, category: "puuvili" },
    
    // === KIIRTOIT & RESTORANID ===
    { name: "Hesburger Big Tasty", calories: 720, protein: 35, carbs: 52, fats: 42, category: "kiirtoit" },
    { name: "Hesburger Juustu", calories: 450, protein: 24, carbs: 38, fats: 22, category: "kiirtoit" },
    { name: "McDonald's Big Mac", calories: 563, protein: 27, carbs: 45, fats: 30, category: "kiirtoit" },
    { name: "McDonald's Pomm suur", calories: 510, protein: 6, carbs: 66, fats: 24, category: "kiirtoit" },
    { name: "KFC Chicken 3tk", calories: 720, protein: 54, carbs: 36, fats: 38, category: "kiirtoit" },
    { name: "Subway 15cm kana", calories: 320, protein: 23, carbs: 46, fats: 5, category: "kiirtoit" },
    { name: "Pizza viil", calories: 266, protein: 11, carbs: 33, fats: 10, category: "kiirtoit" },
    { name: "Kebab", calories: 574, protein: 25, carbs: 58, fats: 28, category: "kiirtoit" },
    { name: "Burger", calories: 540, protein: 28, carbs: 44, fats: 28, category: "kiirtoit" },
    { name: "Friikartulid 200g", calories: 365, protein: 4.3, carbs: 48, fats: 17, category: "kiirtoit" },
    
    // === MAGUSTOIT ===
    { name: "Šokolaad piima", calories: 535, protein: 7.6, carbs: 59, fats: 30, category: "magustoit" },
    { name: "Šokolaad tume", calories: 598, protein: 7.8, carbs: 46, fats: 43, category: "magustoit" },
    { name: "Jäätis", calories: 207, protein: 3.5, carbs: 24, fats: 11, category: "magustoit" },
    { name: "Küpsis", calories: 502, protein: 6.3, carbs: 67, fats: 24, category: "magustoit" },
    { name: "Kook viil", calories: 380, protein: 6, carbs: 44, fats: 20, category: "magustoit" },
    { name: "Krõpsud", calories: 536, protein: 6.6, carbs: 53, fats: 33, category: "magustoit" },
    
    // === JOOGID ===
    { name: "Kohv must", calories: 2, protein: 0.3, carbs: 0, fats: 0, category: "jook", popular: true },
    { name: "Kohv piimaga", calories: 30, protein: 1.7, carbs: 2.4, fats: 1.2, category: "jook", popular: true },
    { name: "Cappuccino", calories: 74, protein: 4, carbs: 6, fats: 4, category: "jook" },
    { name: "Latte", calories: 103, protein: 5.5, carbs: 8, fats: 5.5, category: "jook" },
    { name: "Tee", calories: 1, protein: 0, carbs: 0.3, fats: 0, category: "jook" },
    { name: "Mahl õuna", calories: 46, protein: 0.1, carbs: 11, fats: 0.1, category: "jook" },
    { name: "Mahl apelsini", calories: 45, protein: 0.7, carbs: 10, fats: 0.2, category: "jook" },
    { name: "Coca Cola", calories: 42, protein: 0, carbs: 10.6, fats: 0, category: "jook" },
    { name: "Coca Cola Zero", calories: 0, protein: 0, carbs: 0, fats: 0, category: "jook" },
    { name: "Proteiinišeik", calories: 103, protein: 20, carbs: 3.2, fats: 1.5, category: "jook", popular: true },
    { name: "Smuuti", calories: 90, protein: 1.5, carbs: 21, fats: 0.5, category: "jook" },
    
    // === VALMISTOIT ===
    { name: "Rimi Caesar salat", calories: 180, protein: 8, carbs: 12, fats: 12, category: "valmistoit" },
    { name: "Rimi nuggets 6tk", calories: 285, protein: 18, carbs: 22, fats: 14, category: "valmistoit" },
    { name: "Selver sushi 8tk", calories: 320, protein: 12, carbs: 58, fats: 4, category: "valmistoit" },
    { name: "Rimi wrap kana", calories: 380, protein: 22, carbs: 42, fats: 14, category: "valmistoit" },
    
    // === ÕLID ===
    { name: "Oliiviõli", calories: 884, protein: 0, carbs: 0, fats: 100, category: "õli" },
    { name: "Võiõli", calories: 884, protein: 0, carbs: 0, fats: 100, category: "õli" },
    { name: "Majonees", calories: 680, protein: 1.2, carbs: 2.7, fats: 75, category: "õli" },
    { name: "Ketsup", calories: 112, protein: 1.2, carbs: 25, fats: 0.1, category: "õli" },
    
    // === SPORDUTOOTED ===
    { name: "Whey protein 30g", calories: 120, protein: 24, carbs: 3, fats: 1.5, category: "sport", popular: true },
    { name: "Proteiinibatoon", calories: 200, protein: 20, carbs: 18, fats: 6, category: "sport" },
    { name: "BCAA jook", calories: 10, protein: 2, carbs: 0, fats: 0, category: "sport" },
];

// Category translations
const CATEGORY_NAMES = {
    "liha": "🥩 Liha",
    "kala": "🐟 Kala",
    "piim": "🥛 Piimatooted",
    "muna": "🥚 Munad",
    "teravili": "🌾 Teraviljad",
    "kaunviljad": "🫘 Kaunviljad",
    "pähkel": "🥜 Pähklid",
    "köögivili": "🥬 Köögiviljad",
    "puuvili": "🍎 Puuviljad",
    "eesti_toit": "🇪🇪 Eesti Toit",
    "kiirtoit": "🍔 Kiirtoit",
    "valmistoit": "🍱 Valmistoit",
    "magustoit": "🍰 Magustoit",
    "jook": "☕ Joogid",
    "õli": "🧈 Õlid",
    "sport": "💪 Spordutooted"
};

// Meal type translations
const MEAL_TYPES = {
    "breakfast": "🌅 Hommikusöök",
    "lunch": "🌞 Lõuna",
    "dinner": "🌙 Õhtusöök",
    "snack": "🍪 Snäkk"
};

// Search function
function searchEstonianFoods(query) {
    if (!query || query.length < 2) return [];
    
    const searchTerm = query.toLowerCase().trim();
    
    // Exact matches first
    const exactMatches = ESTONIAN_FOODS.filter(food => 
        food.name.toLowerCase() === searchTerm
    );
    
    // Partial matches
    const partialMatches = ESTONIAN_FOODS.filter(food => 
        food.name.toLowerCase().includes(searchTerm) &&
        !exactMatches.includes(food)
    );
    
    return [...exactMatches, ...partialMatches].slice(0, 20);
}

// Get food by name
function getFoodByName(name) {
    return ESTONIAN_FOODS.find(food => 
        food.name.toLowerCase() === name.toLowerCase()
    );
}

// Calculate portion
function calculatePortion(food, grams) {
    const multiplier = grams / 100;
    return {
        name: `${food.name} (${grams}g)`,
        calories: Math.round(food.calories * multiplier),
        protein: Math.round(food.protein * multiplier * 10) / 10,
        carbs: Math.round(food.carbs * multiplier * 10) / 10,
        fats: Math.round(food.fats * multiplier * 10) / 10,
        grams: grams
    };
}

// Get popular foods
function getPopularFoods() {
    return ESTONIAN_FOODS.filter(food => food.popular === true);
}

// Get by category
function getFoodsByCategory(category) {
    return ESTONIAN_FOODS.filter(food => food.category === category);
}

// Get all categories
function getAllCategories() {
    const categories = [...new Set(ESTONIAN_FOODS.map(food => food.category))];
    return categories.map(cat => ({
        id: cat,
        name: CATEGORY_NAMES[cat] || cat,
        count: ESTONIAN_FOODS.filter(f => f.category === cat).length
    })).sort((a, b) => b.count - a.count);
}