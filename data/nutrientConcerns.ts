import type { DietFilter, DietTag, NutrientPalette } from "./nutrientAtlas";

export type ConcernCategory = "goal" | "cycle";

export type ConcernIconKey =
  | "sparkles"
  | "feather"
  | "zap"
  | "shield"
  | "moon"
  | "bone"
  | "waves"
  | "leaf"
  | "eye"
  | "droplets"
  | "flame"
  | "sprout"
  | "sun"
  | "heart";

export interface ConcernFoodItem {
  name: string;
  serving: string;
  /** Concise evidence-based reason this food helps the goal/phase */
  why: string;
  /** Related nutrient symbols displayed subtly (e.g. ["C", "A"]) */
  nutrients: string[];
  diets: DietTag[];
}

export interface ConcernEntry {
  id: string;
  category: ConcernCategory;
  title: string;
  shortLabel: string;
  subtitle: string;
  icon: ConcernIconKey;
  palette: NutrientPalette;
  /** Nutrient IDs in data/nutrientAtlas.ts so chips open their detail modal */
  nutrientIds: string[];
  /** Honest, scientifically grounded 2-sentence overview */
  scienceSummary: string;
  /** Actionable kitchen/timing habit */
  practicalTip: string;
  /** Optional evidence caveat or what to watch out for */
  evidenceNote: string;
  foods: ConcernFoodItem[];
}

const ALL_DIETS: DietTag[] = ["vegan", "veg", "egg", "non-veg"];
const LACTO_VEG: DietTag[] = ["veg", "egg", "non-veg"];
const EGGETARIAN: DietTag[] = ["egg", "non-veg"];
const NON_VEG: DietTag[] = ["non-veg"];

export const CONCERNS: ConcernEntry[] = [
  // =========================================================================
  // EVERYDAY FOCUS GOALS (10)
  // =========================================================================
  {
    id: "skin-glow",
    category: "goal",
    title: "Skin Glow & Barrier",
    shortLabel: "Skin Glow",
    subtitle: "Collagen synthesis, cell turnover & lipid barrier",
    icon: "sparkles",
    palette: {
      accent: "#E0865E",
      tint: "#2D1F19",
      border: "#633C2B",
      deep: "#F4BCA3",
    },
    nutrientIds: ["vit-c", "vit-a", "vit-e", "min-zn"],
    scienceSummary:
      "Healthy skin radiance depends on steady collagen formation (vitamin C), normal cell turnover (beta-carotene/vitamin A), antioxidant lipid protection (vitamin E & omega-3 fats), and wound/sebum balance (zinc). Diet supports the barrier from within over weeks alongside sun protection and hydration.",
    practicalTip:
      "Pair beta-carotene foods (carrots, palak) with a little fat like ghee, olive oil, or nuts, and finish meals with raw vitamin C (amla or lemon).",
    evidenceNote:
      "Excessive added sugar and poor sleep can worsen dullness and breakouts; no single food replaces gentle skincare or sunscreen.",
    foods: [
      {
        name: "Indian gooseberry (amla) or guava",
        serving: "1–2 amla or 1 medium guava",
        why: "Dense vitamin C cofactor required to cross-link and stabilize collagen.",
        nutrients: ["C"],
        diets: ALL_DIETS,
      },
      {
        name: "Carrots (gajar) & sweet potato",
        serving: "1/2 cup cooked with oil or ghee",
        why: "Beta-carotene converts to vitamin A for smooth epidermal cell renewal.",
        nutrients: ["A"],
        diets: ALL_DIETS,
      },
      {
        name: "Almonds (badam) & sunflower seeds",
        serving: "1 small handful + 1 tbsp seeds",
        why: "Vitamin E protects skin lipids against everyday oxidative stress.",
        nutrients: ["E", "Se"],
        diets: ALL_DIETS,
      },
      {
        name: "Pumpkin seeds (kaddu ke beej)",
        serving: "2 tbsp toasted",
        why: "Plant zinc aids skin repair, healing, and balanced oil production.",
        nutrients: ["Zn", "Mg"],
        diets: ALL_DIETS,
      },
      {
        name: "Walnuts (akhrot) & ground flaxseed (alsi)",
        serving: "4–5 walnut halves or 1 tbsp flax",
        why: "ALA omega-3 fats help support a hydrated, resilient skin barrier.",
        nutrients: ["E"],
        diets: ALL_DIETS,
      },
      {
        name: "Plain curd (dahi) & berries or citrus",
        serving: "1 bowl curd with fruit",
        why: "Probiotics + vitamin C support the gut–skin axis and calm inflammation.",
        nutrients: ["C", "B2", "Zn"],
        diets: LACTO_VEG,
      },
      {
        name: "Whole eggs",
        serving: "2 cooked eggs",
        why: "Provide protein amino acids, selenium, vitamin A, and yolk lipids for tissue repair.",
        nutrients: ["A", "Se", "Zn"],
        diets: EGGETARIAN,
      },
      {
        name: "Salmon, sardines, or mackerel (bangda)",
        serving: "100 g cooked fish, 2x/week",
        why: "Preformed EPA/DHA omega-3s directly reinforce skin barrier elasticity and calm redness.",
        nutrients: ["D", "Se", "E"],
        diets: NON_VEG,
      },
    ],
  },
  {
    id: "hair-health",
    category: "goal",
    title: "Hair & Scalp Health",
    shortLabel: "Hair & Scalp",
    subtitle: "Follicle oxygenation, keratin building & cycling",
    icon: "feather",
    palette: {
      accent: "#C69272",
      tint: "#29201B",
      border: "#594135",
      deep: "#E8C6B0",
    },
    nutrientIds: ["min-fe", "vit-d", "min-zn", "vit-b12"],
    scienceSummary:
      "Hair follicles are among the most metabolically active tissues in the body. Diffuse shedding is frequently linked to low iron stores (ferritin), vitamin D, zinc, vitamin B12, or inadequate daily protein.",
    practicalTip:
      "Combine plant iron (dal, chana, palak) with lemon or amla to improve absorption, and aim to include a solid protein source at every main meal.",
    evidenceNote:
      "High-dose biotin rarely helps unless you have a true biotin deficiency (and can skew lab tests); check ferritin, B12, and vitamin D levels before supplementing.",
    foods: [
      {
        name: "Lentils (masoor, moong, urad dal)",
        serving: "1 katori (3/4 cup) cooked",
        why: "Combines everyday plant protein with iron and folate for follicle division.",
        nutrients: ["Fe", "B9"],
        diets: ALL_DIETS,
      },
      {
        name: "Pumpkin seeds & sesame seeds (til)",
        serving: "2 tbsp roasted",
        why: "Concentrated zinc and iron to support follicle structure and scalp maintenance.",
        nutrients: ["Zn", "Fe"],
        diets: ALL_DIETS,
      },
      {
        name: "Spinach (palak) with lemon",
        serving: "1 cup cooked + squeeze of lemon",
        why: "Iron + folate + vitamin C synergy supports oxygen delivery to roots.",
        nutrients: ["Fe", "C", "B9"],
        diets: ALL_DIETS,
      },
      {
        name: "Amla or red bell pepper",
        serving: "1–2 amla or 1/2 cup raw pepper",
        why: "Vitamin C builds collagen around hair shafts and helps absorb non-heme iron.",
        nutrients: ["C"],
        diets: ALL_DIETS,
      },
      {
        name: "Paneer, curd (dahi) & fortified milk",
        serving: "100 g paneer or 1 glass milk",
        why: "Complete protein plus B12 and vitamin D for normal hair growth cycles.",
        nutrients: ["B12", "D", "Zn"],
        diets: LACTO_VEG,
      },
      {
        name: "Whole eggs",
        serving: "2 cooked eggs",
        why: "Bioavailable protein, B12, selenium, zinc, and vitamin D in one simple meal.",
        nutrients: ["D", "B12", "Se"],
        diets: EGGETARIAN,
      },
      {
        name: "Sardines, salmon, or mackerel",
        serving: "100 g cooked fish",
        why: "Rich in omega-3 fats, vitamin D, B12, and protein for scalp comfort.",
        nutrients: ["D", "B12", "Fe"],
        diets: NON_VEG,
      },
    ],
  },
  {
    id: "energy-fatigue",
    category: "goal",
    title: "Energy & Fatigue Support",
    shortLabel: "Energy",
    subtitle: "Cellular ATP production & steady oxygen transport",
    icon: "zap",
    palette: {
      accent: "#DFBA52",
      tint: "#2B2415",
      border: "#615024",
      deep: "#F4DF9F",
    },
    nutrientIds: ["min-fe", "vit-b12", "vit-b1", "vit-b6", "vit-b9", "min-mg"],
    scienceSummary:
      "True fatigue often traces back to sluggish oxygen transport (iron, B12, folate) or missing B-vitamin and magnesium cofactors that convert carbs and fats into ATP — not a lack of caffeine.",
    practicalTip:
      "Keep tea and coffee at least 45–60 minutes away from iron-rich lunches, since tannins noticeably reduce plant iron absorption.",
    evidenceNote:
      "Persistent exhaustion deserves routine bloodwork (hemoglobin, ferritin, B12, vitamin D, and TSH) rather than guessing with energy shots.",
    foods: [
      {
        name: "Chickpeas (chana) & rajma",
        serving: "1 cup cooked with lemon",
        why: "Slow-release complex carbs, iron, folate, and B6 for steady afternoon energy.",
        nutrients: ["Fe", "B6", "B9"],
        diets: ALL_DIETS,
      },
      {
        name: "Rolled oats or brown rice with dal",
        serving: "1 bowl cooked",
        why: "Thiamine (B1) and magnesium unlock glucose into steady cellular energy.",
        nutrients: ["B1", "Mg"],
        diets: ALL_DIETS,
      },
      {
        name: "Banana & roasted peanuts (moongphali)",
        serving: "1 banana + 1 small handful peanuts",
        why: "Fast, crash-free pairing of B6, B3, potassium, and healthy fats.",
        nutrients: ["B6", "B3", "K"],
        diets: ALL_DIETS,
      },
      {
        name: "Fortified nutritional yeast or plant milk",
        serving: "1–2 tbsp yeast or 1 glass milk",
        why: "Provides reliable vitamin B12 needed for healthy red blood cells.",
        nutrients: ["B12", "B2"],
        diets: ALL_DIETS,
      },
      {
        name: "Curd (dahi) & milk",
        serving: "1 bowl curd or 1 glass warm milk",
        why: "Supplies natural B12, riboflavin (B2), and protein without sugar crashes.",
        nutrients: ["B12", "B2"],
        diets: LACTO_VEG,
      },
      {
        name: "Whole eggs",
        serving: "2 cooked eggs",
        why: "Compact source of B12, iron, and choline to support focus and stamina.",
        nutrients: ["B12", "Fe", "B2"],
        diets: EGGETARIAN,
      },
      {
        name: "Fish (sardines, tuna) or chicken",
        serving: "100 g cooked",
        why: "Highly absorbable heme iron and B12 to quickly replenish depleted stores.",
        nutrients: ["Fe", "B12", "B3"],
        diets: NON_VEG,
      },
    ],
  },
  {
    id: "immunity",
    category: "goal",
    title: "Immunity & Recovery",
    shortLabel: "Immunity",
    subtitle: "White blood cell readiness & mucosal barrier defense",
    icon: "shield",
    palette: {
      accent: "#E69F52",
      tint: "#2D2116",
      border: "#654626",
      deep: "#F6CEA0",
    },
    nutrientIds: ["vit-c", "vit-d", "min-zn", "vit-a", "min-se"],
    scienceSummary:
      "The immune system cannot be 'over-boosted' — it works best when consistently supplied with vitamin C, vitamin D, zinc, vitamin A, and selenium to maintain barrier tissues and balanced inflammatory responses.",
    practicalTip:
      "Eat colorful produce daily (orange, green, red) alongside a fermented food and adequate protein rather than megadosing only after getting sick.",
    evidenceNote:
      "Sleep quality, hand hygiene, vaccinations, and stress recovery have just as much impact on infection frequency as diet.",
    foods: [
      {
        name: "Amla, guava & citrus fruits",
        serving: "1 fruit or 1–2 fresh amla",
        why: "Supports neutrophil function and antioxidant defense during viral exposure.",
        nutrients: ["C"],
        diets: ALL_DIETS,
      },
      {
        name: "Pumpkin seeds & chickpeas (chana)",
        serving: "2 tbsp seeds or 1 cup chana",
        why: "Zinc plays a direct structural role in normal immune cell signaling.",
        nutrients: ["Zn"],
        diets: ALL_DIETS,
      },
      {
        name: "Carrots, pumpkin & drumstick leaves (moringa)",
        serving: "1 cup cooked",
        why: "Vitamin A keeps nasal, throat, and gut linings intact as first-line barriers.",
        nutrients: ["A", "C"],
        diets: ALL_DIETS,
      },
      {
        name: "Brazil nuts & sunflower seeds",
        serving: "1–2 Brazil nuts or 2 tbsp seeds",
        why: "Selenium powers antioxidant enzymes that regulate immune inflammation.",
        nutrients: ["Se", "E"],
        diets: ALL_DIETS,
      },
      {
        name: "Curd (dahi) & fortified milk",
        serving: "1 bowl fresh curd daily",
        why: "Live cultures nurture gut-associated immune tissue, plus vitamin D and zinc.",
        nutrients: ["D", "Zn", "B12"],
        diets: LACTO_VEG,
      },
      {
        name: "Eggs (with yolks)",
        serving: "2 cooked eggs",
        why: "Delivers vitamin D, selenium, vitamin A, and zinc in easy-to-digest form.",
        nutrients: ["D", "A", "Se"],
        diets: EGGETARIAN,
      },
      {
        name: "Salmon, mackerel, or chicken soup",
        serving: "100 g fish or warm broth",
        why: "Combines vitamin D, selenium, zinc, and hydrating amino acids for recovery.",
        nutrients: ["D", "Se", "Zn"],
        diets: NON_VEG,
      },
    ],
  },
  {
    id: "sleep-mood",
    category: "goal",
    title: "Calm, Mood & Sleep",
    shortLabel: "Sleep & Mood",
    subtitle: "Neurotransmitter cofactors & nervous system relaxation",
    icon: "moon",
    palette: {
      accent: "#B896BF",
      tint: "#261F28",
      border: "#55415B",
      deep: "#DFCBE3",
    },
    nutrientIds: ["min-mg", "vit-b6", "vit-d", "vit-b9"],
    scienceSummary:
      "Magnesium supports inhibitory GABA signaling and muscle relaxation, while vitamin B6 and folate help build serotonin and melatonin from dietary tryptophan. Evening meals with complex carbs help ease tryptophan across the blood–brain barrier.",
    practicalTip:
      "Pair a gentle complex carb + magnesium/tryptophan snack in the evening (like warm oats, banana, or warm milk with badam) and avoid caffeine after early afternoon.",
    evidenceNote:
      "Persistent low mood, anxiety, or insomnia warrants professional care alongside nutrition and sleep hygiene.",
    foods: [
      {
        name: "Pumpkin seeds & almonds (badam)",
        serving: "2 tbsp seeds or 8–10 soaked almonds",
        why: "Rich in magnesium and tryptophan to support nervous system unwind.",
        nutrients: ["Mg", "E"],
        diets: ALL_DIETS,
      },
      {
        name: "Banana & rolled oats",
        serving: "1 banana over warm oats",
        why: "B6 + magnesium + slow carbs support natural evening melatonin pathways.",
        nutrients: ["B6", "Mg", "K"],
        diets: ALL_DIETS,
      },
      {
        name: "Spinach (palak) & lentils (dal)",
        serving: "1 cup cooked dal palak",
        why: "Folate and magnesium contribute to balanced neurotransmitter synthesis.",
        nutrients: ["B9", "Mg"],
        diets: ALL_DIETS,
      },
      {
        name: "Dark chocolate (70%+ cacao)",
        serving: "2 small squares (earlier in day)",
        why: "Provides magnesium and flavanols without excess refined sugar.",
        nutrients: ["Mg"],
        diets: ALL_DIETS,
      },
      {
        name: "Warm milk (haldi doodh) or curd",
        serving: "1 cup warm milk before dusk/evening",
        why: "Natural tryptophan, calcium, and modest vitamin D promote restful sleep.",
        nutrients: ["Ca", "D", "B12"],
        diets: LACTO_VEG,
      },
      {
        name: "Whole eggs",
        serving: "2 cooked eggs at breakfast/dinner",
        why: "Provides B6, vitamin D, and complete tryptophan for circadian steadiness.",
        nutrients: ["B6", "D"],
        diets: EGGETARIAN,
      },
      {
        name: "Salmon or mackerel",
        serving: "100 g cooked fish",
        why: "Omega-3 EPA/DHA and vitamin D are well-studied in mood regulation.",
        nutrients: ["D", "B6", "Mg"],
        diets: NON_VEG,
      },
    ],
  },
  {
    id: "bones-joints",
    category: "goal",
    title: "Bone & Joint Strength",
    shortLabel: "Bones & Joints",
    subtitle: "Mineral density, matrix locking & cartilage support",
    icon: "bone",
    palette: {
      accent: "#C4B39B",
      tint: "#26221D",
      border: "#554C40",
      deep: "#E6DAC8",
    },
    nutrientIds: ["min-ca", "vit-d", "vit-k", "min-mg", "vit-c"],
    scienceSummary:
      "Strong bones require more than calcium alone: vitamin D absorbs calcium in the gut, magnesium converts vitamin D into its active form, and vitamin K helps direct calcium into the bone matrix while vitamin C supports joint collagen.",
    practicalTip:
      "Spread calcium across two smaller meals rather than one giant dose, and pair nutrition with regular strength or weight-bearing movement.",
    evidenceNote:
      "Avoid high-dose calcium supplements unless medically advised; food-first calcium paired with adequate vitamin D is generally preferred.",
    foods: [
      {
        name: "Ragi (finger millet)",
        serving: "2 ragi rotis or 1 bowl ragi malt",
        why: "One of the richest traditional Indian plant sources of calcium.",
        nutrients: ["Ca", "Mg"],
        diets: ALL_DIETS,
      },
      {
        name: "Sesame seeds (til) & calcium-set tofu",
        serving: "2 tbsp til or 100 g firm tofu",
        why: "Bioavailable non-dairy calcium plus magnesium and trace minerals.",
        nutrients: ["Ca", "Mg", "Zn"],
        diets: ALL_DIETS,
      },
      {
        name: "Spinach (palak), methi & broccoli",
        serving: "1 cup sautéed with oil/ghee",
        why: "Vitamin K1 activates osteocalcin proteins that bind calcium into bone.",
        nutrients: ["K", "Mg", "C"],
        diets: ALL_DIETS,
      },
      {
        name: "UV-exposed mushrooms & fortified plant milk",
        serving: "1 cup sautéed or 1 glass milk",
        why: "Provides plant-friendly vitamin D to drive calcium absorption.",
        nutrients: ["D", "Ca"],
        diets: ALL_DIETS,
      },
      {
        name: "Curd (dahi), paneer & milk",
        serving: "1 bowl curd + 1 glass milk",
        why: "Highly absorbable calcium paired with bone-building protein and K2.",
        nutrients: ["Ca", "K", "D"],
        diets: LACTO_VEG,
      },
      {
        name: "Whole eggs",
        serving: "2 cooked eggs",
        why: "Supplies vitamin D and vitamin K2 alongside complete structural protein.",
        nutrients: ["D", "K"],
        diets: EGGETARIAN,
      },
      {
        name: "Sardines with soft edible bones",
        serving: "100 g cooked or canned",
        why: "Delivers calcium, vitamin D, protein, and omega-3s all at once.",
        nutrients: ["Ca", "D"],
        diets: NON_VEG,
      },
    ],
  },
  {
    id: "thyroid",
    category: "goal",
    title: "Thyroid & Metabolic Pace",
    shortLabel: "Thyroid",
    subtitle: "Hormone synthesis & T4-to-T3 activation",
    icon: "waves",
    palette: {
      accent: "#7FA8C9",
      tint: "#1B2229",
      border: "#3B4F61",
      deep: "#B9D5EC",
    },
    nutrientIds: ["min-i", "min-se", "min-fe", "min-zn"],
    scienceSummary:
      "The thyroid gland uses iodine to construct T4/T3 hormones and selenium-dependent enzymes to convert inactive T4 into active T3. Iron and zinc also help thyroid hormone production run smoothly.",
    practicalTip:
      "Normal cooked servings of cruciferous vegetables (cabbage, broccoli, cauliflower) are perfectly safe for most people with thyroid issues — just keep iodized salt consistent.",
    evidenceNote:
      "Do not take kelp/high-dose iodine tablets without a doctor's advice; *excess* iodine can worsen thyroid conditions such as Hashimoto's or hyperthyroidism.",
    foods: [
      {
        name: "Everyday iodized salt (in cooking)",
        serving: "Normal home-cooking pinch (not excess)",
        why: "Most steady, predictable dietary source of iodine worldwide.",
        nutrients: ["I"],
        diets: ALL_DIETS,
      },
      {
        name: "Brazil nuts (strictly 1–2/day)",
        serving: "1–2 whole nuts",
        why: "Covers daily selenium to power T4-to-T3 conversion enzymes.",
        nutrients: ["Se"],
        diets: ALL_DIETS,
      },
      {
        name: "Sunflower seeds & pumpkin seeds",
        serving: "2 tbsp toasted seeds",
        why: "Supplies selenium, zinc, and magnesium for balanced hormone metabolism.",
        nutrients: ["Se", "Zn", "Mg"],
        diets: ALL_DIETS,
      },
      {
        name: "Lentils (dal) & roasted chana",
        serving: "1 cup cooked dal",
        why: "Iron and zinc support thyroid peroxidase activity and steady energy.",
        nutrients: ["Fe", "Zn"],
        diets: ALL_DIETS,
      },
      {
        name: "Plain curd (dahi), milk & paneer",
        serving: "1 bowl curd or 1 glass milk",
        why: "Provides reliable dairy iodine, selenium, and zinc together.",
        nutrients: ["I", "Se", "Zn"],
        diets: LACTO_VEG,
      },
      {
        name: "Whole eggs",
        serving: "2 cooked eggs (keep yolk)",
        why: "Natural iodine and selenium duo in one balanced breakfast.",
        nutrients: ["I", "Se"],
        diets: EGGETARIAN,
      },
      {
        name: "Prawns, cod, or coastal fish",
        serving: "100 g cooked seafood",
        why: "Marine iodine and selenium packaged together at gentle food levels.",
        nutrients: ["I", "Se"],
        diets: NON_VEG,
      },
    ],
  },
  {
    id: "gut-digestion",
    category: "goal",
    title: "Gut & Steady Digestion",
    shortLabel: "Gut Health",
    subtitle: "Microbiome diversity, motility & lining repair",
    icon: "leaf",
    palette: {
      accent: "#7EB385",
      tint: "#1B261D",
      border: "#3C5A41",
      deep: "#B6DBBA",
    },
    nutrientIds: ["min-mg", "min-zn", "vit-b1", "vit-b9"],
    scienceSummary:
      "A resilient gut microbiome thrives on diverse plant fibers, natural prebiotics, and fermented foods — while zinc helps maintain tight intestinal lining junctions and magnesium helps smooth digestive motility.",
    practicalTip:
      "Add fiber gradually alongside plenty of water, and rotate different dals, grains, nuts, and vegetables across the week rather than eating the same bowl daily.",
    evidenceNote:
      "If you experience persistent bloating, pain, or IBS-like symptoms, higher fiber can sometimes temporarily worsen gas — introduce gently and check with a clinician.",
    foods: [
      {
        name: "Slightly green banana & rolled oats",
        serving: "1 banana + 1/2 cup oats",
        why: "Resistant starch and soluble beta-glucan fiber feed beneficial gut microbes.",
        nutrients: ["B6", "Mg", "K"],
        diets: ALL_DIETS,
      },
      {
        name: "Soaked lentils (moong dal) & chana",
        serving: "3/4–1 cup well-cooked",
        why: "Prebiotic fiber, folate, and thiamine; soaking improves digestibility.",
        nutrients: ["B1", "B9", "Mg"],
        diets: ALL_DIETS,
      },
      {
        name: "Naturally fermented idli, dosa, or kanji",
        serving: "2 idlis or 1 bowl fermented food",
        why: "Traditional fermentation eases mineral bioavailability and adds gentle acids.",
        nutrients: ["B1", "B2"],
        diets: ALL_DIETS,
      },
      {
        name: "Pumpkin seeds & soaked chia/flaxseed",
        serving: "1–2 tbsp hydrated",
        why: "Zinc reinforces the gut lining while soluble gel fiber supports regularity.",
        nutrients: ["Zn", "Mg"],
        diets: ALL_DIETS,
      },
      {
        name: "Fresh curd (dahi) & buttermilk (chaas)",
        serving: "1 bowl curd or 1 glass jeera chaas",
        why: "Live probiotic cultures support balanced gut flora after meals.",
        nutrients: ["Ca", "B12", "Zn"],
        diets: LACTO_VEG,
      },
      {
        name: "Light poached or soft-boiled eggs",
        serving: "1–2 cooked eggs",
        why: "Gentle, low-residue complete protein with zinc and selenium for repair.",
        nutrients: ["Zn", "Se"],
        diets: EGGETARIAN,
      },
      {
        name: "Baked white fish or gentle chicken stew",
        serving: "100 g cooked",
        why: "Easy-to-digest protein and zinc for soothing recovery meals.",
        nutrients: ["Zn", "B3"],
        diets: NON_VEG,
      },
    ],
  },
  {
    id: "eye-health",
    category: "goal",
    title: "Eye Health & Screen Comfort",
    shortLabel: "Eye Health",
    subtitle: "Retinal pigment, night vision & oxidative defense",
    icon: "eye",
    palette: {
      accent: "#A1B56C",
      tint: "#212618",
      border: "#4B5633",
      deep: "#CFDCAC",
    },
    nutrientIds: ["vit-a", "vit-c", "vit-e", "min-zn"],
    scienceSummary:
      "Your retina relies on vitamin A for low-light rhodopsin vision, zinc to carry vitamin A into the eye, and antioxidants (vitamins C & E, plus lutein/zeaxanthin from leafy greens) to buffer high-energy light stress.",
    practicalTip:
      "Pair dark leafy greens (palak, methi, kale) with a small fat source — lutein and beta-carotene absorb far better in fat.",
    evidenceNote:
      "Pair nutrition with the 20-20-20 screen break habit, proper lighting, and routine eye exams.",
    foods: [
      {
        name: "Spinach (palak) & mustard greens (sarson)",
        serving: "1 cup sautéed with ghee/oil",
        why: "Rich in lutein and zeaxanthin macular pigments plus vitamin A precursors.",
        nutrients: ["A", "E", "K"],
        diets: ALL_DIETS,
      },
      {
        name: "Carrots (gajar) & sweet potato",
        serving: "1 medium carrot or small tuber",
        why: "Beta-carotene helps maintain night vision and surface eye moisture.",
        nutrients: ["A"],
        diets: ALL_DIETS,
      },
      {
        name: "Red/yellow bell pepper & amla",
        serving: "1/2 cup raw or 1–2 amla",
        why: "Vitamin C supports delicate ocular blood vessels and lens protection.",
        nutrients: ["C"],
        diets: ALL_DIETS,
      },
      {
        name: "Almonds (badam) & sunflower seeds",
        serving: "1 small handful + 1 tbsp seeds",
        why: "Vitamin E shields fatty retinal membranes from oxidative wear.",
        nutrients: ["E", "Zn"],
        diets: ALL_DIETS,
      },
      {
        name: "Curd (dahi) & pumpkin seed garnish",
        serving: "1 bowl curd + 1 tbsp seeds",
        why: "Combines vitamin A, riboflavin, and zinc for retinal nutrient transport.",
        nutrients: ["Zn", "B2", "A"],
        diets: LACTO_VEG,
      },
      {
        name: "Egg yolks",
        serving: "2 whole eggs",
        why: "Highly bioavailable lutein and zeaxanthin dissolved in natural yolk fats.",
        nutrients: ["A", "Zn", "E"],
        diets: EGGETARIAN,
      },
      {
        name: "Salmon, sardines, or mackerel",
        serving: "100 g cooked fish",
        why: "DHA omega-3 fatty acid is a core structural component of the retina.",
        nutrients: ["D", "A", "E"],
        diets: NON_VEG,
      },
    ],
  },
  {
    id: "muscle-recovery",
    category: "goal",
    title: "Muscle Recovery & Hydration",
    shortLabel: "Recovery",
    subtitle: "Electrolyte balance, cramp prevention & repair",
    icon: "droplets",
    palette: {
      accent: "#6EBAB0",
      tint: "#192624",
      border: "#355953",
      deep: "#AEE2DA",
    },
    nutrientIds: ["min-k", "min-mg", "min-ca", "vit-b6", "vit-d"],
    scienceSummary:
      "Muscles contract with calcium and relax with magnesium while potassium maintains nerve-to-muscle hydration balance. Pairing electrolytes with protein and carbohydrates after exercise speeds glycogen and tissue repair.",
    practicalTip:
      "In warm weather or after heavy sweating, sip tender coconut water or lightly salted chaas alongside water rather than plain water alone.",
    evidenceNote:
      "Chronic muscle cramps can also stem from dehydration or overtraining; stretch gently and balance electrolytes across the whole day.",
    foods: [
      {
        name: "Tender coconut water (nariyal pani)",
        serving: "1 fresh glass (250 ml)",
        why: "Gentle, naturally occurring potassium electrolyte for post-sweat rehydration.",
        nutrients: ["K"],
        diets: ALL_DIETS,
      },
      {
        name: "Banana & skin-on potato",
        serving: "1 banana or 1 baked potato",
        why: "Replaces potassium and muscle glycogen alongside vitamin B6.",
        nutrients: ["K", "B6"],
        diets: ALL_DIETS,
      },
      {
        name: "Pumpkin seeds & dark leafy greens",
        serving: "2 tbsp seeds or 1 cup palak",
        why: "Magnesium assists muscle relaxation and steady post-workout recovery.",
        nutrients: ["Mg", "K"],
        diets: ALL_DIETS,
      },
      {
        name: "Tofu, chana & roasted peanuts",
        serving: "100 g tofu or 1 cup chana",
        why: "Plant protein with calcium, magnesium, and B-vitamins for repair.",
        nutrients: ["Ca", "Mg", "B3"],
        diets: ALL_DIETS,
      },
      {
        name: "Lightly salted buttermilk (chaas) or curd",
        serving: "1 tall glass chaas or 1 bowl curd",
        why: "Electrolytes, calcium, water, and whey/casein protein in one glass.",
        nutrients: ["Ca", "K", "B12"],
        diets: LACTO_VEG,
      },
      {
        name: "Whole eggs",
        serving: "2–3 cooked eggs post-workout",
        why: "High-leucine complete protein plus vitamin D for muscle synthesis.",
        nutrients: ["D", "B12", "B6"],
        diets: EGGETARIAN,
      },
      {
        name: "Salmon or grilled chicken breast",
        serving: "100–120 g cooked",
        why: "Dense complete protein, potassium, and omega-3s to calm post-training soreness.",
        nutrients: ["K", "B6", "D"],
        diets: NON_VEG,
      },
    ],
  },

  // =========================================================================
  // MENSTRUAL CYCLE PHASES (4 — Evidence-based averages for ~28-day cycle)
  // =========================================================================
  {
    id: "phase-menstrual",
    category: "cycle",
    title: "Menstrual Phase",
    shortLabel: "Menstrual (D1–5)",
    subtitle: "Days ~1–5 · Bleeding & iron replenishment",
    icon: "flame",
    palette: {
      accent: "#D97C70",
      tint: "#2C1C1A",
      border: "#643934",
      deep: "#F1BCB5",
    },
    nutrientIds: ["min-fe", "vit-c", "min-mg", "min-k", "vit-b12"],
    scienceSummary:
      "Menstrual bleeding steadily uses up iron stores, while higher prostaglandin levels drive uterine cramping and fatigue. Prioritizing iron paired with vitamin C, magnesium, potassium, and omega-3 fats gently supports energy and comfort.",
    practicalTip:
      "Lean into warm, easy-to-digest meals (dal khichdi with palak, lemon, and a spoon of ghee) and pause tea or coffee for an hour after iron-rich meals.",
    evidenceNote:
      "Heavy bleeding (soaking pads/tampons rapidly) warrants checking ferritin and hemoglobin with a doctor; nutrition complements, not replaces, care.",
    foods: [
      {
        name: "Lentils (masoor / moong dal) with lemon",
        serving: "1 warm bowl cooked dal + fresh lemon",
        why: "Rebuilds plant iron while vitamin C markedly boosts non-heme iron uptake.",
        nutrients: ["Fe", "C", "B9"],
        diets: ALL_DIETS,
      },
      {
        name: "Spinach (palak), dates & roasted chana",
        serving: "1 cup cooked palak + 2 dates",
        why: "Iron, potassium, and gentle natural carbohydrates for low-energy days.",
        nutrients: ["Fe", "K", "Mg"],
        diets: ALL_DIETS,
      },
      {
        name: "Pumpkin seeds & dark chocolate (70%+)",
        serving: "2 tbsp seeds or 2 squares chocolate",
        why: "Magnesium supports smooth muscle relaxation and may help ease cramping.",
        nutrients: ["Mg", "Fe", "Zn"],
        diets: ALL_DIETS,
      },
      {
        name: "Amla, orange, or warm lemon water",
        serving: "1 citrus fruit or 1–2 amla",
        why: "Vitamin C pairs with every plant iron source eaten during your period.",
        nutrients: ["C"],
        diets: ALL_DIETS,
      },
      {
        name: "Warm turmeric milk or plain curd",
        serving: "1 cup warm milk or 1 bowl curd",
        why: "Calcium, vitamin B12, and soothing warmth for comfort and rest.",
        nutrients: ["Ca", "B12"],
        diets: LACTO_VEG,
      },
      {
        name: "Whole eggs",
        serving: "2 soft-boiled or scrambled eggs",
        why: "Easy-to-digest protein, iron, and B12 to steady energy during bleeding.",
        nutrients: ["Fe", "B12"],
        diets: EGGETARIAN,
      },
      {
        name: "Salmon, sardines, or chicken liver (occasional)",
        serving: "75–100 g cooked",
        why: "Highly absorbable heme iron plus anti-inflammatory omega-3 fats.",
        nutrients: ["Fe", "B12", "D"],
        diets: NON_VEG,
      },
    ],
  },
  {
    id: "phase-follicular",
    category: "cycle",
    title: "Follicular Phase",
    shortLabel: "Follicular (D6–13)",
    subtitle: "Days ~6–13 · Estrogen rising & renewal",
    icon: "sprout",
    palette: {
      accent: "#7EB385",
      tint: "#1B261D",
      border: "#3C5A41",
      deep: "#B6DBBA",
    },
    nutrientIds: ["vit-b9", "vit-b6", "vit-e", "min-zn", "min-fe"],
    scienceSummary:
      "As follicles develop and estrogen rises after menstruation, the uterine lining actively rebuilds and energy typically climbs. Folate, zinc, iron, B6, and fiber-rich cruciferous vegetables support healthy cell division and balanced estrogen metabolism.",
    practicalTip:
      "Enjoy crisp, vibrant plates — lightly sautéed greens, sprouts, berries, and fermented foods pair naturally with this rebuilding window.",
    evidenceNote:
      "Cycle lengths vary widely; day ranges are illustrative for a ~28-day cycle rather than strict deadlines.",
    foods: [
      {
        name: "Sprouted moong & chickpea salad",
        serving: "1 bowl sprouted with lemon & veggies",
        why: "Folate, zinc, and B6 support rapid cell renewal; sprouting lowers phytates.",
        nutrients: ["B9", "Zn", "B6"],
        diets: ALL_DIETS,
      },
      {
        name: "Broccoli, cabbage & fenugreek (methi)",
        serving: "1 cup lightly cooked",
        why: "Fiber and phytonutrients assist healthy hepatic estrogen processing.",
        nutrients: ["K", "C", "B9"],
        diets: ALL_DIETS,
      },
      {
        name: "Avocado, almonds & sunflower seeds",
        serving: "1/2 avocado or 1 handful nuts/seeds",
        why: "Vitamin E and monounsaturated fats support developing follicles and lining.",
        nutrients: ["E", "Mg"],
        diets: ALL_DIETS,
      },
      {
        name: "Ground flaxseed (alsi) & pumpkin seeds",
        serving: "1 tbsp flax + 1 tbsp pumpkin seeds",
        why: "Lignans, zinc, and omega-3 ALA complement rising-estrogen physiology.",
        nutrients: ["Zn", "Mg"],
        diets: ALL_DIETS,
      },
      {
        name: "Paneer palak or curd (dahi) bowl",
        serving: "100 g paneer or 1 bowl curd",
        why: "Complete protein, folate, zinc, and live cultures for gut estrogen clearance.",
        nutrients: ["B9", "Zn", "B12"],
        diets: LACTO_VEG,
      },
      {
        name: "Whole eggs",
        serving: "2 cooked eggs",
        why: "Folate, B6, choline, and vitamin E for healthy follicular development.",
        nutrients: ["B9", "B6", "E"],
        diets: EGGETARIAN,
      },
      {
        name: "Salmon or mackerel with greens",
        serving: "100 g cooked fish",
        why: "Supports recovery of iron stores while supplying omega-3s and vitamin D.",
        nutrients: ["D", "Fe", "B6"],
        diets: NON_VEG,
      },
    ],
  },
  {
    id: "phase-ovulation",
    category: "cycle",
    title: "Ovulation Phase",
    shortLabel: "Ovulation (D13–15)",
    subtitle: "Mid-cycle · LH surge & antioxidant demand",
    icon: "sun",
    palette: {
      accent: "#DFBA52",
      tint: "#2B2415",
      border: "#615024",
      deep: "#F4DF9F",
    },
    nutrientIds: ["vit-c", "vit-e", "min-zn", "min-se", "vit-b9"],
    scienceSummary:
      "Ovulation involves brief, normal local oxidative activity as the dominant follicle releases an egg, alongside peak estrogen. Antioxidants (vitamin C, vitamin E, selenium), zinc, folate, and steady hydration support a healthy follicular environment and normal mid-cycle hormone clearance.",
    practicalTip:
      "Build lighter, hydrating, antioxidant-rich plates with colorful fruits, leafy greens, nuts/seeds, and plenty of water or coconut water.",
    evidenceNote:
      "Nutrition supports overall reproductive health and normal cycles — no specific food can trigger or guarantee ovulation on its own.",
    foods: [
      {
        name: "Berries, guava & red bell peppers",
        serving: "1 cup berries or 1 guava",
        why: "Polyphenols and vitamin C buffer brief mid-cycle oxidative activity.",
        nutrients: ["C"],
        diets: ALL_DIETS,
      },
      {
        name: "Almonds (badam) & sunflower seeds",
        serving: "1 small handful + 1 tbsp seeds",
        why: "Vitamin E protects lipid-rich reproductive cells from oxidative stress.",
        nutrients: ["E", "Se"],
        diets: ALL_DIETS,
      },
      {
        name: "Brazil nuts (1–2/day) & whole grains",
        serving: "1–2 nuts or 1 cup oats/brown rice",
        why: "Selenium powers glutathione antioxidant protection around the follicle.",
        nutrients: ["Se", "B1"],
        diets: ALL_DIETS,
      },
      {
        name: "Spinach (palak), chickpeas & asparagus",
        serving: "1 cup cooked",
        why: "Folate and zinc are vital cofactors for healthy cell division and DNA.",
        nutrients: ["B9", "Zn"],
        diets: ALL_DIETS,
      },
      {
        name: "Tender coconut water (nariyal pani)",
        serving: "1 fresh glass",
        why: "Supports mid-cycle hydration and healthy cervical fluid balance.",
        nutrients: ["K"],
        diets: ALL_DIETS,
      },
      {
        name: "Plain curd (dahi) & sesame/pumpkin seeds",
        serving: "1 bowl curd + 2 tbsp seeds",
        why: "Zinc, calcium, and probiotics help clear peak estrogen comfortably.",
        nutrients: ["Zn", "Ca", "Se"],
        diets: LACTO_VEG,
      },
      {
        name: "Whole eggs",
        serving: "2 cooked eggs",
        why: "Provides choline, folate, selenium, and zinc in a balanced protein meal.",
        nutrients: ["Se", "B9", "Zn"],
        diets: EGGETARIAN,
      },
      {
        name: "Salmon, sardines, or prawns",
        serving: "100 g cooked seafood",
        why: "Omega-3 fatty acids, selenium, zinc, and vitamin D support reproductive tissue.",
        nutrients: ["Se", "Zn", "D"],
        diets: NON_VEG,
      },
    ],
  },
  {
    id: "phase-luteal",
    category: "cycle",
    title: "Luteal Phase",
    shortLabel: "Luteal (D16–28)",
    subtitle: "Days ~16–28 · Progesterone & PMS steadiness",
    icon: "heart",
    palette: {
      accent: "#CC8496",
      tint: "#2B1D22",
      border: "#613B47",
      deep: "#EBC0CB",
    },
    nutrientIds: ["min-mg", "vit-b6", "min-ca", "min-k", "vit-b1"],
    scienceSummary:
      "Progesterone dominates the luteal phase, nudging resting energy needs slightly higher and increasing sensitivity to blood-sugar dips. Clinical trials find calcium and vitamin B6 can modestly ease PMS mood and physical symptoms, while magnesium supports sleep and lower bloating.",
    practicalTip:
      "Include steady complex carbs (sweet potato, ragi, oats, dal) with protein at meals to curb cravings, and go easy on excess sodium and late caffeine.",
    evidenceNote:
      "Severe mood swings or disruption to daily life before periods may signal PMDD — speak with a clinician or gynecologist for targeted support.",
    foods: [
      {
        name: "Sweet potato (shakarkandi) & oats",
        serving: "1 small tuber or 1 bowl oats",
        why: "Slow complex carbs steady blood sugar and support serotonin in late cycle.",
        nutrients: ["B1", "B6", "K"],
        diets: ALL_DIETS,
      },
      {
        name: "Chickpeas (chana) & banana",
        serving: "1 cup chana or 1 ripe banana",
        why: "Vitamin B6 is one of the best-studied nutrients for easing PMS irritability.",
        nutrients: ["B6", "K", "Mg"],
        diets: ALL_DIETS,
      },
      {
        name: "Pumpkin seeds & dark chocolate (70%+)",
        serving: "2 tbsp seeds + 2 squares chocolate",
        why: "Magnesium eases water retention, muscle tension, and luteal sleep disruption.",
        nutrients: ["Mg"],
        diets: ALL_DIETS,
      },
      {
        name: "Ragi (finger millet) & sesame seeds (til)",
        serving: "2 ragi rotis or 2 tbsp til",
        why: "Plant calcium supports PMS symptom reduction shown in clinical studies.",
        nutrients: ["Ca", "Mg"],
        diets: ALL_DIETS,
      },
      {
        name: "Curd (dahi), paneer & warm milk",
        serving: "1 bowl curd or 1 glass milk",
        why: "Bioavailable calcium + tryptophan help calm mood and evening cravings.",
        nutrients: ["Ca", "B12", "D"],
        diets: LACTO_VEG,
      },
      {
        name: "Whole eggs",
        serving: "2 cooked eggs",
        why: "Steady protein, B6, and vitamin D buffer late-cycle energy dips.",
        nutrients: ["B6", "D"],
        diets: EGGETARIAN,
      },
      {
        name: "Salmon or mackerel",
        serving: "100 g cooked fish",
        why: "Anti-inflammatory omega-3s, B6, and vitamin D help ease breast/mood discomfort.",
        nutrients: ["B6", "D", "K"],
        diets: NON_VEG,
      },
    ],
  },
];

export const GOAL_CONCERNS = CONCERNS.filter((c) => c.category === "goal");
export const CYCLE_CONCERNS = CONCERNS.filter((c) => c.category === "cycle");

export function getMatchingConcernFoods(
  concern: ConcernEntry,
  diet: DietFilter
): ConcernFoodItem[] {
  if (diet === "all") return concern.foods;
  return concern.foods.filter((food) => food.diets.includes(diet));
}
