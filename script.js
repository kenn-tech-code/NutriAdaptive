// ============================================================================
// 1. GLOBAL & PHILIPPINE-FOCUSED 240-MEAL DATABASE ($, $$, $$$ BUDGET TIERS)
// ============================================================================
const MEAL_TEMPLATES = {
  Breakfast: [
    // BUDGET ($) - PHILIPPINE & GLOBAL AFFORDABLE
    {
      base: "Tortang Talong with Steamed Brown Rice & Sliced Tomatoes",
      origin: "Philippines",
      budget: "$",
      estCost: "₱65 (~$1.20)",
      conditions: ["diet", "satiety", "cravings"],
      cravingTags: ["savory", "comfort"],
      calories: 360, protein: 19, carbs: 44, fats: 11, prepTime: "12 mins",
      ingredients: ["Grilled eggplant", "2 whole eggs", "1/2 cup brown rice", "Fresh tomatoes", "Calamansi"],
      rationale: "Eggplant fiber slows digestion for lasting fullness while affordable whole eggs supply complete amino acids and choline for morning focus.",
      keyNutrients: ["Choline", "Soluble Fiber", "Potassium"],
    },
    {
      base: "Malunggay Pandesal with Scrambled Egg Whites & Kesong Puti",
      origin: "Philippines",
      budget: "$",
      estCost: "₱75 (~$1.35)",
      conditions: ["satiety", "fitness", "diet"],
      cravingTags: ["comfort", "savory"],
      calories: 350, protein: 28, carbs: 39, fats: 9, prepTime: "8 mins",
      ingredients: ["2 whole-wheat malunggay pandesal", "Egg whites", "Light white cheese", "Tomato slices"],
      rationale: "Combines slow-digesting dairy and egg protein with moringa-enriched bread for steady morning energy without heavy grease.",
      keyNutrients: ["Casein Protein", "Iron", "B-Vitamins"],
    },
    {
      base: "Warm Champorado Oats with Dark Cacao & Flaked Dilis",
      origin: "Philippines",
      budget: "$",
      estCost: "₱60 (~$1.10)",
      conditions: ["cravings", "sleep", "satiety"],
      cravingTags: ["sweet", "comfort", "crunchy"],
      calories: 370, protein: 17, carbs: 54, fats: 9, prepTime: "10 mins",
      ingredients: ["Rolled oats", "Pure tablea cacao", "Low-fat milk", "Crispy anchovy flakes (dilis)"],
      rationale: "Reimagines classic Filipino champorado with high-fiber oats and pure tablea magnesium to satisfy sweet-salty cravings and fight fatigue.",
      keyNutrients: ["Magnesium", "Calcium", "Beta-Glucan Fiber"],
    },
    {
      base: "Banana Peanut Butter Overnight Oats with Chia Seeds",
      origin: "Global (North America)",
      budget: "$",
      estCost: "₱70 (~$1.25)",
      conditions: ["sleep", "satiety", "fitness"],
      cravingTags: ["sweet", "comfort"],
      calories: 390, protein: 18, carbs: 51, fats: 13, prepTime: "5 mins",
      ingredients: ["Rolled oats", "Lakatan banana", "Natural peanut butter", "Chia seeds", "Soy milk"],
      rationale: "Bananas and oats supply natural tryptophan, potassium, and magnesium to restore energy after short sleep.",
      keyNutrients: ["Potassium", "Magnesium", "Omega-3 ALA"],
    },
    // MODERATE ($$) - PHILIPPINE & GLOBAL
    {
      base: "Lean Beef Tapa, Garlic Cauliflower-Rice & Poached Egg",
      origin: "Philippines",
      budget: "$$",
      estCost: "₱165 (~$2.95)",
      conditions: ["fitness", "cravings", "satiety"],
      cravingTags: ["savory", "comfort"],
      calories: 450, protein: 39, carbs: 36, fats: 15, prepTime: "16 mins",
      ingredients: ["Trimmed beef sirloin tapa", "50/50 garlic rice & riced cauliflower", "Poached egg", "Atchara"],
      rationale: "Delivers classic tapsilog satisfaction with 39g protein and heme iron to support strength training and prevent midday crashes.",
      keyNutrients: ["Heme Iron", "Zinc", "Complete Protein"],
    },
    {
      base: "Daing na Bangus Belly with Red Rice & Ensaladang Mangga",
      origin: "Philippines",
      budget: "$$",
      estCost: "₱180 (~$3.20)",
      conditions: ["sleep", "fitness", "satiety"],
      cravingTags: ["savory", "crunchy", "refreshing"],
      calories: 470, protein: 35, carbs: 44, fats: 17, prepTime: "18 mins",
      ingredients: ["Pan-seared marinated milkfish", "Steamed red rice", "Green mango & tomato salad"],
      rationale: "Milkfish (bangus) is rich in Omega-3 fatty acids and Vitamin B12 that support cognitive alertness after sleep deprivation.",
      keyNutrients: ["Omega-3 Fatty Acids", "Vitamin B12", "Vitamin C"],
    },
    {
      base: "Japanese Tamagoyaki, Miso Soup & Steamed Edamame Bowl",
      origin: "Japan",
      budget: "$$",
      estCost: "₱170 (~$3.00)",
      conditions: ["diet", "sleep", "satiety"],
      cravingTags: ["savory", "comfort"],
      calories: 360, protein: 27, carbs: 34, fats: 12, prepTime: "14 mins",
      ingredients: ["Rolled Japanese omelet", "Warm miso broth with tofu", "Shelled edamame", "Brown rice"],
      rationale: "Warm fermented miso and high-protein soy calm morning digestion while keeping calories controlled.",
      keyNutrients: ["Gut Probiotics", "Isoflavones", "Choline"],
    },
    {
      base: "Matcha Berry Hydration Smoothie Bowl with Pumpkin Seeds",
      origin: "Global (Japan / Fusion)",
      budget: "$$",
      estCost: "₱175 (~$3.10)",
      conditions: ["sleep", "cravings", "diet"],
      cravingTags: ["refreshing", "sweet"],
      calories: 340, protein: 24, carbs: 45, fats: 8, prepTime: "7 mins",
      ingredients: ["Culinary matcha", "Whey/Pea protein", "Mixed berries", "Coconut water", "Pumpkin seeds"],
      rationale: "L-theanine in matcha pairs with gentle natural caffeine for calm alertness without jitters.",
      keyNutrients: ["L-Theanine", "Antioxidants", "Electrolytes"],
    },
    // PREMIUM ($$$) - PHILIPPINE & GLOBAL
    {
      base: "Smoked Norwegian Salmon, Hass Avocado & Poached Egg Sourdough",
      origin: "Global (Nordic / Cafe)",
      budget: "$$$",
      estCost: "₱390 (~$6.90)",
      conditions: ["sleep", "fitness", "satiety"],
      cravingTags: ["savory", "crunchy"],
      calories: 440, protein: 31, carbs: 32, fats: 21, prepTime: "10 mins",
      ingredients: ["Artisan sourdough", "Wild smoked salmon", "Hass avocado", "2 poached eggs", "Capers"],
      rationale: "High-grade marine Omega-3s and monounsaturated fats reduce inflammation and sustain deep satiety.",
      keyNutrients: ["Omega-3 EPA/DHA", "Vitamin D", "Monounsaturated Fats"],
    },
    {
      base: "Grilled Sugpo Prawns, Soft-Scrambled Eggs & Truffle Mushroom Toast",
      origin: "Philippines / European Fusion",
      budget: "$$$",
      estCost: "₱420 (~$7.50)",
      conditions: ["fitness", "diet", "cravings"],
      cravingTags: ["savory", "comfort"],
      calories: 410, protein: 38, carbs: 29, fats: 15, prepTime: "15 mins",
      ingredients: ["Tiger prawns (sugpo)", "Pasture-raised eggs", "Sauteed shiitake mushrooms", "Multigrain brioche"],
      rationale: "Ultra-lean prawn protein and ergothioneine antioxidants from mushrooms fuel recovery with restaurant-level flavor.",
      keyNutrients: ["Astaxanthin", "Selenium", "Complete Amino Acids"],
    },
    {
      base: "Acai, Manuka Honey & Almond Butter Superfood Protein Bowl",
      origin: "Global (Brazil)",
      budget: "$$$",
      estCost: "₱360 (~$6.40)",
      conditions: ["cravings", "sleep", "diet"],
      cravingTags: ["sweet", "refreshing", "crunchy"],
      calories: 390, protein: 25, carbs: 46, fats: 13, prepTime: "6 mins",
      ingredients: ["Organic acai puree", "Vanilla whey isolate", "Roasted almond butter", "Cacao nibs", "Berries"],
      rationale: "Dense anthocyanin polyphenols combat oxidative fatigue while satisfying sweet smoothie cravings.",
      keyNutrients: ["Anthocyanins", "Vitamin E", "Magnesium"],
    },
    {
      base: "Steak & Eggs Breakfast Skillet with Herb Roasted Baby Potatoes",
      origin: "Global (American Steakhouse)",
      budget: "$$$",
      estCost: "₱460 (~$8.20)",
      conditions: ["fitness", "satiety", "cravings"],
      cravingTags: ["savory", "comfort"],
      calories: 520, protein: 46, carbs: 34, fats: 22, prepTime: "18 mins",
      ingredients: ["USDA tenderloin medallions", "2 sunny-side eggs", "Rosemary baby potatoes", "Baby spinach"],
      rationale: "Delivers 46g of muscle-building protein, natural creatine, and potassium for peak physical performance.",
      keyNutrients: ["Natural Creatine", "Heme Iron", "Potassium"],
    },
  ],

  Lunch: [
    // BUDGET ($)
    {
      base: "Ginisang Monggo with Malunggay, Tinapa Flakes & Brown Rice",
      origin: "Philippines",
      budget: "$",
      estCost: "₱75 (~$1.35)",
      conditions: ["satiety", "diet", "sleep"],
      cravingTags: ["comfort", "savory"],
      calories: 430, protein: 26, carbs: 58, fats: 9, prepTime: "20 mins",
      ingredients: ["Mung beans (monggo)", "Malunggay leaves", "Flaked smoked fish (tinapa)", "1 cup brown rice"],
      rationale: "Mung beans deliver 15g of plant fiber and folate, triggering long-lasting fullness hormones on a student-friendly budget.",
      keyNutrients: ["Prebiotic Fiber", "Folate", "Plant & Fish Protein"],
    },
    {
      base: "Sardines in Tomato Sauce with Pechay & Garlic Red Rice",
      origin: "Philippines",
      budget: "$",
      estCost: "₱65 (~$1.15)",
      conditions: ["sleep", "fitness", "diet"],
      cravingTags: ["savory", "comfort"],
      calories: 410, protein: 29, carbs: 46, fats: 12, prepTime: "10 mins",
      ingredients: ["Spanish-style or tomato sardines", "Steamed pechay", "Garlic red rice", "Calamansi"],
      rationale: "Sardines are one of the highest natural sources of Omega-3s, Vitamin D, and calcium to restore brain energy after poor sleep.",
      keyNutrients: ["Omega-3 EPA/DHA", "Calcium", "Vitamin D"],
    },
    {
      base: "Crispy Tokwa't Baboy (Air-Fried Tofu & Lean Pork) with Kangkong",
      origin: "Philippines",
      budget: "$",
      estCost: "₱85 (~$1.50)",
      conditions: ["cravings", "satiety", "fitness"],
      cravingTags: ["crunchy", "savory"],
      calories: 440, protein: 33, carbs: 34, fats: 18, prepTime: "15 mins",
      ingredients: ["Crispy air-fried tofu", "Lean boiled pork tenderloin", "Vinegar-soy onion dressing", "Adobong kangkong"],
      rationale: "Satisfies crunchy, savory pulutan-style cravings with high protein and low sugar.",
      keyNutrients: ["Soy Isoflavones", "Vitamin B1", "Iron"],
    },
    {
      base: "Crispy Roasted Chickpea & Avocado Crunch Wrap",
      origin: "Global (Mediterranean / Fusion)",
      budget: "$",
      estCost: "₱95 (~$1.70)",
      conditions: ["cravings", "satiety", "diet"],
      cravingTags: ["crunchy", "savory"],
      calories: 440, protein: 19, carbs: 48, fats: 18, prepTime: "15 mins",
      ingredients: ["Spiced roasted chickpeas", "Whole-wheat wrap", "Mashed avocado", "Shredded cabbage"],
      rationale: "Delivers crispy texture and 13g fiber to keep hunger suppressed all afternoon.",
      keyNutrients: ["Resistant Starch", "Healthy Fats", "Folate"],
    },
    // MODERATE ($$)
    {
      base: "Grilled Chicken Inasal Breast with Atchara & Java Brown Rice",
      origin: "Philippines (Bacolod)",
      budget: "$$",
      estCost: "₱175 (~$3.10)",
      conditions: ["fitness", "cravings", "satiety"],
      cravingTags: ["savory", "comfort"],
      calories: 510, protein: 46, carbs: 50, fats: 13, prepTime: "22 mins",
      ingredients: ["Lemongrass-calamansi chicken breast", "Pickled papaya atchara", "Turmeric brown rice"],
      rationale: "Chargrilled lean chicken provides 46g protein for muscle repair while pickled papaya aids digestion.",
      keyNutrients: ["Lean Protein", "Digestive Enzymes", "Curcumin"],
    },
    {
      base: "Skinless Pork & Chicken Adobo Bowl with Egg & Steamed Okra",
      origin: "Philippines",
      budget: "$$",
      estCost: "₱165 (~$2.95)",
      conditions: ["satiety", "fitness", "cravings"],
      cravingTags: ["savory", "comfort"],
      calories: 520, protein: 44, carbs: 45, fats: 17, prepTime: "25 mins",
      ingredients: ["Chicken breast & lean pork tenderloin", "Boiled egg", "Steamed okra", "Brown rice"],
      rationale: "Soluble fiber from okra slows gastric emptying while double animal protein keeps you full for 5+ hours.",
      keyNutrients: ["Complete Protein", "Soluble Fiber", "Zinc"],
    },
    {
      base: "Korean Spicy Gochujang Turkey & Crisp Lettuce Wraps",
      origin: "South Korea",
      budget: "$$",
      estCost: "₱185 (~$3.30)",
      conditions: ["diet", "cravings", "fitness"],
      cravingTags: ["crunchy", "savory"],
      calories: 380, protein: 37, carbs: 28, fats: 12, prepTime: "15 mins",
      ingredients: ["Lean ground turkey", "Crisp romaine leaves", "Sauteed zucchini", "Light gochujang", "Sesame"],
      rationale: "Satisfies bold spicy takeout cravings while crunchy lettuce wraps keep calories low.",
      keyNutrients: ["Niacin", "Capsaicin", "Selenium"],
    },
    {
      base: "Sweet Potato & Black Bean Power Burrito Bowl",
      origin: "Mexico",
      budget: "$$",
      estCost: "₱170 (~$3.00)",
      conditions: ["fitness", "satiety", "cravings"],
      cravingTags: ["comfort", "savory"],
      calories: 550, protein: 31, carbs: 72, fats: 14, prepTime: "20 mins",
      ingredients: ["Roasted sweet potato", "Black beans", "Brown rice", "Pico de gallo", "Greek yogurt crema"],
      rationale: "Slow-release complex carbs and 16g fiber fuel workouts and satisfy heavy carb cravings cleanly.",
      keyNutrients: ["Beta-Carotene", "Magnesium", "Complex Carbs"],
    },
    // PREMIUM ($$$)
    {
      base: "Grilled Norwegian Salmon, Tricolor Quinoa & Asparagus Bowl",
      origin: "Global (Mediterranean)",
      budget: "$$$",
      estCost: "₱440 (~$7.80)",
      conditions: ["fitness", "diet", "sleep"],
      cravingTags: ["savory", "refreshing"],
      calories: 540, protein: 42, carbs: 44, fats: 20, prepTime: "20 mins",
      ingredients: ["Norwegian salmon fillet", "Tricolor quinoa", "Grilled asparagus", "Lemon herb olive oil"],
      rationale: "Premium Omega-3 fatty acids and complete protein accelerate muscle and brain recovery.",
      keyNutrients: ["Omega-3 EPA/DHA", "Complete Amino Acids", "Folate"],
    },
    {
      base: "Hawaiian Ahi Tuna Poke Bowl with Avocado, Edamame & Mango",
      origin: "Global (Hawaii / Japan)",
      budget: "$$$",
      estCost: "₱410 (~$7.30)",
      conditions: ["diet", "cravings", "sleep"],
      cravingTags: ["refreshing", "savory", "sweet"],
      calories: 460, protein: 39, carbs: 48, fats: 13, prepTime: "12 mins",
      ingredients: ["Sashimi-grade yellowfin tuna", "Sushi brown rice", "Avocado", "Edamame", "Ripe mango"],
      rationale: "Raw sushi-grade tuna delivers lean marine protein and selenium while refreshing fruit and avocado curb cravings.",
      keyNutrients: ["Selenium", "Lean Marine Protein", "Vitamin E"],
    },
    {
      base: "Wagyu Beef & Broccoli Stir-Fry with Jasmine Cauliflower Rice",
      origin: "Japan / Philippines Fusion",
      budget: "$$$",
      estCost: "₱490 (~$8.70)",
      conditions: ["fitness", "cravings", "satiety"],
      cravingTags: ["savory", "comfort"],
      calories: 520, protein: 43, carbs: 36, fats: 21, prepTime: "16 mins",
      ingredients: ["Seared Wagyu sirloin cubes", "Broccoli florets", "Cauliflower-jasmine rice", "Garlic ginger glaze"],
      rationale: "Rich in bioavailable iron and zinc for peak strength recovery with half the glycemic load of pure white rice.",
      keyNutrients: ["Heme Iron", "Zinc", "Sulforaphane"],
    },
    {
      base: "Garlic Butter King Prawns & Squid Ink Quinoa Paella",
      origin: "Spain / Philippines",
      budget: "$$$",
      estCost: "₱470 (~$8.40)",
      conditions: ["satiety", "fitness", "cravings"],
      cravingTags: ["savory", "comfort"],
      calories: 490, protein: 41, carbs: 47, fats: 14, prepTime: "24 mins",
      ingredients: ["King prawns", "Calamari rings", "Protein-rich quinoa", "Bell peppers", "Saffron broth"],
      rationale: "High-protein seafood paired with complete-protein quinoa keeps you satisfied for hours.",
      keyNutrients: ["Iodine", "Complete Plant-Marine Protein", "Vitamin B12"],
    },
  ],

  Dinner: [
    // BUDGET ($)
    {
      base: "Ginger Garlic Chicken Tinola with Sayote & Malunggay",
      origin: "Philippines",
      budget: "$",
      estCost: "₱90 (~$1.60)",
      conditions: ["sleep", "satiety", "diet"],
      cravingTags: ["comfort", "refreshing"],
      calories: 380, protein: 37, carbs: 28, fats: 11, prepTime: "22 mins",
      ingredients: ["Skinless chicken breast/thigh", "Chayote (sayote)", "Malunggay leaves", "Fresh ginger broth"],
      rationale: "Warm ginger broth calms the stomach before bedtime while high-water sayote and lean chicken deliver deep fullness.",
      keyNutrients: ["Gingerol", "Electrolytes", "Lean Protein"],
    },
    {
      base: "Tamarind Fish Sinigang with Kangkong, Radish & Okra",
      origin: "Philippines",
      budget: "$",
      estCost: "₱95 (~$1.70)",
      conditions: ["diet", "satiety", "sleep"],
      cravingTags: ["refreshing", "comfort"],
      calories: 350, protein: 35, carbs: 30, fats: 8, prepTime: "25 mins",
      ingredients: ["White fish fillet / bangus", "Tamarind broth", "Radish (labanos)", "Okra", "Kangkong"],
      rationale: "Broth-based meals slow down eating pace and physically stretch stomach fullness receptors for just 350 calories.",
      keyNutrients: ["Hydrating Electrolytes", "Soluble Fiber", "Vitamin C"],
    },
    {
      base: "Pinakbet with Lean Pork Strips, Squash & Ampalaya",
      origin: "Philippines (Ilocos)",
      budget: "$",
      estCost: "₱85 (~$1.50)",
      conditions: ["diet", "satiety", "sleep"],
      cravingTags: ["savory", "comfort"],
      calories: 370, protein: 27, carbs: 36, fats: 12, prepTime: "20 mins",
      ingredients: ["Kalabasa (squash)", "Ampalaya", "Sitaw", "Okra", "Lean pork tenderloin strips"],
      rationale: "Ampalaya supports steady blood sugar while beta-carotene squash and fiber keep evening hunger flat.",
      keyNutrients: ["Beta-Carotene", "Blood-Sugar Polypeptides", "Fiber"],
    },
    {
      base: "Cauliflower Fried Rice with Garlic Tofu & Green Peas",
      origin: "Global (Asian Fusion)",
      budget: "$",
      estCost: "₱80 (~$1.45)",
      conditions: ["cravings", "diet", "satiety"],
      cravingTags: ["savory", "comfort"],
      calories: 360, protein: 26, carbs: 30, fats: 14, prepTime: "15 mins",
      ingredients: ["Riced cauliflower", "Pan-seared tofu", "Green peas", "Egg", "Sesame oil"],
      rationale: "Recreates takeout fried rice at half the calories using high-volume cruciferous vegetables.",
      keyNutrients: ["Plant Protein", "High-Volume Fiber", "Vitamin K"],
    },
    // MODERATE ($$)
    {
      base: "Herb Chicken Breast & Green Lentil Satiety Skillet",
      origin: "Global (Mediterranean)",
      budget: "$$",
      estCost: "₱180 (~$3.20)",
      conditions: ["satiety", "diet", "fitness"],
      cravingTags: ["savory", "comfort"],
      calories: 490, protein: 46, carbs: 42, fats: 12, prepTime: "25 mins",
      ingredients: ["Grilled chicken breast", "Green lentils", "Baby spinach", "Roasted garlic", "Cherry tomatoes"],
      rationale: "46g of lean protein + 14g of slow-digesting lentil fiber activates fullness hormones (GLP-1) overnight.",
      keyNutrients: ["High-Satiety Protein", "Prebiotic Fiber", "Iron"],
    },
    {
      base: "Sinuglaw (Grilled Lean Pork Belly & Tuna Ceviche) with Red Rice",
      origin: "Philippines (Mindanao)",
      budget: "$$",
      estCost: "₱195 (~$3.45)",
      conditions: ["fitness", "cravings", "satiety"],
      cravingTags: ["refreshing", "savory"],
      calories: 470, protein: 42, carbs: 38, fats: 16, prepTime: "20 mins",
      ingredients: ["Fresh yellowfin tuna kinilaw", "Trimmed grilled pork", "Calamansi & ginger", "Red rice"],
      rationale: "Combines zesty citrus-cured tuna with smoky grilled protein for massive satiety and flavor.",
      keyNutrients: ["Lean Marine Protein", "Vitamin C", "Potassium"],
    },
    {
      base: "Japanese Chicken Teriyaki with Steamed Bok Choy & Brown Rice",
      origin: "Japan",
      budget: "$$",
      estCost: "₱185 (~$3.30)",
      conditions: ["cravings", "fitness", "satiety"],
      cravingTags: ["sweet", "savory", "comfort"],
      calories: 480, protein: 41, carbs: 50, fats: 11, prepTime: "18 mins",
      ingredients: ["Glazed chicken breast", "Steamed bok choy", "Brown rice", "Toasted sesame seeds"],
      rationale: "Hits sweet-savory glaze cravings cleanly while refueling glycogen after evening workouts.",
      keyNutrients: ["Complete Protein", "Calcium", "Manganese"],
    },
    {
      base: "Stuffed Bell Peppers with Lean Turkey, Quinoa & Marinara",
      origin: "Global (Mediterranean)",
      budget: "$$",
      estCost: "₱190 (~$3.40)",
      conditions: ["satiety", "diet", "cravings"],
      cravingTags: ["comfort", "savory"],
      calories: 430, protein: 35, carbs: 41, fats: 12, prepTime: "28 mins",
      ingredients: ["Sweet bell peppers", "Lean ground turkey", "Quinoa", "Crushed tomatoes", "Mozzarella"],
      rationale: "Whole roasted peppers provide huge physical volume and Vitamin C while keeping calories modest.",
      keyNutrients: ["Vitamin C", "Lycopene", "Complete Protein"],
    },
    // PREMIUM ($$$)
    {
      base: "Pan-Seared Sea Bass (Apahap) with Garlic Mashed Cauliflower",
      origin: "Philippines / European",
      budget: "$$$",
      estCost: "₱450 (~$8.00)",
      conditions: ["diet", "sleep", "satiety"],
      cravingTags: ["comfort", "refreshing"],
      calories: 390, protein: 40, carbs: 22, fats: 15, prepTime: "22 mins",
      ingredients: ["Wild sea bass (apahap) fillet", "Garlic mashed cauliflower", "Grilled asparagus", "Lemon butter"],
      rationale: "Light, flaky white fish digests effortlessly before bed so your body focuses on deep REM sleep.",
      keyNutrients: ["Vitamin B12", "Phosphorus", "Omega-3"],
    },
    {
      base: "Honey Mustard Glazed Salmon with Roasted Brussels Sprouts",
      origin: "Global (Pacific Northwest)",
      budget: "$$$",
      estCost: "₱460 (~$8.20)",
      conditions: ["fitness", "sleep", "cravings"],
      cravingTags: ["sweet", "savory"],
      calories: 520, protein: 40, carbs: 34, fats: 23, prepTime: "22 mins",
      ingredients: ["Salmon fillet", "Crispy Brussels sprouts", "Dijon mustard", "Raw honey"],
      rationale: "Sweet-savory glaze satisfies evening cravings while Omega-3s and magnesium calm the nervous system.",
      keyNutrients: ["Omega-3 EPA/DHA", "Magnesium", "Vitamin K"],
    },
    {
      base: "Grilled Ribeye Steak with Roasted Garlic Mushrooms & Broccolini",
      origin: "Global (Steakhouse)",
      budget: "$$$",
      estCost: "₱550 (~$9.80)",
      conditions: ["fitness", "satiety", "cravings"],
      cravingTags: ["savory", "comfort"],
      calories: 560, protein: 48, carbs: 18, fats: 32, prepTime: "20 mins",
      ingredients: ["Grass-fed ribeye steak", "Charred broccolini", "Garlic button mushrooms", "Herb sea salt"],
      rationale: "Maximum satiety and 48g complete protein with zero refined carbs for heavy strength recovery.",
      keyNutrients: ["Heme Iron", "Zinc", "Natural Creatine"],
    },
    {
      base: "Hokkaido Scallops & Shrimp Zucchini Pasta in Saffron White Sauce",
      origin: "Japan / Italy Fusion",
      budget: "$$$",
      estCost: "₱480 (~$8.50)",
      conditions: ["diet", "cravings", "fitness"],
      cravingTags: ["refreshing", "savory"],
      calories: 380, protein: 39, carbs: 24, fats: 13, prepTime: "16 mins",
      ingredients: ["Seared sea scallops", "Tiger shrimp", "Spiralized zucchini", "Light Greek yogurt saffron sauce"],
      rationale: "Delivers luxury creamy pasta satisfaction with 39g lean seafood protein and low calories.",
      keyNutrients: ["Vitamin B12", "Selenium", "Low-Glycemic Fiber"],
    },
  ],

  Snack: [
    // BUDGET ($)
    {
      base: "Chilled Taho-Style Silken Tofu with Warm Arnibal & Chia",
      origin: "Philippines",
      budget: "$",
      estCost: "₱45 (~$0.80)",
      conditions: ["cravings", "sleep", "satiety"],
      cravingTags: ["sweet", "comfort"],
      calories: 220, protein: 16, carbs: 28, fats: 5, prepTime: "5 mins",
      ingredients: ["Steamed silken tofu", "Light muscovado syrup", "Hydrated chia seeds"],
      rationale: "A healthier high-protein take on classic Filipino taho that satisfies sweet cravings while delivering soy tryptophan for sleep.",
      keyNutrients: ["Plant Protein", "Tryptophan", "Soluble Fiber"],
    },
    {
      base: "Boiled Saba Banana with Natural Peanut Butter & Cinnamon",
      origin: "Philippines",
      budget: "$",
      estCost: "₱40 (~$0.75)",
      conditions: ["satiety", "fitness", "cravings"],
      cravingTags: ["sweet", "comfort"],
      calories: 250, protein: 9, carbs: 36, fats: 9, prepTime: "5 mins",
      ingredients: ["2 boiled saba bananas", "1 tbsp natural peanut butter", "Dash of cinnamon"],
      rationale: "Saba bananas are packed with resistant starch and potassium, keeping afternoon hunger away cheaply.",
      keyNutrients: ["Resistant Starch", "Potassium", "Magnesium"],
    },
    {
      base: "Hard-Boiled Eggs with Kamatis & Crunchy Cucumber Rounds",
      origin: "Philippines",
      budget: "$",
      estCost: "₱45 (~$0.80)",
      conditions: ["satiety", "diet", "fitness"],
      cravingTags: ["crunchy", "savory", "refreshing"],
      calories: 190, protein: 14, carbs: 9, fats: 10, prepTime: "2 mins",
      ingredients: ["2 boiled eggs", "Sliced tomatoes", "Crisp cucumber rounds", "Pinch of sea salt"],
      rationale: "Zero-sugar protein paired with high-water cucumber crunch stops snack cravings immediately.",
      keyNutrients: ["Choline", "Complete Protein", "Lycopene"],
    },
    {
      base: "Chili-Lime Air-Popped Popcorn & Roasted Peanuts",
      origin: "Global (Latin / Street)",
      budget: "$",
      estCost: "₱50 (~$0.90)",
      conditions: ["cravings", "satiety", "diet"],
      cravingTags: ["crunchy", "savory"],
      calories: 220, protein: 10, carbs: 27, fats: 8, prepTime: "5 mins",
      ingredients: ["Air-popped corn", "Dry-roasted peanuts", "Chili powder", "Calamansi zest"],
      rationale: "Provides a large bowl of crunchy volume for low calories to satisfy salty chip cravings.",
      keyNutrients: ["Whole-Grain Fiber", "Niacin", "Magnesium"],
    },
    // MODERATE ($$)
    {
      base: "Dark Chocolate Banana Greek Yogurt Parfait",
      origin: "Global (Mediterranean)",
      budget: "$$",
      estCost: "₱125 (~$2.20)",
      conditions: ["cravings", "sleep", "fitness"],
      cravingTags: ["sweet", "comfort"],
      calories: 290, protein: 22, carbs: 34, fats: 8, prepTime: "5 mins",
      ingredients: ["0% Greek yogurt", "Ripe banana", "70% dark cacao nibs", "Cinnamon"],
      rationale: "Satisfies intense dessert cravings using natural fruit sugars and cacao polyphenols while casein prevents crashes.",
      keyNutrients: ["Casein Protein", "Potassium", "Polyphenols"],
    },
    {
      base: "Zesty Tuna & Cucumber Seaweed Crunch Bites",
      origin: "Japan / Philippines",
      budget: "$$",
      estCost: "₱120 (~$2.15)",
      conditions: ["cravings", "diet", "fitness"],
      cravingTags: ["crunchy", "savory", "refreshing"],
      calories: 230, protein: 29, carbs: 14, fats: 6, prepTime: "8 mins",
      ingredients: ["Yellowfin tuna", "Roasted nori sheets", "Cucumber rounds", "Avocado mayo"],
      rationale: "Hits salty, umami, and crunchy cravings simultaneously with 29g of lean protein.",
      keyNutrients: ["Lean Marine Protein", "Iodine", "Selenium"],
    },
    {
      base: "Honey Cottage Cheese & Crisp Apple Slices",
      origin: "Global (European)",
      budget: "$$",
      estCost: "₱130 (~$2.30)",
      conditions: ["sleep", "cravings", "satiety"],
      cravingTags: ["crunchy", "sweet"],
      calories: 250, protein: 20, carbs: 28, fats: 6, prepTime: "4 mins",
      ingredients: ["Low-fat cottage cheese", "Crisp apple slices", "Raw honey", "Cinnamon"],
      rationale: "Crisp apples satisfy crunch cravings while slow-digesting casein prevents midnight hunger.",
      keyNutrients: ["Slow-Release Casein", "Pectin Fiber", "Calcium"],
    },
    {
      base: "Roasted Edamame & Tart Cherry Sleep Trail Mix",
      origin: "Japan / Global",
      budget: "$$",
      estCost: "₱135 (~$2.40)",
      conditions: ["sleep", "satiety", "cravings"],
      cravingTags: ["crunchy", "sweet"],
      calories: 250, protein: 16, carbs: 24, fats: 10, prepTime: "2 mins",
      ingredients: ["Dry-roasted edamame", "Dried tart cherries", "Pumpkin seeds"],
      rationale: "Pumpkin seeds and tart cherries supply natural magnesium and melatonin for deep sleep recovery.",
      keyNutrients: ["Magnesium", "Natural Melatonin", "Plant Protein"],
    },
    // PREMIUM ($$$)
    {
      base: "Smoked Salmon & Cream Cheese Cucumber Canapes with Dill",
      origin: "Global (Nordic)",
      budget: "$$$",
      estCost: "₱260 (~$4.60)",
      conditions: ["diet", "sleep", "cravings"],
      cravingTags: ["crunchy", "savory", "refreshing"],
      calories: 240, protein: 21, carbs: 8, fats: 14, prepTime: "6 mins",
      ingredients: ["Wild smoked salmon", "Whipped light cream cheese", "English cucumber", "Fresh dill"],
      rationale: "Luxury savory snack packed with brain-restoring Omega-3s and crisp hydration.",
      keyNutrients: ["Omega-3 EPA/DHA", "Vitamin D", "Protein"],
    },
    {
      base: "Pistachio, Dark Cacao & Medjool Date Energy Truffles",
      origin: "Global (Middle East)",
      budget: "$$$",
      estCost: "₱240 (~$4.25)",
      conditions: ["cravings", "sleep", "fitness"],
      cravingTags: ["sweet", "crunchy", "comfort"],
      calories: 280, protein: 11, carbs: 32, fats: 13, prepTime: "5 mins",
      ingredients: ["Medjool dates", "Roasted Iranian pistachios", "Valrhona cacao powder", "Whey isolate"],
      rationale: "Rich caramel-chocolate taste from whole dates and pistachios with zero refined white sugar.",
      keyNutrients: ["Potassium", "Vitamin B6", "Polyphenols"],
    },
    {
      base: "Chilled King Crab & Avocado Nori Hand Roll",
      origin: "Japan",
      budget: "$$$",
      estCost: "₱290 (~$5.15)",
      conditions: ["fitness", "diet", "cravings"],
      cravingTags: ["refreshing", "savory", "crunchy"],
      calories: 260, protein: 24, carbs: 22, fats: 8, prepTime: "7 mins",
      ingredients: ["Real crab meat", "Crisp roasted nori", "Hass avocado", "Sushi rice", "Wasabi"],
      rationale: "High-zinc, lean marine protein snack that satisfies sushi cravings cleanly.",
      keyNutrients: ["Zinc", "Iodine", "Healthy Fats"],
    },
    {
      base: "Imported Greek Yogurt, Fresh Figs, Walnuts & Truffle Honey",
      origin: "Global (Greece)",
      budget: "$$$",
      estCost: "₱275 (~$4.90)",
      conditions: ["sleep", "satiety", "cravings"],
      cravingTags: ["sweet", "crunchy"],
      calories: 295, protein: 21, carbs: 29, fats: 11, prepTime: "4 mins",
      ingredients: ["Strained Greek yogurt", "Fresh black mission figs", "California walnuts", "Raw honey"],
      rationale: "Walnuts supply plant melatonin and Omega-3s while thick Greek yogurt keeps fullness high.",
      keyNutrients: ["Melatonin", "Probiotics", "Calcium"],
    },
  ],
};

// Style modifiers to expand our 48 base recipes into 240 distinct meals (60 per meal type)
const STYLE_VARIATIONS = [
  { prefix: "", calDelta: 0, proDelta: 0, extraNote: "" },
  { prefix: "High-Protein ", calDelta: 45, proDelta: 10, extraNote: " Boosted with an extra lean protein portion for heightened satiety and muscle repair." },
  { prefix: "Light Portion ", calDelta: -45, proDelta: 0, extraNote: " Calibrated with lighter carb/fat ratios for effortless calorie control." },
  { prefix: "Herb & Citrus ", calDelta: 10, proDelta: 2, extraNote: " Enriched with fresh calamansi/lemon zest and antioxidant herbs." },
  { prefix: "Fiber-Boosted ", calDelta: 20, proDelta: 4, extraNote: " Fortified with extra leafy greens and seeds to prolong fullness." },
];

// Build full 240-meal database (4 meal types * 12 templates * 5 variations = 240 unique meals)
const MEALS_DB = (() => {
  const catalog = [];
  let counter = 1;
  ["Breakfast", "Lunch", "Dinner", "Snack"].forEach((mealType) => {
    MEAL_TEMPLATES[mealType].forEach((tpl) => {
      STYLE_VARIATIONS.forEach((variant) => {
        catalog.push({
          id: `m-${String(counter).padStart(3, "0")}`,
          name: `${variant.prefix}${tpl.base}`,
          origin: tpl.origin,
          budget: tpl.budget,
          estCost: tpl.estCost,
          mealType,
          conditions: tpl.conditions,
          cravingTags: tpl.cravingTags,
          calories: Math.max(140, tpl.calories + variant.calDelta),
          protein: tpl.protein + variant.proDelta,
          carbs: tpl.carbs,
          fats: tpl.fats,
          prepTime: tpl.prepTime,
          ingredients: tpl.ingredients,
          rationale: `${tpl.rationale}${variant.extraNote}`,
          keyNutrients: tpl.keyNutrients,
        });
        counter++;
      });
    });
  });
  return catalog;
})();

// ============================================================================
// 2. CONFIGURATION OPTIONS (INCLUDING BUDGET TIERS $, $$, $$$)
// ============================================================================
const HEIGHT_OPTIONS = [
  "Under 160 cm (5 ft 3 in)",
  "160 - 170 cm (5 ft 3 in - 5 ft 7 in)",
  "171 - 180 cm (5 ft 7 in - 5 ft 11 in)",
  "Over 180 cm (5 ft 11 in +)",
];

const WEIGHT_OPTIONS = [
  "Under 55 kg",
  "55 - 70 kg",
  "71 - 85 kg",
  "Over 85 kg",
];

const MOOD_OPTIONS = [
  "Motivated & Active",
  "Exhausted / Low Energy",
  "Stressed / Tense",
  "Focused & Calm",
];

const BUDGET_OPTIONS = [
  { tier: "$", label: "$ • Budget-Friendly (₱40 - ₱95 / meal)", desc: "Affordable everyday Filipino & home staples" },
  { tier: "$$", label: "$$ • Moderate / Can Afford (₱120 - ₱195 / meal)", desc: "Balanced home-cooked & cafe-style meals" },
  { tier: "$$$", label: "$$$ • Premium / Expensive (₱240 - ₱550 / meal)", desc: "Steakhouse, sashimi, salmon & specialty dishes" },
  { tier: "ALL", label: "All Budgets ($ - $$$ Mix)", desc: "Show meals across every price range" },
];

const CONDITIONS = [
  {
    id: "diet",
    icon: "🥗",
    title: "Diet",
    desc: "Calorie-smart meals for steady, healthy weight balance",
  },
  {
    id: "fitness",
    icon: "💪",
    title: "Fitness",
    desc: "High-protein fuel for muscle recovery and workouts",
  },
  {
    id: "sleep",
    icon: "🌙",
    title: "Lack of Sleep",
    desc: "Magnesium & steady-energy foods to fight fatigue",
  },
  {
    id: "cravings",
    icon: "🍫",
    title: "Cravings",
    desc: "Healthy swaps matched to what you are craving right now",
  },
  {
    id: "satiety",
    icon: "🥣",
    title: "Foods That Make Me Feel Full",
    desc: "High-fiber, high-volume meals that stop hunger fast",
  },
];

const CRAVINGS = [
  { id: "sweet", label: "Sweet & Chocolatey", desc: "Desserts, fruit, tablea cacao" },
  { id: "savory", label: "Savory & Umami", desc: "Adobo, grilled, hearty dishes" },
  { id: "crunchy", label: "Crunchy & Crispy", desc: "Tokwa, roasted bites, crisp" },
  { id: "comfort", label: "Warm Comfort Carbs", desc: "Soups, bowls, oats, rice" },
  { id: "refreshing", label: "Light & Refreshing", desc: "Sinigang, kinilaw, zesty" },
];

const GOAL_OPTIONS = [
  "Balanced Energy & Wellness",
  "Fat Loss & Lean Cut",
  "Muscle Gain & Performance",
  "Craving Control & Satiety",
];

// ============================================================================
// 3. MULTI-USER DATABASE & STATE
// ============================================================================
const STORAGE_KEY = "nutriadaptive_global_ph_users_v1";
const ACTIVE_ID_KEY = "nutriadaptive_global_ph_active_v1";

let users = [];
let currentUser = null;
let authMode = "signup";

let selectedHeightIndex = 1;
let selectedWeightIndex = 1;
let selectedMoodIndex = 0;
let selectedBudgetIndex = 0;

let selectedCondition = "diet";
let selectedCraving = "sweet";
let selectedDays = 3;
let selectedGoalIndex = 0;
let activePathway = "suggest";
let generatedPlan = [];
let selectedMeal = MEALS_DB[0];

window.addEventListener("DOMContentLoaded", () => {
  const saved = localStorage.getItem(STORAGE_KEY);
  const activeId = localStorage.getItem(ACTIVE_ID_KEY);
  if (saved) {
    users = JSON.parse(saved);
    if (activeId) {
      const found = users.find((u) => u.id === activeId);
      if (found) {
        currentUser = found;
        syncProfileSelections();
        showApp();
        return;
      }
    }
  }
  renderQuickSwitchUsers();
});

function saveUsersToStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
  if (currentUser) {
    localStorage.setItem(ACTIVE_ID_KEY, currentUser.id);
  } else {
    localStorage.removeItem(ACTIVE_ID_KEY);
  }
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.remove("hidden");
  setTimeout(() => toast.classList.add("hidden"), 3000);
}

// ============================================================================
// 4. AUTHENTICATION (MULTI-USER SIGN UP & LOGIN)
// ============================================================================
function switchAuthMode(mode) {
  authMode = mode;
  document.getElementById("tab-signup").classList.toggle("active", mode === "signup");
  document.getElementById("tab-login").classList.toggle("active", mode === "login");
  document.getElementById("username-group").classList.toggle("hidden", mode === "login");
  document.getElementById("auth-heading").textContent =
    mode === "signup" ? "Join NutriAdaptive" : "Welcome Back";
  document.getElementById("auth-subtext").textContent =
    mode === "signup"
      ? "Create your personal account so your meal suggestions stay uniquely yours."
      : "Log in with your Gmail to load your personal meal database.";
  document.getElementById("auth-submit-btn").textContent =
    mode === "signup" ? "Start My Nutrition Profile →" : "Access My Dashboard →";
  document.getElementById("auth-error").classList.add("hidden");
}

function handleAuth(e) {
  e.preventDefault();
  const username = document.getElementById("auth-username").value.trim();
  const email = document.getElementById("auth-email").value.trim().toLowerCase();
  const password = document.getElementById("auth-password").value.trim();
  const errBox = document.getElementById("auth-error");

  if (!email || !password) {
    errBox.textContent = "Please fill in your Gmail and password.";
    errBox.classList.remove("hidden");
    return;
  }

  if (authMode === "signup") {
    if (!username) {
      errBox.textContent = "Please enter a username.";
      errBox.classList.remove("hidden");
      return;
    }
    if (users.some((u) => u.email === email)) {
      errBox.textContent = "That Gmail is already registered. Switch to Log In.";
      errBox.classList.remove("hidden");
      return;
    }
    const newUser = {
      id: "usr_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
      username,
      email,
      height: HEIGHT_OPTIONS[selectedHeightIndex],
      weight: WEIGHT_OPTIONS[selectedWeightIndex],
      mood: MOOD_OPTIONS[selectedMoodIndex],
      budgetTier: BUDGET_OPTIONS[selectedBudgetIndex].tier,
      savedPlans: [],
      mealLogs: [],
    };
    users.push(newUser);
    currentUser = newUser;
    saveUsersToStorage();
    showApp();
    showToast(`Welcome, ${newUser.username}!`);
  } else {
    const matched = users.find((u) => u.email === email);
    if (!matched) {
      errBox.textContent = "No account found with that Gmail. Please create an account first.";
      errBox.classList.remove("hidden");
      return;
    }
    currentUser = matched;
    syncProfileSelections();
    saveUsersToStorage();
    showApp();
    showToast(`Welcome back, ${matched.username}!`);
  }
}

function renderQuickSwitchUsers() {
  const area = document.getElementById("quick-switch-area");
  const list = document.getElementById("quick-switch-list");
  if (users.length === 0) {
    area.classList.add("hidden");
    return;
  }
  area.classList.remove("hidden");
  list.innerHTML = users
    .map(
      (u) =>
        `<button type="button" class="nutrient-chip" style="border:none;cursor:pointer" onclick="quickLogin('${u.id}')">${u.username}</button>`
    )
    .join("");
}

function quickLogin(userId) {
  const found = users.find((u) => u.id === userId);
  if (!found) return;
  currentUser = found;
  syncProfileSelections();
  saveUsersToStorage();
  showApp();
  showToast(`Switched to ${found.username}`);
}

function logoutUser() {
  currentUser = null;
  saveUsersToStorage();
  document.getElementById("app-shell").classList.add("hidden");
  document.getElementById("auth-screen").classList.remove("hidden");
  renderQuickSwitchUsers();
}

function syncProfileSelections() {
  if (!currentUser) return;
  const hIdx = HEIGHT_OPTIONS.indexOf(currentUser.height);
  const wIdx = WEIGHT_OPTIONS.indexOf(currentUser.weight);
  const mIdx = MOOD_OPTIONS.indexOf(currentUser.mood);
  const bIdx = BUDGET_OPTIONS.findIndex((b) => b.tier === currentUser.budgetTier);
  selectedHeightIndex = hIdx >= 0 ? hIdx : 1;
  selectedWeightIndex = wIdx >= 0 ? wIdx : 1;
  selectedMoodIndex = mIdx >= 0 ? mIdx : 0;
  selectedBudgetIndex = bIdx >= 0 ? bIdx : 0;
}

// ============================================================================
// 5. MAIN APP RENDERING & OPTION CONTROLS
// ============================================================================
function showApp() {
  document.getElementById("auth-screen").classList.add("hidden");
  document.getElementById("app-shell").classList.remove("hidden");
  document.getElementById("header-username").textContent = currentUser.username;
  document.getElementById("nav-log-count").textContent = currentUser.mealLogs.length;

  renderBiometricOptions();
  renderConditionCards();
  renderCravingOptions();
  renderPathwayOptions();
  switchMainTab("planner");
  goToStep(1);
}

function switchMainTab(tab) {
  document.getElementById("planner-view").classList.toggle("hidden", tab !== "planner");
  document.getElementById("dashboard-view").classList.toggle("hidden", tab !== "dashboard");
  document.getElementById("nav-planner").classList.toggle("active", tab === "planner");
  document.getElementById("nav-dashboard").classList.toggle("active", tab === "dashboard");

  if (tab === "dashboard") {
    renderDashboard();
  }
}

function goToStep(stepNumber) {
  for (let i = 1; i <= 4; i++) {
    document.getElementById(`step-${i}`).classList.toggle("hidden", i !== stepNumber);
    document.getElementById(`step-pill-${i}`).classList.toggle("active", i === stepNumber);
  }
  if (stepNumber === 3) {
    updateSummaryBanner();
  }
}

function renderBiometricOptions() {
  document.getElementById("height-options").innerHTML = HEIGHT_OPTIONS.map(
    (opt, idx) =>
      `<button type="button" class="option-btn ${selectedHeightIndex === idx ? "selected" : ""}" onclick="selectHeight(${idx})">${opt}</button>`
  ).join("");

  document.getElementById("weight-options").innerHTML = WEIGHT_OPTIONS.map(
    (opt, idx) =>
      `<button type="button" class="option-btn ${selectedWeightIndex === idx ? "selected" : ""}" onclick="selectWeight(${idx})">${opt}</button>`
  ).join("");

  document.getElementById("mood-options").innerHTML = MOOD_OPTIONS.map(
    (opt, idx) =>
      `<button type="button" class="option-btn ${selectedMoodIndex === idx ? "selected" : ""}" onclick="selectMood(${idx})">${opt}</button>`
  ).join("");

  document.getElementById("budget-options").innerHTML = BUDGET_OPTIONS.map(
    (opt, idx) =>
      `<button type="button" class="option-btn ${selectedBudgetIndex === idx ? "selected" : ""}" onclick="selectBudget(${idx})">
        <div>${opt.label}</div>
        <div style="font-size:0.71rem;opacity:0.8;font-weight:400;margin-top:2px;">${opt.desc}</div>
      </button>`
  ).join("");
}

function selectHeight(idx) {
  selectedHeightIndex = idx;
  renderBiometricOptions();
}
function selectWeight(idx) {
  selectedWeightIndex = idx;
  renderBiometricOptions();
}
function selectMood(idx) {
  selectedMoodIndex = idx;
  renderBiometricOptions();
}
function selectBudget(idx) {
  selectedBudgetIndex = idx;
  renderBiometricOptions();
}

function saveBiometricsAndNext() {
  currentUser.height = HEIGHT_OPTIONS[selectedHeightIndex];
  currentUser.weight = WEIGHT_OPTIONS[selectedWeightIndex];
  currentUser.mood = MOOD_OPTIONS[selectedMoodIndex];
  currentUser.budgetTier = BUDGET_OPTIONS[selectedBudgetIndex].tier;
  users = users.map((u) => (u.id === currentUser.id ? currentUser : u));
  saveUsersToStorage();
  goToStep(2);
}

function renderConditionCards() {
  document.getElementById("condition-grid").innerHTML = CONDITIONS.map(
    (c) => `
    <button type="button" class="condition-card ${selectedCondition === c.id ? "selected" : ""}" onclick="selectCondition('${c.id}')">
      <span class="condition-icon">${c.icon}</span>
      <h3>${c.title}</h3>
      <p>${c.desc}</p>
    </button>
  `
  ).join("");
  document.getElementById("craving-box").classList.toggle("hidden", selectedCondition !== "cravings");
}

function selectCondition(condId) {
  selectedCondition = condId;
  renderConditionCards();
}

function renderCravingOptions() {
  document.getElementById("craving-options").innerHTML = CRAVINGS.map(
    (cr) => `
    <button type="button" class="craving-chip ${selectedCraving === cr.id ? "selected" : ""}" onclick="selectCraving('${cr.id}')">
      <strong>${cr.label}</strong>
      <span>${cr.desc}</span>
    </button>
  `
  ).join("");
}

function selectCraving(cravingId) {
  selectedCraving = cravingId;
  renderCravingOptions();
}

function renderPathwayOptions() {
  document.getElementById("days-options").innerHTML = [1, 3, 5, 7]
    .map(
      (d) =>
        `<button type="button" class="mini-opt ${selectedDays === d ? "selected" : ""}" onclick="selectDays(${d})">${d} ${d === 1 ? "Day" : "Days"}</button>`
    )
    .join("");

  document.getElementById("goal-options").innerHTML = GOAL_OPTIONS.map(
    (g, idx) =>
      `<button type="button" class="mini-opt ${selectedGoalIndex === idx ? "selected" : ""}" onclick="selectGoal(${idx})">${g}</button>`
  ).join("");
}

function selectDays(d) {
  selectedDays = d;
  renderPathwayOptions();
}
function selectGoal(idx) {
  selectedGoalIndex = idx;
  renderPathwayOptions();
}

function updateSummaryBanner() {
  const condObj = CONDITIONS.find((c) => c.id === selectedCondition);
  const budgetObj = BUDGET_OPTIONS[selectedBudgetIndex];
  const cravingText =
    selectedCondition === "cravings" ? ` (${selectedCraving.toUpperCase()} craving)` : "";
  document.getElementById("profile-summary-banner").textContent =
    `Profile: ${HEIGHT_OPTIONS[selectedHeightIndex]} • ${WEIGHT_OPTIONS[selectedWeightIndex]} • Budget: ${budgetObj.tier} • Focus: ${condObj.title}${cravingText}`;
}

// ============================================================================
// 6. PER-USER & BUDGET-AWARE PERSONALIZATION ALGORITHM
// ============================================================================
function getUserSeed() {
  const raw = `${currentUser.id}-${selectedHeightIndex}-${selectedWeightIndex}-${selectedMoodIndex}-${selectedBudgetIndex}`;
  let hash = 0;
  for (let i = 0; i < raw.length; i++) {
    hash = (hash * 31 + raw.charCodeAt(i)) >>> 0;
  }
  return hash;
}

function calculateCalorieTarget() {
  let base = 2000;
  if (selectedWeightIndex === 0) base = 1750;
  else if (selectedWeightIndex === 1) base = 2000;
  else if (selectedWeightIndex === 2) base = 2250;
  else if (selectedWeightIndex === 3) base = 2500;

  if (selectedHeightIndex === 3) base += 120;
  if (selectedHeightIndex === 0) base -= 100;

  const goal = GOAL_OPTIONS[selectedGoalIndex];
  if (selectedCondition === "diet" || goal === "Fat Loss & Lean Cut") base -= 300;
  if (selectedCondition === "fitness" || goal === "Muscle Gain & Performance") base += 280;
  if (selectedCondition === "satiety") base -= 150;

  return Math.max(1400, base);
}

function getPersonalizedMealsForUser() {
  const seed = getUserSeed();
  const mood = MOOD_OPTIONS[selectedMoodIndex];
  const goal = GOAL_OPTIONS[selectedGoalIndex];
  const chosenBudget = BUDGET_OPTIONS[selectedBudgetIndex].tier;

  // Filter by budget tier first (or keep all if "ALL" is selected)
  const budgetFiltered =
    chosenBudget === "ALL"
      ? MEALS_DB
      : MEALS_DB.filter((m) => m.budget === chosenBudget);

  return budgetFiltered
    .map((meal, index) => {
      let score = 0;
      if (meal.conditions.includes(selectedCondition)) score += 60;
      if (selectedCondition === "cravings" && meal.cravingTags.includes(selectedCraving)) {
        score += 55;
      }
      // Slight priority boost for Philippine dishes while keeping global variety mixed in
      if (meal.origin.includes("Philippines")) score += 12;

      if (mood === "Exhausted / Low Energy" && meal.conditions.includes("sleep")) {
        score += 18;
      }
      if (mood === "Stressed / Tense" && meal.cravingTags.includes("comfort")) {
        score += 18;
      }
      if (mood === "Motivated & Active" && meal.conditions.includes("fitness")) {
        score += 18;
      }
      if (goal === "Muscle Gain & Performance" && meal.protein >= 35) {
        score += 15;
      }
      if (goal === "Fat Loss & Lean Cut" && meal.calories <= 400) {
        score += 15;
      }

      const userVariance = (seed + index * 29) % 43;
      return { meal, score: score + userVariance };
    })
    .sort((a, b) => b.score - a.score)
    .map((item) => item.meal);
}

function buildMultiDaySchedule() {
  const ranked = getPersonalizedMealsForUser();
  const usedIds = new Set();

  const pickUniqueMeal = (mealType) => {
    const candidate = ranked.find(
      (m) => m.mealType === mealType && !usedIds.has(m.id)
    );
    const chosen = candidate || ranked.find((m) => m.mealType === mealType);
    usedIds.add(chosen.id);
    return chosen;
  };

  const schedule = [];
  for (let d = 1; d <= selectedDays; d++) {
    schedule.push({
      day: d,
      meals: [
        pickUniqueMeal("Breakfast"),
        pickUniqueMeal("Lunch"),
        pickUniqueMeal("Dinner"),
        pickUniqueMeal("Snack"),
      ],
    });
  }
  return schedule;
}

// ============================================================================
// 7. WORKSPACE RENDERING & SIDE-BY-SIDE RATIONALE
// ============================================================================
function openWorkspace(pathway) {
  activePathway = pathway;
  const targetKcal = calculateCalorieTarget();
  const budgetTier = BUDGET_OPTIONS[selectedBudgetIndex].tier;

  document.getElementById("workspace-kicker").textContent =
    `Tailored for ${currentUser.username} • Budget: ${budgetTier} • Target: ~${targetKcal} kcal/day`;
  document.getElementById("workspace-title").textContent =
    pathway === "suggest"
      ? `${selectedDays}-Day Unique Adaptive Meal Schedule`
      : `Personalized Filipino & Global Meal List (${budgetTier})`;
  document.getElementById("toggle-pathway-btn").textContent =
    pathway === "suggest" ? "Switch to View Meal List" : "Switch to Suggest Meal";
  document.getElementById("save-plan-btn").classList.toggle("hidden", pathway !== "suggest");

  if (pathway === "suggest") {
    generatedPlan = buildMultiDaySchedule();
    selectedMeal = generatedPlan[0].meals[0];
    renderSuggestedSchedule();
  } else {
    const list = getPersonalizedMealsForUser().slice(0, 48);
    selectedMeal = list[0];
    renderMealCatalog(list);
  }

  renderMealDetailPanel(selectedMeal);
  goToStep(4);
}

function toggleWorkspacePathway() {
  openWorkspace(activePathway === "suggest" ? "list" : "suggest");
}

function renderSuggestedSchedule() {
  const container = document.getElementById("workspace-list-container");
  container.innerHTML = generatedPlan
    .map((dayObj) => {
      const totalKcal = dayObj.meals.reduce((s, m) => s + m.calories, 0);
      return `
      <div class="day-card">
        <div class="day-card-header">
          <span>Day ${dayObj.day} Schedule</span>
          <span>Total: ${totalKcal} kcal</span>
        </div>
        <div class="meal-pair-grid">
          ${dayObj.meals
            .map(
              (m) => `
            <button type="button" class="meal-tile ${selectedMeal.id === m.id ? "active" : ""}" onclick="inspectMeal('${m.id}')">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span class="meal-tile-type">${m.mealType} • ${m.origin}</span>
                <span class="budget-pill">${m.budget}</span>
              </div>
              <div class="meal-tile-name">${m.name}</div>
              <div class="meal-tile-macros">${m.calories} kcal • ${m.protein}g P • ${m.estCost}</div>
            </button>
          `
            )
            .join("")}
        </div>
      </div>
    `;
    })
    .join("");
}

function renderMealCatalog(list) {
  const container = document.getElementById("workspace-list-container");
  container.innerHTML = `
    <div class="meal-pair-grid">
      ${list
        .map(
          (m) => `
        <button type="button" class="meal-tile ${selectedMeal.id === m.id ? "active" : ""}" onclick="inspectMeal('${m.id}')">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="meal-tile-type">${m.mealType} • ${m.origin}</span>
            <span class="budget-pill">${m.budget} • ${m.estCost}</span>
          </div>
          <div class="meal-tile-name">${m.name}</div>
          <div class="meal-tile-macros">${m.calories} kcal • ${m.protein}g P • ${m.carbs}g C • ${m.fats}g F</div>
        </button>
      `
        )
        .join("")}
    </div>
  `;
}

function inspectMeal(mealId) {
  const found = MEALS_DB.find((m) => m.id === mealId);
  if (!found) return;
  selectedMeal = found;
  renderMealDetailPanel(found);
  if (activePathway === "suggest") {
    renderSuggestedSchedule();
  } else {
    renderMealCatalog(getPersonalizedMealsForUser().slice(0, 48));
  }
}

function renderMealDetailPanel(meal) {
  document.getElementById("detail-badge").textContent = `${meal.mealType} • ${meal.prepTime}`;
  document.getElementById("detail-budget").textContent = `${meal.budget} • ${meal.estCost}`;
  document.getElementById("detail-title").textContent = meal.name;
  document.getElementById("detail-origin").textContent = `Cuisine / Origin: ${meal.origin}`;
  document.getElementById("detail-cal").textContent = meal.calories;
  document.getElementById("detail-pro").textContent = `${meal.protein}g`;
  document.getElementById("detail-carb").textContent = `${meal.carbs}g`;
  document.getElementById("detail-fat").textContent = `${meal.fats}g`;
  document.getElementById("detail-rationale").textContent = meal.rationale;
  document.getElementById("detail-nutrients").innerHTML = meal.keyNutrients
    .map((n) => `<span class="nutrient-chip">${n}</span>`)
    .join("");
  document.getElementById("detail-ingredients").textContent = meal.ingredients.join(" • ");
}

// ============================================================================
// 8. PERSONAL DATABASE LOGGING & DASHBOARD VIEW
// ============================================================================
function saveCurrentPlan() {
  const record = {
    id: "plan_" + Date.now(),
    createdAt: new Date().toLocaleString(),
    condition: selectedCondition,
    budgetTier: BUDGET_OPTIONS[selectedBudgetIndex].tier,
    cravingType: selectedCondition === "cravings" ? selectedCraving : null,
    goal: GOAL_OPTIONS[selectedGoalIndex],
    days: selectedDays,
    targetCalories: calculateCalorieTarget(),
    schedule: generatedPlan,
  };
  currentUser.savedPlans.unshift(record);
  users = users.map((u) => (u.id === currentUser.id ? currentUser : u));
  saveUsersToStorage();
  showToast("Multi-day schedule saved to your personal database!");
}

function logSelectedMeal() {
  const entry = {
    id: "log_" + Date.now(),
    loggedAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    mealName: selectedMeal.name,
    origin: selectedMeal.origin,
    budget: selectedMeal.budget,
    estCost: selectedMeal.estCost,
    condition: selectedCondition,
    calories: selectedMeal.calories,
    protein: selectedMeal.protein,
    carbs: selectedMeal.carbs,
    fats: selectedMeal.fats,
  };
  currentUser.mealLogs.unshift(entry);
  users = users.map((u) => (u.id === currentUser.id ? currentUser : u));
  saveUsersToStorage();
  document.getElementById("nav-log-count").textContent = currentUser.mealLogs.length;
  showToast(`Logged "${selectedMeal.name}" (${selectedMeal.estCost})!`);
}

function renderDashboard() {
  const targetKcal = calculateCalorieTarget();
  const totalKcal = currentUser.mealLogs.reduce((s, item) => s + item.calories, 0);
  const totalProtein = currentUser.mealLogs.reduce((s, item) => s + item.protein, 0);
  const pct = Math.min(100, Math.round((totalKcal / targetKcal) * 100));

  document.getElementById("dash-username").textContent = currentUser.username;
  document.getElementById("dash-email").textContent = currentUser.email;
  document.getElementById("dash-calories").textContent = `${totalKcal} / ${targetKcal} kcal`;
  document.getElementById("dash-cal-bar").style.width = `${pct}%`;
  document.getElementById("dash-protein").textContent = `${totalProtein}g Protein`;
  document.getElementById("dash-meal-count").textContent = `${currentUser.mealLogs.length} meals logged`;
  document.getElementById("dash-plan-count").textContent = `${currentUser.savedPlans.length} Plans Stored`;
  document.getElementById("dash-biometrics").textContent = `Budget: ${currentUser.budgetTier || "$"} • ${currentUser.weight}`;

  const logsContainer = document.getElementById("dash-logs-list");
  if (currentUser.mealLogs.length === 0) {
    logsContainer.innerHTML = `<p class="muted-text small">No meals logged yet. Open Meal Planner and click <strong>+ Log Meal</strong>.</p>`;
  } else {
    logsContainer.innerHTML = currentUser.mealLogs
      .map(
        (l) => `
        <div class="record-item">
          <div>
            <strong>${l.mealName}</strong>
            <div class="muted-text small">${l.loggedAt} • ${l.origin} • <span class="budget-pill">${l.budget} ${l.estCost}</span></div>
          </div>
          <div style="text-align:right">
            <strong style="color:var(--sage)">${l.calories} kcal</strong>
            <div class="muted-text small">${l.protein}g P • ${l.carbs}g C • ${l.fats}g F</div>
          </div>
        </div>
      `
      )
      .join("");
  }

  const plansContainer = document.getElementById("dash-plans-list");
  if (currentUser.savedPlans.length === 0) {
    plansContainer.innerHTML = `<p class="muted-text small">No saved plans yet. Generate a schedule and click <strong>Save Plan to DB</strong>.</p>`;
  } else {
    plansContainer.innerHTML = currentUser.savedPlans
      .map(
        (p) => `
        <div class="record-item">
          <div>
            <strong style="color:var(--sage)">${p.days}-Day ${p.condition.toUpperCase()} Plan (${p.budgetTier})</strong>
            <div class="muted-text small">Goal: ${p.goal} • Target: ${p.targetCalories} kcal/day</div>
          </div>
          <span class="muted-text small">${p.createdAt}</span>
        </div>
      `
      )
      .join("");
  }

  document.getElementById("db-json-viewer").textContent = JSON.stringify(currentUser, null, 2);
}