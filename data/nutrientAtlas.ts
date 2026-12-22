export type DietTag = "vegan" | "veg" | "egg" | "non-veg";

export type DietFilter = "all" | DietTag;

export type NutrientGroup = "vitamin" | "mineral";

export type FoodIconKey =
  | "carrot"
  | "wheat"
  | "nut"
  | "bean"
  | "banana"
  | "leaf"
  | "milk"
  | "citrus"
  | "sun"
  | "sprout"
  | "salad"
  | "bone"
  | "flame"
  | "moon"
  | "shell"
  | "droplets"
  | "waves"
  | "egg";

export interface FoodOption {
  name: string;
  serving: string;
  diets: DietTag[];
  /** Optional short note for dishes/context (e.g. "Indian staple", "Fortified") */
  note?: string;
}

export interface NutrientPalette {
  /** Primary earthy ink/pigment color */
  accent: string;
  /** Soft botanical card wash */
  tint: string;
  /** Delicate matching border tint */
  border: string;
  /** Darker readable shade for small text on tinted surfaces */
  deep: string;
}

export interface NutrientEntry {
  id: string;
  number: string;
  symbol: string;
  name: string;
  shortName: string;
  latinOrAlt: string;
  group: NutrientGroup;
  benefitTag: string;
  whyItMatters: string;
  absorptionTip: string;
  icon: FoodIconKey;
  palette: NutrientPalette;
  foods: FoodOption[];
}

export const DIET_FILTERS: {
  id: DietFilter;
  label: string;
  description: string;
  activeBg: string;
  activeText: string;
}[] = [
  {
    id: "all",
    label: "All",
    description: "Every food in the compendium",
    activeBg: "#C9A15C",
    activeText: "#1A1510",
  },
  {
    id: "veg",
    label: "Vegetarian",
    description: "Plant foods & dairy",
    activeBg: "#8FA876",
    activeText: "#141A10",
  },
  {
    id: "vegan",
    label: "Vegan",
    description: "Strictly plant-based",
    activeBg: "#6FA883",
    activeText: "#101A13",
  },
  {
    id: "egg",
    label: "Eggetarian",
    description: "Plant foods, dairy & eggs",
    activeBg: "#DDA558",
    activeText: "#1C1409",
  },
  {
    id: "non-veg",
    label: "Non-Veg",
    description: "All foods including fish & meat",
    activeBg: "#D47A6E",
    activeText: "#1E100E",
  },
];

export const DIET_FILTER_LABELS: Record<DietFilter, string> = {
  all: "All Diets",
  veg: "Vegetarian",
  vegan: "Vegan",
  egg: "Eggetarian",
  "non-veg": "Non-Veg",
};

/** Helper to tag food tiers cleanly while keeping explicit DietTag[] arrays */
const ALL_DIETS: DietTag[] = ["vegan", "veg", "egg", "non-veg"];
const LACTO_VEG: DietTag[] = ["veg", "egg", "non-veg"];
const EGGETARIAN: DietTag[] = ["egg", "non-veg"];
const NON_VEG: DietTag[] = ["non-veg"];

export const NUTRIENTS: NutrientEntry[] = [
  // =========================================================================
  // ESSENTIAL VITAMINS (11)
  // =========================================================================
  {
    id: "vit-a",
    number: "01",
    symbol: "A",
    name: "Vitamin A",
    shortName: "Vitamin A",
    latinOrAlt: "Retinol & Beta-Carotene",
    group: "vitamin",
    benefitTag: "Vision & skin",
    whyItMatters:
      "Supports sharp low-light vision, maintains healthy skin and mucosal linings, and strengthens first-line immune defenses across the body.",
    absorptionTip:
      "Fat-soluble: cook orange vegetables or greens with a teaspoon of ghee, olive oil, or nuts to absorb far more beta-carotene.",
    icon: "carrot",
    palette: {
      accent: "#E0865E",
      tint: "#2D1F19",
      border: "#633C2B",
      deep: "#F4BCA3",
    },
    foods: [
      {
        name: "Carrots (gajar)",
        serving: "1 medium raw or 1/2 cup cooked",
        diets: ALL_DIETS,
        note: "Beta-carotene",
      },
      {
        name: "Sweet potato (shakarkandi)",
        serving: "1 small roasted tuber",
        diets: ALL_DIETS,
      },
      {
        name: "Spinach (palak)",
        serving: "1 cup cooked dal palak or saag",
        diets: ALL_DIETS,
      },
      {
        name: "Ripe mango or papaya",
        serving: "1 cup diced fresh fruit",
        diets: ALL_DIETS,
        note: "Seasonal",
      },
      {
        name: "Desi ghee or whole milk",
        serving: "1 tsp ghee or 1 cup warm milk",
        diets: LACTO_VEG,
        note: "Preformed retinol",
      },
      {
        name: "Whole eggs",
        serving: "2 cooked eggs (keep the yolk)",
        diets: EGGETARIAN,
      },
      {
        name: "Salmon or mackerel (bangda)",
        serving: "100 g cooked fillet",
        diets: NON_VEG,
      },
    ],
  },
  {
    id: "vit-b1",
    number: "02",
    symbol: "B1",
    name: "Vitamin B1",
    shortName: "Thiamine",
    latinOrAlt: "Thiamine",
    group: "vitamin",
    benefitTag: "Steady nerve energy",
    whyItMatters:
      "Converts everyday carbohydrates into usable cellular energy and keeps nerve signals and heart muscle rhythm steady throughout the day.",
    absorptionTip:
      "Water-soluble and heat-sensitive: rinse grains lightly without soaking away cooking water, and limit strong tea right alongside meals.",
    icon: "wheat",
    palette: {
      accent: "#D9AC5B",
      tint: "#2A2317",
      border: "#5E4B28",
      deep: "#F2D7A1",
    },
    foods: [
      {
        name: "Whole moong dal or masoor dal",
        serving: "1 katori (3/4 cup) cooked",
        diets: ALL_DIETS,
        note: "Indian staple",
      },
      {
        name: "Sunflower seeds",
        serving: "2 tbsp lightly toasted",
        diets: ALL_DIETS,
      },
      {
        name: "Peanuts (moongphali)",
        serving: "1 small handful (30 g) roasted",
        diets: ALL_DIETS,
      },
      {
        name: "Brown rice or rolled oats",
        serving: "1 cup cooked",
        diets: ALL_DIETS,
      },
      {
        name: "Green peas (matar)",
        serving: "3/4 cup cooked",
        diets: ALL_DIETS,
      },
      {
        name: "Paneer with whole-wheat roti",
        serving: "100 g paneer & 1 phulka",
        diets: LACTO_VEG,
      },
      {
        name: "Eggs",
        serving: "2 boiled or scrambled eggs",
        diets: EGGETARIAN,
      },
      {
        name: "Trout, salmon, or lean pork",
        serving: "100 g cooked serving",
        diets: NON_VEG,
      },
    ],
  },
  {
    id: "vit-b2",
    number: "03",
    symbol: "B2",
    name: "Vitamin B2",
    shortName: "Riboflavin",
    latinOrAlt: "Riboflavin",
    group: "vitamin",
    benefitTag: "Cellular fuel & glow",
    whyItMatters:
      "Helps cells turn food into energy, protects red blood cells from oxidative stress, and supports healthy eyes, lips, and skin.",
    absorptionTip:
      "Sensitive to daylight: store milk and grains in opaque containers, and eat them alongside regular meals for smooth uptake.",
    icon: "nut",
    palette: {
      accent: "#C69272",
      tint: "#29201B",
      border: "#594135",
      deep: "#E8C6B0",
    },
    foods: [
      {
        name: "Almonds (badam)",
        serving: "1 small handful (20–25 g)",
        diets: ALL_DIETS,
      },
      {
        name: "Button or oyster mushrooms",
        serving: "1 cup sautéed",
        diets: ALL_DIETS,
      },
      {
        name: "Spinach (palak) or amaranth",
        serving: "1 cup cooked greens",
        diets: ALL_DIETS,
      },
      {
        name: "Nutritional yeast",
        serving: "1 tbsp sprinkled on toast or soup",
        diets: ALL_DIETS,
        note: "Fortified",
      },
      {
        name: "Curd (dahi) or milk",
        serving: "1 bowl curd or 1 glass milk",
        diets: LACTO_VEG,
        note: "Everyday staple",
      },
      {
        name: "Paneer",
        serving: "100 g grilled or in sabzi",
        diets: LACTO_VEG,
      },
      {
        name: "Whole eggs",
        serving: "2 cooked eggs",
        diets: EGGETARIAN,
      },
      {
        name: "Chicken breast or sardines",
        serving: "100 g cooked",
        diets: NON_VEG,
      },
    ],
  },
  {
    id: "vit-b3",
    number: "04",
    symbol: "B3",
    name: "Vitamin B3",
    shortName: "Niacin",
    latinOrAlt: "Niacin",
    group: "vitamin",
    benefitTag: "Metabolism & focus",
    whyItMatters:
      "Fuels hundreds of metabolic reactions, supports DNA repair, and helps maintain healthy circulation, brain clarity, and skin barrier resilience.",
    absorptionTip:
      "Your body also synthesizes niacin from tryptophan-rich proteins like dal, paneer, eggs, and poultry — pairing carbs with protein helps.",
    icon: "bean",
    palette: {
      accent: "#D49863",
      tint: "#2B2118",
      border: "#5E442D",
      deep: "#EFC8A5",
    },
    foods: [
      {
        name: "Roasted peanuts or peanut butter",
        serving: "2 tbsp or 1 handful (30 g)",
        diets: ALL_DIETS,
      },
      {
        name: "Chickpeas (chana) & rajma",
        serving: "1 cup cooked",
        diets: ALL_DIETS,
        note: "Indian staple",
      },
      {
        name: "Mushrooms",
        serving: "1 cup cooked",
        diets: ALL_DIETS,
      },
      {
        name: "Whole-wheat atta or brown rice",
        serving: "2 rotis or 1 cup cooked rice",
        diets: ALL_DIETS,
      },
      {
        name: "Paneer or Greek yogurt",
        serving: "100 g paneer or 1 bowl curd",
        diets: LACTO_VEG,
      },
      {
        name: "Eggs (with whole-grain toast)",
        serving: "2 eggs",
        diets: EGGETARIAN,
      },
      {
        name: "Chicken breast or tuna",
        serving: "100 g cooked fillet",
        diets: NON_VEG,
      },
    ],
  },
  {
    id: "vit-b6",
    number: "05",
    symbol: "B6",
    name: "Vitamin B6",
    shortName: "Pyridoxine",
    latinOrAlt: "Pyridoxine",
    group: "vitamin",
    benefitTag: "Mood & brain balance",
    whyItMatters:
      "Builds neurotransmitters such as serotonin and dopamine, assists red blood cell formation, and supports steady immune and hormonal balance.",
    absorptionTip:
      "Gentle steaming or quick sautéing preserves more B6 than prolonged boiling; include one fresh raw option like banana or pistachios daily.",
    icon: "banana",
    palette: {
      accent: "#99B879",
      tint: "#20271B",
      border: "#47583A",
      deep: "#C9DFB2",
    },
    foods: [
      {
        name: "Chickpeas (kabuli chana)",
        serving: "1 cup cooked chole or salad",
        diets: ALL_DIETS,
        note: "Top plant source",
      },
      {
        name: "Banana (kela)",
        serving: "1 medium ripe banana",
        diets: ALL_DIETS,
      },
      {
        name: "Pistachios (pista)",
        serving: "1 small handful (25 g)",
        diets: ALL_DIETS,
      },
      {
        name: "Potatoes (skin-on) & sweet potato",
        serving: "1 medium baked or boiled",
        diets: ALL_DIETS,
      },
      {
        name: "Paneer & sesame chutney",
        serving: "100 g paneer + 1 tbsp til",
        diets: LACTO_VEG,
      },
      {
        name: "Whole eggs",
        serving: "2 cooked eggs",
        diets: EGGETARIAN,
      },
      {
        name: "Salmon, tuna, or chicken",
        serving: "100 g cooked serving",
        diets: NON_VEG,
      },
    ],
  },
  {
    id: "vit-b9",
    number: "06",
    symbol: "B9",
    name: "Folate (B9)",
    shortName: "Folate",
    latinOrAlt: "Folic Acid / Folate",
    group: "vitamin",
    benefitTag: "Cell renewal & blood",
    whyItMatters:
      "Essential for building DNA, producing healthy red blood cells, and supporting steady cell turnover and early fetal neural development.",
    absorptionTip:
      "Natural folate is delicate: avoid overcooking leafy greens and keep a squeeze of lemon (Vitamin C) handy to protect folate from oxidation.",
    icon: "leaf",
    palette: {
      accent: "#7EB385",
      tint: "#1B261D",
      border: "#3C5A41",
      deep: "#B6DBBA",
    },
    foods: [
      {
        name: "Lentils (toor, masoor, moong dal)",
        serving: "1 katori (3/4 cup) cooked",
        diets: ALL_DIETS,
        note: "Rich staple",
      },
      {
        name: "Spinach (palak) & fenugreek (methi)",
        serving: "1 cup lightly cooked",
        diets: ALL_DIETS,
      },
      {
        name: "Chickpeas (chana) & rajma",
        serving: "1 cup cooked",
        diets: ALL_DIETS,
      },
      {
        name: "Avocado or beetroot",
        serving: "1/2 avocado or 1/2 cup cooked beet",
        diets: ALL_DIETS,
      },
      {
        name: "Citrus fruits (orange, mosambi)",
        serving: "1 whole fruit",
        diets: ALL_DIETS,
      },
      {
        name: "Paneer palak",
        serving: "1 bowl homemade palak paneer",
        diets: LACTO_VEG,
      },
      {
        name: "Eggs",
        serving: "2 boiled or poached eggs",
        diets: EGGETARIAN,
      },
      {
        name: "Chicken liver or fish roe (occasional)",
        serving: "50–75 g cooked",
        diets: NON_VEG,
      },
    ],
  },
  {
    id: "vit-b12",
    number: "07",
    symbol: "B12",
    name: "Vitamin B12",
    shortName: "Cobalamin",
    latinOrAlt: "Cobalamin",
    group: "vitamin",
    benefitTag: "Nerves & lasting energy",
    whyItMatters:
      "Protects nerve sheaths, powers healthy red blood cell production, and prevents the deep fatigue and brain fog linked to deficiency.",
    absorptionTip:
      "Naturally found in animal foods and fortified items only: split smaller servings across meals so stomach intrinsic factor absorbs it efficiently.",
    icon: "milk",
    palette: {
      accent: "#CC8496",
      tint: "#2B1D22",
      border: "#613B47",
      deep: "#EBC0CB",
    },
    foods: [
      {
        name: "Fortified nutritional yeast",
        serving: "1–2 tbsp on soup, pasta, or khichdi",
        diets: ALL_DIETS,
        note: "Fortified",
      },
      {
        name: "Fortified soy, oat, or almond milk",
        serving: "1 cup (250 ml) check label",
        diets: ALL_DIETS,
        note: "Fortified",
      },
      {
        name: "Fortified breakfast cereals",
        serving: "1 bowl with plant milk",
        diets: ALL_DIETS,
        note: "Fortified",
      },
      {
        name: "Curd (dahi) & warm milk",
        serving: "1 glass milk + 1 bowl curd",
        diets: LACTO_VEG,
      },
      {
        name: "Paneer & aged cheese",
        serving: "100 g paneer or 30 g cheese",
        diets: LACTO_VEG,
      },
      {
        name: "Whole eggs",
        serving: "2 cooked eggs (in the yolk)",
        diets: EGGETARIAN,
      },
      {
        name: "Sardines, salmon, or mackerel",
        serving: "100 g cooked fish",
        diets: NON_VEG,
        note: "Highest source",
      },
    ],
  },
  {
    id: "vit-c",
    number: "08",
    symbol: "C",
    name: "Vitamin C",
    shortName: "Vitamin C",
    latinOrAlt: "Ascorbic Acid",
    group: "vitamin",
    benefitTag: "Immunity & collagen",
    whyItMatters:
      "Drives collagen synthesis for skin, joints, and gums, neutralizes oxidative stress, and plays a key daily role in resilient immune function.",
    absorptionTip:
      "Destroyed quickly by high heat: squeeze fresh lemon or enjoy amla, guava, and bell peppers raw at the end of a meal — it also boosts iron uptake.",
    icon: "citrus",
    palette: {
      accent: "#E69F52",
      tint: "#2D2116",
      border: "#654626",
      deep: "#F6CEA0",
    },
    foods: [
      {
        name: "Indian gooseberry (amla)",
        serving: "1–2 fresh berries or chutney",
        diets: ALL_DIETS,
        note: "Powerhouse",
      },
      {
        name: "Guava (amrood)",
        serving: "1 medium ripe fruit",
        diets: ALL_DIETS,
      },
      {
        name: "Red & yellow bell peppers",
        serving: "1/2 cup raw sliced",
        diets: ALL_DIETS,
      },
      {
        name: "Citrus (orange, mosambi, lemon)",
        serving: "1 fruit or juice of 1 lemon",
        diets: ALL_DIETS,
      },
      {
        name: "Kiwi or strawberries",
        serving: "1–2 kiwis or 1 cup berries",
        diets: ALL_DIETS,
      },
      {
        name: "Drumstick leaves (moringa) or broccoli",
        serving: "1 cup lightly steamed",
        diets: ALL_DIETS,
      },
      {
        name: "Raita with fresh coriander & lemon",
        serving: "1 bowl curd with raw herbs",
        diets: LACTO_VEG,
      },
    ],
  },
  {
    id: "vit-d",
    number: "09",
    symbol: "D",
    name: "Vitamin D",
    shortName: "Vitamin D",
    latinOrAlt: "Cholecalciferol / Ergocalciferol",
    group: "vitamin",
    benefitTag: "Bone & mood",
    whyItMatters:
      "Acts like a gentle hormone that regulates calcium absorption for strong bones, supports muscle recovery, and anchors steady mood and immunity.",
    absorptionTip:
      "Fat-soluble: take vitamin D–rich foods (or supplements) with your largest meal containing healthy fats, and aim for brief midday sunlight when safe.",
    icon: "sun",
    palette: {
      accent: "#DFBA52",
      tint: "#2B2415",
      border: "#615024",
      deep: "#F4DF9F",
    },
    foods: [
      {
        name: "UV-exposed mushrooms",
        serving: "1 cup sautéed (sun-dried helps)",
        diets: ALL_DIETS,
        note: "Plant D2",
      },
      {
        name: "Fortified soy, oat, or almond milk",
        serving: "1 cup (250 ml) check label",
        diets: ALL_DIETS,
        note: "Fortified",
      },
      {
        name: "Fortified whole-grain cereals or OJ",
        serving: "1 bowl cereal or 1 small glass",
        diets: ALL_DIETS,
        note: "Fortified",
      },
      {
        name: "Fortified cow's milk or curd",
        serving: "1–2 glasses daily",
        diets: LACTO_VEG,
        note: "Fortified",
      },
      {
        name: "Butter, ghee & cheese (modest)",
        serving: "1 tbsp ghee or 30 g cheese",
        diets: LACTO_VEG,
      },
      {
        name: "Egg yolks (pasture-raised if available)",
        serving: "2 whole eggs",
        diets: EGGETARIAN,
      },
      {
        name: "Salmon, sardines, or mackerel",
        serving: "100 g cooked fatty fish",
        diets: NON_VEG,
        note: "Top food source",
      },
      {
        name: "Rohu or canned tuna",
        serving: "100 g cooked serving",
        diets: NON_VEG,
      },
    ],
  },
  {
    id: "vit-e",
    number: "10",
    symbol: "E",
    name: "Vitamin E",
    shortName: "Vitamin E",
    latinOrAlt: "Alpha-Tocopherol",
    group: "vitamin",
    benefitTag: "Cell shield & skin",
    whyItMatters:
      "A fat-soluble antioxidant that shields delicate cell membranes from free-radical damage, supporting supple skin, eye health, and circulation.",
    absorptionTip:
      "Naturally packaged with fats in nuts and seeds; avoid overheating delicate cold-pressed oils so the tocopherols remain intact.",
    icon: "sprout",
    palette: {
      accent: "#A1B56C",
      tint: "#212618",
      border: "#4B5633",
      deep: "#CFDCAC",
    },
    foods: [
      {
        name: "Almonds (badam)",
        serving: "1 small handful (25–30 g)",
        diets: ALL_DIETS,
        note: "Top source",
      },
      {
        name: "Sunflower seeds",
        serving: "2 tbsp toasted over salads",
        diets: ALL_DIETS,
      },
      {
        name: "Peanuts or hazelnuts",
        serving: "1 small handful (30 g)",
        diets: ALL_DIETS,
      },
      {
        name: "Spinach (palak) & mustard greens",
        serving: "1 cup cooked with olive oil",
        diets: ALL_DIETS,
      },
      {
        name: "Avocado",
        serving: "1/2 ripe fruit",
        diets: ALL_DIETS,
      },
      {
        name: "Whole-milk badam smoothie",
        serving: "1 glass milk + 8 soaked almonds",
        diets: LACTO_VEG,
      },
      {
        name: "Eggs with avocado toast",
        serving: "2 eggs + 1/4 avocado",
        diets: EGGETARIAN,
      },
      {
        name: "Salmon or rainbow trout",
        serving: "100 g cooked fillet",
        diets: NON_VEG,
      },
    ],
  },
  {
    id: "vit-k",
    number: "11",
    symbol: "K",
    name: "Vitamin K",
    shortName: "Vitamin K",
    latinOrAlt: "Phylloquinone (K1) & Menaquinone (K2)",
    group: "vitamin",
    benefitTag: "Clotting & bone strength",
    whyItMatters:
      "Guides healthy blood clotting when you get a cut and activates proteins that lock calcium directly into bone matrix rather than soft tissues.",
    absorptionTip:
      "Fat-soluble: temper leafy greens with a spoon of ghee, mustard oil, or sesame oil — absorption rises dramatically compared to dry raw greens.",
    icon: "salad",
    palette: {
      accent: "#75B394",
      tint: "#1A2520",
      border: "#375447",
      deep: "#B0DEC6",
    },
    foods: [
      {
        name: "Spinach (palak) & sarson saag",
        serving: "1 cup cooked greens",
        diets: ALL_DIETS,
        note: "K1 rich",
      },
      {
        name: "Fenugreek (methi) & coriander leaves",
        serving: "1 cup cooked methi or large garnish",
        diets: ALL_DIETS,
      },
      {
        name: "Broccoli, cabbage & kale",
        serving: "1 cup lightly sautéed",
        diets: ALL_DIETS,
      },
      {
        name: "Green beans & green peas",
        serving: "3/4 cup cooked",
        diets: ALL_DIETS,
      },
      {
        name: "Fermented curd, paneer & hard cheese",
        serving: "1 bowl curd or 30 g cheese",
        diets: LACTO_VEG,
        note: "Contains K2",
      },
      {
        name: "Egg yolks",
        serving: "2 whole eggs",
        diets: EGGETARIAN,
        note: "Contains K2",
      },
      {
        name: "Chicken thighs or liver",
        serving: "100 g cooked",
        diets: NON_VEG,
        note: "Contains K2",
      },
    ],
  },

  // =========================================================================
  // ESSENTIAL MINERALS (7)
  // =========================================================================
  {
    id: "min-ca",
    number: "12",
    symbol: "Ca",
    name: "Calcium",
    shortName: "Calcium",
    latinOrAlt: "Essential Macromineral",
    group: "mineral",
    benefitTag: "Bones, teeth & muscles",
    whyItMatters:
      "Forms the structural foundation of bones and teeth while powering steady muscle contraction, nerve signaling, and rhythmic heartbeats.",
    absorptionTip:
      "Pair with Vitamin D for proper bone uptake, and avoid taking high-calcium foods at the exact same moment as your main iron-rich meal.",
    icon: "bone",
    palette: {
      accent: "#C4B39B",
      tint: "#26221D",
      border: "#554C40",
      deep: "#E6DAC8",
    },
    foods: [
      {
        name: "Ragi (finger millet)",
        serving: "2 ragi rotis or 1 bowl ragi malt",
        diets: ALL_DIETS,
        note: "Indian powerhouse",
      },
      {
        name: "Sesame seeds (til)",
        serving: "2 tbsp roasted or til laddoo",
        diets: ALL_DIETS,
      },
      {
        name: "Tofu (calcium-set) & soybeans",
        serving: "100 g firm tofu",
        diets: ALL_DIETS,
      },
      {
        name: "Almonds (badam) & dried figs (anjeer)",
        serving: "1 handful almonds + 2 figs",
        diets: ALL_DIETS,
      },
      {
        name: "Curd (dahi) & milk",
        serving: "1 bowl curd or 1 glass milk",
        diets: LACTO_VEG,
      },
      {
        name: "Paneer & cottage cheese",
        serving: "100 g cooked paneer",
        diets: LACTO_VEG,
      },
      {
        name: "Sardines with soft edible bones",
        serving: "100 g cooked or canned",
        diets: NON_VEG,
        note: "High uptake",
      },
    ],
  },
  {
    id: "min-fe",
    number: "13",
    symbol: "Fe",
    name: "Iron",
    shortName: "Iron",
    latinOrAlt: "Essential Trace Mineral",
    group: "mineral",
    benefitTag: "Oxygen & energy",
    whyItMatters:
      "Builds hemoglobin and myoglobin to shuttle oxygen from your lungs to every muscle and organ, keeping stamina, warmth, and focus strong.",
    absorptionTip:
      "Always pair plant iron (dal, palak, chana) with Vitamin C like fresh lemon juice or amla — and hold tea or coffee for 45–60 minutes after meals.",
    icon: "flame",
    palette: {
      accent: "#D97C70",
      tint: "#2C1C1A",
      border: "#643934",
      deep: "#F1BCB5",
    },
    foods: [
      {
        name: "Lentils (masoor, moong, urad dal)",
        serving: "1 katori (3/4 cup) cooked",
        diets: ALL_DIETS,
        note: "Indian staple",
      },
      {
        name: "Chickpeas (chana) & rajma",
        serving: "1 cup cooked with lemon",
        diets: ALL_DIETS,
      },
      {
        name: "Spinach (palak) & amaranth leaves",
        serving: "1 cup cooked greens",
        diets: ALL_DIETS,
      },
      {
        name: "Roasted chana, dates & jaggery",
        serving: "1 handful chana + 2 dates",
        diets: ALL_DIETS,
      },
      {
        name: "Pumpkin seeds & sesame seeds (til)",
        serving: "2 tbsp roasted seeds",
        diets: ALL_DIETS,
      },
      {
        name: "Egg yolks",
        serving: "2 boiled or scrambled eggs",
        diets: EGGETARIAN,
      },
      {
        name: "Chicken liver, fish, or lean meat",
        serving: "75–100 g cooked",
        diets: NON_VEG,
        note: "Heme iron",
      },
    ],
  },
  {
    id: "min-mg",
    number: "14",
    symbol: "Mg",
    name: "Magnesium",
    shortName: "Magnesium",
    latinOrAlt: "Essential Macromineral",
    group: "mineral",
    benefitTag: "Calm, sleep & recovery",
    whyItMatters:
      "Relaxes tense muscles and busy nerve pathways, assists deep restorative sleep, stabilizes blood sugar, and activates Vitamin D in the body.",
    absorptionTip:
      "Soaking beans, lentils, and nuts before cooking breaks down phytic acid so more magnesium becomes easily available to your gut.",
    icon: "moon",
    palette: {
      accent: "#94B087",
      tint: "#1F251C",
      border: "#44523E",
      deep: "#C6DAC0",
    },
    foods: [
      {
        name: "Pumpkin seeds (kaddu ke beej)",
        serving: "2 tbsp (30 g) lightly roasted",
        diets: ALL_DIETS,
        note: "Top source",
      },
      {
        name: "Almonds, cashews (kaju) & walnuts",
        serving: "1 small handful (30 g)",
        diets: ALL_DIETS,
      },
      {
        name: "Spinach (palak) & Swiss chard",
        serving: "1 cup cooked",
        diets: ALL_DIETS,
      },
      {
        name: "Black beans, rajma & moong dal",
        serving: "1 cup cooked",
        diets: ALL_DIETS,
      },
      {
        name: "Dark chocolate (70%+ cacao)",
        serving: "2 small squares (25 g)",
        diets: ALL_DIETS,
      },
      {
        name: "Banana & oats with curd",
        serving: "1 banana + 1/2 cup oats",
        diets: LACTO_VEG,
      },
      {
        name: "Salmon or mackerel",
        serving: "100 g cooked fillet",
        diets: NON_VEG,
      },
    ],
  },
  {
    id: "min-zn",
    number: "15",
    symbol: "Zn",
    name: "Zinc",
    shortName: "Zinc",
    latinOrAlt: "Essential Trace Mineral",
    group: "mineral",
    benefitTag: "Immunity & healing",
    whyItMatters:
      "Supports rapid immune response, wound healing, skin repair, sharp sense of taste and smell, and healthy hormone production.",
    absorptionTip:
      "Protein helps escort zinc across the gut wall; soak or sprout chana, moong, and nuts to reduce phytates that bind plant zinc.",
    icon: "shell",
    palette: {
      accent: "#7AB1B6",
      tint: "#1B2526",
      border: "#3B5558",
      deep: "#B4DCE0",
    },
    foods: [
      {
        name: "Pumpkin seeds & sesame seeds (til)",
        serving: "2 tbsp daily garnish",
        diets: ALL_DIETS,
        note: "Top plant source",
      },
      {
        name: "Chickpeas (chana) & lentils (dal)",
        serving: "1 cup cooked",
        diets: ALL_DIETS,
      },
      {
        name: "Cashews (kaju) & almonds",
        serving: "1 small handful (30 g)",
        diets: ALL_DIETS,
      },
      {
        name: "Whole grains (oats, jowar, bajra)",
        serving: "1 cup cooked or 2 rotis",
        diets: ALL_DIETS,
      },
      {
        name: "Paneer, curd & cheddar cheese",
        serving: "100 g paneer or 1 bowl curd",
        diets: LACTO_VEG,
      },
      {
        name: "Whole eggs",
        serving: "2 cooked eggs",
        diets: EGGETARIAN,
      },
      {
        name: "Prawns, chicken, or oysters",
        serving: "100 g cooked serving",
        diets: NON_VEG,
      },
    ],
  },
  {
    id: "min-k",
    number: "16",
    symbol: "K",
    name: "Potassium",
    shortName: "Potassium",
    latinOrAlt: "Essential Electrolyte",
    group: "mineral",
    benefitTag: "Fluid & heart balance",
    whyItMatters:
      "Counterbalances sodium to keep blood pressure steady, conducts crisp nerve impulses, and keeps muscles cramp-free during heat or exercise.",
    absorptionTip:
      "Boiling vegetables in lots of water washes potassium out — steam, roast, or fold the cooking broth straight into your dal or rasam.",
    icon: "droplets",
    palette: {
      accent: "#6EBAB0",
      tint: "#192624",
      border: "#355953",
      deep: "#AEE2DA",
    },
    foods: [
      {
        name: "Tender coconut water (nariyal pani)",
        serving: "1 fresh glass (250 ml)",
        diets: ALL_DIETS,
        note: "Natural electrolyte",
      },
      {
        name: "Banana (kela)",
        serving: "1 medium ripe banana",
        diets: ALL_DIETS,
      },
      {
        name: "Potatoes & sweet potatoes (skin-on)",
        serving: "1 medium baked or boiled",
        diets: ALL_DIETS,
      },
      {
        name: "Spinach (palak) & rajma / dal",
        serving: "1 cup cooked",
        diets: ALL_DIETS,
      },
      {
        name: "Avocado & ripe papaya",
        serving: "1/2 avocado or 1 cup papaya",
        diets: ALL_DIETS,
      },
      {
        name: "Plain curd (dahi) & buttermilk (chaas)",
        serving: "1 bowl curd or 1 glass chaas",
        diets: LACTO_VEG,
      },
      {
        name: "Salmon or baked white fish",
        serving: "100 g cooked fillet",
        diets: NON_VEG,
      },
    ],
  },
  {
    id: "min-i",
    number: "17",
    symbol: "I",
    name: "Iodine",
    shortName: "Iodine",
    latinOrAlt: "Essential Trace Mineral",
    group: "mineral",
    benefitTag: "Thyroid & warmth",
    whyItMatters:
      "The essential building block for thyroid hormones that set your metabolic pace, body temperature, mental sharpness, and cellular energy.",
    absorptionTip:
      "Use everyday iodized salt lightly in home cooking (sea salt or pink salt lacks reliable iodine), and store it sealed away from heat and moisture.",
    icon: "waves",
    palette: {
      accent: "#7FA8C9",
      tint: "#1B2229",
      border: "#3B4F61",
      deep: "#B9D5EC",
    },
    foods: [
      {
        name: "Iodized table salt",
        serving: "Standard pinch used in home cooking",
        diets: ALL_DIETS,
        note: "Most reliable",
      },
      {
        name: "Roasted seaweed / nori sheets",
        serving: "1–2 small snack sheets",
        diets: ALL_DIETS,
      },
      {
        name: "Potatoes (with skin) & prunes",
        serving: "1 medium potato or 4–5 prunes",
        diets: ALL_DIETS,
      },
      {
        name: "Milk & plain curd (dahi)",
        serving: "1 glass milk or 1 bowl curd",
        diets: LACTO_VEG,
      },
      {
        name: "Paneer & cottage cheese",
        serving: "100 g cooked paneer",
        diets: LACTO_VEG,
      },
      {
        name: "Whole eggs",
        serving: "2 cooked eggs (rich in yolk)",
        diets: EGGETARIAN,
      },
      {
        name: "Prawns, cod, or coastal fish",
        serving: "100 g cooked seafood",
        diets: NON_VEG,
        note: "Naturally rich",
      },
    ],
  },
  {
    id: "min-se",
    number: "18",
    symbol: "Se",
    name: "Selenium",
    shortName: "Selenium",
    latinOrAlt: "Essential Trace Mineral",
    group: "mineral",
    benefitTag: "Antioxidant & thyroid",
    whyItMatters:
      "Activates thyroid hormones alongside iodine and powers glutathione enzymes that protect cells from inflammation and oxidative wear.",
    absorptionTip:
      "A little goes a long way: just 1–2 Brazil nuts cover an entire day's requirement — pair with protein-rich staples rather than overdoing supplements.",
    icon: "egg",
    palette: {
      accent: "#B896BF",
      tint: "#261F28",
      border: "#55415B",
      deep: "#DFCBE3",
    },
    foods: [
      {
        name: "Brazil nuts",
        serving: "1–2 whole nuts per day (do not overdo)",
        diets: ALL_DIETS,
        note: "Ultra-potent",
      },
      {
        name: "Sunflower seeds",
        serving: "2 tbsp lightly toasted",
        diets: ALL_DIETS,
      },
      {
        name: "Whole-wheat atta, oats & brown rice",
        serving: "2 rotis or 1 cup cooked grain",
        diets: ALL_DIETS,
      },
      {
        name: "Mushrooms & lentils (dal)",
        serving: "1 cup cooked",
        diets: ALL_DIETS,
      },
      {
        name: "Paneer & curd (dahi)",
        serving: "100 g paneer or 1 bowl curd",
        diets: LACTO_VEG,
      },
      {
        name: "Whole eggs",
        serving: "2 cooked eggs",
        diets: EGGETARIAN,
      },
      {
        name: "Tuna, sardines, salmon, or prawns",
        serving: "100 g cooked seafood",
        diets: NON_VEG,
        note: "Top marine source",
      },
    ],
  },
];

export const VITAMINS = NUTRIENTS.filter((n) => n.group === "vitamin");
export const MINERALS = NUTRIENTS.filter((n) => n.group === "mineral");

export function getMatchingFoods(
  nutrient: NutrientEntry,
  diet: DietFilter
): FoodOption[] {
  if (diet === "all") return nutrient.foods;
  return nutrient.foods.filter((food) => food.diets.includes(diet));
}

/** Concise primary-source badge so cards stay calm instead of listing 4 tags */
export function getFoodOriginBadge(diets: DietTag[]): {
  label: string;
  tier: DietTag;
} {
  if (diets.includes("vegan")) {
    return { label: "Vegan", tier: "vegan" };
  }
  if (diets.includes("veg")) {
    return { label: "Vegetarian", tier: "veg" };
  }
  if (diets.includes("egg")) {
    return { label: "Eggetarian", tier: "egg" };
  }
  return { label: "Non-Veg", tier: "non-veg" };
}

// ============================================================================
// MINIMAL NON-NEGOTIABLE DAILY PLATE (Set-Cover Optimizer for "Reduce This")
// Each staple lists the atlas nutrients it meaningfully contributes to daily.
// ============================================================================

export type StapleCategory =
  | "fruit"
  | "vegetable"
  | "legume-grain"
  | "nut-seed"
  | "dairy-fortified"
  | "egg-seafood-meat"
  | "essential";

export const STAPLE_CATEGORY_LABELS: Record<StapleCategory, string> = {
  fruit: "Fruit",
  vegetable: "Vegetable",
  "legume-grain": "Dal & Grain",
  "nut-seed": "Nut & Seed",
  "dairy-fortified": "Dairy & Fortified",
  "egg-seafood-meat": "Egg / Fish / Meat",
  essential: "Pantry Essential",
};

export interface EssentialStaple {
  id: string;
  name: string;
  serving: string;
  category: StapleCategory;
  note?: string;
  role: string;
  diets: DietTag[];
  /** Nutrient IDs from NUTRIENTS covered meaningfully by this staple */
  covers: string[];
  /** Higher priority slightly favors whole everyday staples on strict reduce ties */
  priority: number;
}

export const ESSENTIAL_STAPLES: EssentialStaple[] = [
  // --- EGGS, SEAFOOD & POULTRY ---
  {
    id: "staple-sardines",
    name: "Sardines (soft edible bones)",
    serving: "100 g cooked or canned",
    category: "egg-seafood-meat",
    note: "Seafood",
    role: "Single-meal powerhouse covering B12, vitamin D, calcium, iodine, selenium, iron & omega-3s.",
    diets: NON_VEG,
    covers: ["vit-a", "vit-b2", "vit-b3", "vit-b6", "vit-b12", "vit-d", "min-ca", "min-fe", "min-i", "min-se"],
    priority: 10,
  },
  {
    id: "staple-salmon",
    name: "Salmon fillet",
    serving: "100 g grilled or baked",
    category: "egg-seafood-meat",
    note: "Seafood",
    role: "Rich omega-3 anchor delivering vitamin D, B12, B6, B3, potassium, magnesium & selenium.",
    diets: NON_VEG,
    covers: ["vit-a", "vit-b2", "vit-b3", "vit-b6", "vit-b12", "vit-d", "vit-e", "min-mg", "min-k", "min-se"],
    priority: 9,
  },
  {
    id: "staple-mackerel",
    name: "Mackerel (bangda)",
    serving: "100 g pan-seared or curried",
    category: "egg-seafood-meat",
    note: "Indian coastal fish",
    role: "Affordable coastal staple packed with vitamin D, B12, iron, iodine, selenium & omega-3s.",
    diets: NON_VEG,
    covers: ["vit-a", "vit-b2", "vit-b3", "vit-b6", "vit-b12", "vit-d", "min-fe", "min-mg", "min-k", "min-i", "min-se"],
    priority: 10,
  },
  {
    id: "staple-prawns",
    name: "Prawns (jhinga)",
    serving: "100 g cooked",
    category: "egg-seafood-meat",
    note: "Seafood",
    role: "Naturally rich in iodine, selenium, zinc, B12, iron & light lean protein.",
    diets: NON_VEG,
    covers: ["vit-b3", "vit-b6", "vit-b12", "min-fe", "min-zn", "min-i", "min-se"],
    priority: 7,
  },
  {
    id: "staple-chicken",
    name: "Chicken breast or thigh",
    serving: "100 g cooked",
    category: "egg-seafood-meat",
    note: "Poultry",
    role: "Steady protein source contributing B3, B6, B12, zinc, iron, selenium & potassium.",
    diets: NON_VEG,
    covers: ["vit-b2", "vit-b3", "vit-b6", "vit-b12", "vit-k", "min-fe", "min-zn", "min-k", "min-se"],
    priority: 7,
  },
  {
    id: "staple-eggs",
    name: "Whole eggs (keep the yolks)",
    serving: "2–3 boiled or scrambled",
    category: "egg-seafood-meat",
    note: "Eggs",
    role: "Compact anchor for B12, vitamin D, iodine, selenium, iron, vitamin A, B2, zinc & K2.",
    diets: EGGETARIAN,
    covers: ["vit-a", "vit-b2", "vit-b12", "vit-d", "vit-e", "vit-k", "min-fe", "min-zn", "min-i", "min-se"],
    priority: 9,
  },

  // --- DAIRY, PLANT MILK & FORTIFIED ---
  {
    id: "staple-fortified-milk",
    name: "Fortified milk & curd (dahi)",
    serving: "1 glass milk + 1 bowl curd",
    category: "dairy-fortified",
    note: "Dairy",
    role: "Reliable vegetarian base for calcium, B12, iodine, vitamin D, riboflavin (B2), selenium & zinc.",
    diets: LACTO_VEG,
    covers: ["vit-a", "vit-b2", "vit-b12", "vit-d", "min-ca", "min-zn", "min-k", "min-i", "min-se"],
    priority: 8,
  },
  {
    id: "staple-paneer",
    name: "Paneer (fresh cottage cheese)",
    serving: "100 g grilled or in sabzi",
    category: "dairy-fortified",
    note: "Dairy",
    role: "Protein-rich staple delivering calcium, B12, B2, zinc, iodine & selenium.",
    diets: LACTO_VEG,
    covers: ["vit-b2", "vit-b3", "vit-b6", "vit-b12", "vit-k", "min-ca", "min-zn", "min-i", "min-se"],
    priority: 7,
  },
  {
    id: "staple-fortified-plant-milk",
    name: "Fortified soy or oat milk",
    serving: "1–2 cups (250–400 ml, check label)",
    category: "dairy-fortified",
    note: "Fortified",
    role: "Closes the hardest plant-based gaps: vitamin B12, vitamin D, calcium & riboflavin (B2).",
    diets: ALL_DIETS,
    covers: ["vit-b2", "vit-b12", "vit-d", "min-ca"],
    priority: 8,
  },
  {
    id: "staple-nutritional-yeast",
    name: "Fortified nutritional yeast",
    serving: "1–2 tbsp over dal, soup, or toast",
    category: "dairy-fortified",
    note: "Fortified B-complex",
    role: "A single savory spoonful delivers B1, B2, B3, B6, folate & B12.",
    diets: ALL_DIETS,
    covers: ["vit-b1", "vit-b2", "vit-b3", "vit-b6", "vit-b9", "vit-b12"],
    priority: 7,
  },
  {
    id: "staple-uv-mushrooms",
    name: "UV-exposed sautéed mushrooms",
    serving: "1 cup sautéed with herbs",
    category: "vegetable",
    note: "Plant Vit D",
    role: "Brings plant vitamin D alongside riboflavin (B2), niacin (B3), selenium & potassium.",
    diets: ALL_DIETS,
    covers: ["vit-b2", "vit-b3", "vit-d", "min-k", "min-se"],
    priority: 6,
  },

  // --- FRUITS (10 DISTINCT!) ---
  {
    id: "staple-papaya",
    name: "Ripe papaya (papita)",
    serving: "1 cup cubed fresh fruit",
    category: "fruit",
    note: "Tropical fruit",
    role: "Rich in vitamin C, beta-carotene (A), folate & potassium — gentle on digestion.",
    diets: ALL_DIETS,
    covers: ["vit-a", "vit-b9", "vit-c", "min-k"],
    priority: 7,
  },
  {
    id: "staple-orange",
    name: "Orange or mosambi (sweet lime)",
    serving: "1 whole fruit (keep the pith)",
    category: "fruit",
    note: "Citrus fruit",
    role: "Refreshing vitamin C, folate & potassium pairing to unlock plant iron absorption.",
    diets: ALL_DIETS,
    covers: ["vit-b9", "vit-c", "min-k"],
    priority: 7,
  },
  {
    id: "staple-kiwi",
    name: "Fresh kiwi",
    serving: "1–2 ripe kiwis",
    category: "fruit",
    note: "Fruit",
    role: "Surprisingly dense in vitamin C, vitamin K, vitamin E & potassium.",
    diets: ALL_DIETS,
    covers: ["vit-c", "vit-e", "vit-k", "min-k"],
    priority: 7,
  },
  {
    id: "staple-berries",
    name: "Strawberries or mixed berries",
    serving: "1 cup fresh or frozen",
    category: "fruit",
    note: "Fruit",
    role: "Polyphenol-rich vitamin C, folate & potassium with low natural sugar.",
    diets: ALL_DIETS,
    covers: ["vit-b9", "vit-c", "min-k"],
    priority: 6,
  },
  {
    id: "staple-mango",
    name: "Ripe mango (aam)",
    serving: "1 cup fresh diced mango",
    category: "fruit",
    note: "Seasonal fruit",
    role: "Delivers beta-carotene (A), vitamin C, B6, folate & potassium in one sweet bowl.",
    diets: ALL_DIETS,
    covers: ["vit-a", "vit-b6", "vit-b9", "vit-c", "min-k"],
    priority: 7,
  },
  {
    id: "staple-guava",
    name: "Guava (amrood)",
    serving: "1 medium ripe guava",
    category: "fruit",
    note: "High Vit C fruit",
    role: "Over 2x the vitamin C of an orange, plus folate, potassium & fiber.",
    diets: ALL_DIETS,
    covers: ["vit-b9", "vit-c", "min-k"],
    priority: 8,
  },
  {
    id: "staple-amla",
    name: "Indian gooseberry (amla)",
    serving: "1–2 fresh berries or chutney",
    category: "fruit",
    note: "Superfruit",
    role: "Concentrated vitamin C powerhouse that boosts iron uptake from meals.",
    diets: ALL_DIETS,
    covers: ["vit-c"],
    priority: 10,
  },
  {
    id: "staple-banana",
    name: "Ripe banana (kela)",
    serving: "1 medium banana",
    category: "fruit",
    note: "Everyday fruit",
    role: "Steady snack delivering B6, potassium, magnesium & gentle vitamin C.",
    diets: ALL_DIETS,
    covers: ["vit-b6", "vit-c", "min-mg", "min-k"],
    priority: 6,
  },
  {
    id: "staple-pomegranate-figs",
    name: "Pomegranate (anar) & 2 dried figs",
    serving: "1/2 cup arils + 2 anjeer",
    category: "fruit",
    note: "Fruit",
    role: "Combines antioxidants, vitamin C, vitamin K, potassium, calcium & iron.",
    diets: ALL_DIETS,
    covers: ["vit-c", "vit-k", "min-ca", "min-fe", "min-k"],
    priority: 6,
  },
  {
    id: "staple-avocado",
    name: "Ripe avocado",
    serving: "1/2 avocado sliced on toast",
    category: "fruit",
    note: "Healthy-fat fruit",
    role: "Creamy source of vitamin E, B6, folate, potassium, magnesium & vitamin K.",
    diets: ALL_DIETS,
    covers: ["vit-b6", "vit-b9", "vit-e", "vit-k", "min-mg", "min-k"],
    priority: 7,
  },

  // --- VEGETABLES & GREENS (11 DISTINCT!) ---
  {
    id: "staple-spinach",
    name: "Spinach (palak)",
    serving: "1 cup sautéed in oil or ghee",
    category: "vegetable",
    note: "Leafy green",
    role: "Essential for vitamin K, beta-carotene (A), folate, vitamin E, magnesium, iron & potassium.",
    diets: ALL_DIETS,
    covers: ["vit-a", "vit-b2", "vit-b9", "vit-e", "vit-k", "min-fe", "min-mg", "min-k"],
    priority: 9,
  },
  {
    id: "staple-moringa",
    name: "Drumstick leaves (moringa)",
    serving: "1 cup cooked stir-fry or dal",
    category: "vegetable",
    note: "Indian green",
    role: "Remarkable local green rich in vitamin A, C, K, calcium, iron & magnesium.",
    diets: ALL_DIETS,
    covers: ["vit-a", "vit-b2", "vit-c", "vit-k", "min-ca", "min-fe", "min-mg"],
    priority: 8,
  },
  {
    id: "staple-amaranth",
    name: "Amaranth greens (chaulai / lal saag)",
    serving: "1 cup sautéed greens",
    category: "vegetable",
    note: "Indian green",
    role: "Traditional leafy vegetable loaded with iron, calcium, magnesium, folate, A & K.",
    diets: ALL_DIETS,
    covers: ["vit-a", "vit-b9", "vit-c", "vit-k", "min-ca", "min-fe", "min-mg", "min-k"],
    priority: 8,
  },
  {
    id: "staple-bell-pepper",
    name: "Red & yellow bell peppers",
    serving: "1/2 cup raw or lightly tossed",
    category: "vegetable",
    note: "Colorful veg",
    role: "Very high vitamin C plus beta-carotene (A), B6 & potassium.",
    diets: ALL_DIETS,
    covers: ["vit-a", "vit-b6", "vit-c", "min-k"],
    priority: 6,
  },
  {
    id: "staple-pumpkin",
    name: "Pumpkin (kaddu)",
    serving: "1 cup roasted or cooked sabzi",
    category: "vegetable",
    note: "Vegetable",
    role: "Sweet, comforting source of beta-carotene (A), vitamin C, E, potassium & magnesium.",
    diets: ALL_DIETS,
    covers: ["vit-a", "vit-c", "vit-e", "min-mg", "min-k"],
    priority: 6,
  },
  {
    id: "staple-sweet-potato",
    name: "Sweet potato (shakarkandi)",
    serving: "1 small roasted tuber",
    category: "vegetable",
    note: "Root veg",
    role: "Delivers beta-carotene (A), B6, vitamin C & potassium with slow complex carbs.",
    diets: ALL_DIETS,
    covers: ["vit-a", "vit-b6", "vit-c", "min-k"],
    priority: 6,
  },
  {
    id: "staple-beetroot",
    name: "Beetroot (chukandar)",
    serving: "1/2 cup cooked or grated salad",
    category: "vegetable",
    note: "Root veg",
    role: "Supports blood flow with natural folate, potassium, magnesium & modest iron.",
    diets: ALL_DIETS,
    covers: ["vit-b9", "vit-c", "min-fe", "min-mg", "min-k"],
    priority: 5,
  },
  {
    id: "staple-green-peas",
    name: "Green peas (matar)",
    serving: "3/4 cup cooked",
    category: "vegetable",
    note: "Vegetable",
    role: "Surprisingly rich in B1, B3, B9, vitamin K, C, iron & plant protein.",
    diets: ALL_DIETS,
    covers: ["vit-b1", "vit-b3", "vit-b9", "vit-c", "vit-k", "min-fe"],
    priority: 6,
  },
  {
    id: "staple-cauliflower-cabbage",
    name: "Cabbage & cauliflower (gobhi)",
    serving: "1 cup lightly sautéed",
    category: "vegetable",
    note: "Cruciferous veg",
    role: "Crisp everyday sabzi offering vitamin C, vitamin K, folate & B6.",
    diets: ALL_DIETS,
    covers: ["vit-b6", "vit-b9", "vit-c", "vit-k"],
    priority: 5,
  },
  {
    id: "staple-methi",
    name: "Fenugreek leaves (methi)",
    serving: "1 cup cooked methi sabzi",
    category: "vegetable",
    note: "Indian green",
    role: "Classic green combining vitamin K, A, C, folate, iron & calcium.",
    diets: ALL_DIETS,
    covers: ["vit-a", "vit-b9", "vit-c", "vit-k", "min-ca", "min-fe"],
    priority: 7,
  },
  {
    id: "staple-broccoli",
    name: "Steamed broccoli",
    serving: "1 cup lightly steamed",
    category: "vegetable",
    note: "Cruciferous veg",
    role: "Packs vitamin C, vitamin K, folate, potassium & modest calcium.",
    diets: ALL_DIETS,
    covers: ["vit-b9", "vit-c", "vit-k", "min-ca", "min-k"],
    priority: 6,
  },

  // --- LEGUMES & WHOLE GRAINS ---
  {
    id: "staple-moong-dal",
    name: "Moong dal (split or whole)",
    serving: "1 large katori (1 cup cooked)",
    category: "legume-grain",
    note: "Indian dal",
    role: "Light, easy-to-digest staple covering B1, B3, B6, folate, iron, magnesium, zinc & potassium.",
    diets: ALL_DIETS,
    covers: ["vit-b1", "vit-b3", "vit-b6", "vit-b9", "min-fe", "min-mg", "min-zn", "min-k", "min-se"],
    priority: 10,
  },
  {
    id: "staple-chana",
    name: "Chickpeas (kabuli or kala chana)",
    serving: "1 cup cooked chole or chaat",
    category: "legume-grain",
    note: "Legume",
    role: "Strong everyday anchor for B6, folate, B1, iron, magnesium, zinc & potassium.",
    diets: ALL_DIETS,
    covers: ["vit-b1", "vit-b3", "vit-b6", "vit-b9", "min-fe", "min-mg", "min-zn", "min-k"],
    priority: 9,
  },
  {
    id: "staple-lobia",
    name: "Black-eyed peas (lobia)",
    serving: "1 cup cooked curry or salad",
    category: "legume-grain",
    note: "Legume",
    role: "Underrated Indian bean rich in folate, B1, B6, iron, magnesium, zinc & potassium.",
    diets: ALL_DIETS,
    covers: ["vit-b1", "vit-b3", "vit-b6", "vit-b9", "min-fe", "min-mg", "min-zn", "min-k"],
    priority: 8,
  },
  {
    id: "staple-masoor-dal",
    name: "Red lentils (masoor dal)",
    serving: "1 cup cooked dal",
    category: "legume-grain",
    note: "Indian dal",
    role: "Quick-cooking iron, folate, B1, B6, magnesium & selenium staple.",
    diets: ALL_DIETS,
    covers: ["vit-b1", "vit-b3", "vit-b6", "vit-b9", "min-fe", "min-mg", "min-zn", "min-se"],
    priority: 9,
  },
  {
    id: "staple-oats",
    name: "Rolled oats",
    serving: "1 bowl cooked porridge",
    category: "legume-grain",
    note: "Whole grain",
    role: "Steady breakfast delivering B1, magnesium, zinc, iron & selenium.",
    diets: ALL_DIETS,
    covers: ["vit-b1", "min-fe", "min-mg", "min-zn", "min-se"],
    priority: 6,
  },
  {
    id: "staple-ragi",
    name: "Ragi (finger millet)",
    serving: "2 ragi rotis or 1 bowl malt",
    category: "legume-grain",
    note: "Whole millet",
    role: "Calcium-rich ancient grain paired with iron, magnesium & B1.",
    diets: ALL_DIETS,
    covers: ["vit-b1", "min-ca", "min-fe", "min-mg", "min-zn"],
    priority: 6,
  },
  {
    id: "staple-tofu",
    name: "Calcium-set firm tofu",
    serving: "100 g sautéed or grilled",
    category: "legume-grain",
    note: "Soy protein",
    role: "Complete plant protein with calcium, iron, magnesium, zinc & selenium.",
    diets: ALL_DIETS,
    covers: ["min-ca", "min-fe", "min-mg", "min-zn", "min-se"],
    priority: 7,
  },

  // --- NUTS & SEEDS ---
  {
    id: "staple-almonds",
    name: "Almonds (badam)",
    serving: "1 small handful (20–25 g)",
    category: "nut-seed",
    note: "Nut",
    role: "Top everyday source of vitamin E, riboflavin (B2), magnesium & plant calcium.",
    diets: ALL_DIETS,
    covers: ["vit-b2", "vit-e", "min-ca", "min-mg"],
    priority: 7,
  },
  {
    id: "staple-walnuts-pista",
    name: "Walnuts (akhrot) & pistachios",
    serving: "4 walnut halves + 10–12 pistas",
    category: "nut-seed",
    note: "Nuts",
    role: "Brings ALA omega-3s, B1, B6, vitamin E & magnesium.",
    diets: ALL_DIETS,
    covers: ["vit-b1", "vit-b6", "vit-e", "min-mg"],
    priority: 6,
  },
  {
    id: "staple-pumpkin-seeds",
    name: "Pumpkin seeds (kaddu ke beej)",
    serving: "2 tbsp lightly roasted",
    category: "nut-seed",
    note: "Seed",
    role: "Two spoonfuls pack zinc, magnesium, iron, B1 & vitamin E.",
    diets: ALL_DIETS,
    covers: ["vit-b1", "vit-e", "min-fe", "min-mg", "min-zn"],
    priority: 7,
  },
  {
    id: "staple-sesame",
    name: "Sesame seeds (til)",
    serving: "2 tbsp roasted or chutney",
    category: "nut-seed",
    note: "Indian seed",
    role: "Concentrated calcium, iron, zinc, magnesium & B1.",
    diets: ALL_DIETS,
    covers: ["vit-b1", "min-ca", "min-fe", "min-mg", "min-zn"],
    priority: 7,
  },
  {
    id: "staple-sunflower",
    name: "Sunflower seeds",
    serving: "2 tbsp toasted garnish",
    category: "nut-seed",
    note: "Seed",
    role: "Rich in vitamin E, selenium, B1, B6 & magnesium.",
    diets: ALL_DIETS,
    covers: ["vit-b1", "vit-b6", "vit-e", "min-mg", "min-se"],
    priority: 6,
  },
  {
    id: "staple-peanuts",
    name: "Roasted peanuts (moongphali)",
    serving: "1 small handful (30 g)",
    category: "nut-seed",
    note: "Budget staple",
    role: "Covers niacin (B3), B1, vitamin E, magnesium & zinc affordably.",
    diets: ALL_DIETS,
    covers: ["vit-b1", "vit-b3", "vit-e", "min-mg", "min-zn"],
    priority: 6,
  },

  // --- TINY PANTRY ESSENTIALS ---
  {
    id: "staple-iodized-salt",
    name: "Iodized salt (pinch in cooking)",
    serving: "Normal pinch used while cooking",
    category: "essential",
    note: "Thyroid essential",
    role: "The simplest, most reliable daily source of iodine when fish or dairy aren't eaten.",
    diets: ALL_DIETS,
    covers: ["min-i"],
    priority: 10,
  },
  {
    id: "staple-brazil-nut",
    name: "Brazil nuts (1–2 max)",
    serving: "1–2 whole nuts daily",
    category: "essential",
    note: "Selenium anchor",
    role: "Covers an entire day's selenium in one bite — no cooking required.",
    diets: ALL_DIETS,
    covers: ["min-se"],
    priority: 6,
  },
];

export interface ReducedPlateResult {
  staples: EssentialStaple[];
  /** Maps every nutrient.id -> FoodOption derived from its assigned staple */
  planByNutrient: Record<string, FoodOption>;
  /** Exact nutrient IDs assigned as each staple's primary role in the grid */
  assignedNutrientIdsByStaple: Record<string, string[]>;
  coveredCount: number;
}

function buildPlateResult(selected: EssentialStaple[]): ReducedPlateResult {
  const planByNutrient: Record<string, FoodOption> = {};
  const assignedNutrientIdsByStaple: Record<string, string[]> = {};
  for (const staple of selected) {
    assignedNutrientIdsByStaple[staple.id] = [];
  }

  for (const nutrient of NUTRIENTS) {
    const owner = selected.find((s) => s.covers.includes(nutrient.id));
    if (!owner) continue;
    planByNutrient[nutrient.id] = {
      name: owner.name,
      serving: owner.serving,
      diets: owner.diets,
      note: owner.note,
    };
    assignedNutrientIdsByStaple[owner.id].push(nutrient.id);
  }

  return {
    staples: selected,
    planByNutrient,
    assignedNutrientIdsByStaple,
    coveredCount: Object.keys(planByNutrient).length,
  };
}

function pickRandomAvoidRecent(
  pool: EssentialStaple[],
  recentIds: Set<string>
): EssentialStaple | null {
  if (pool.length === 0) return null;
  const fresh = pool.filter((s) => !recentIds.has(s.id));
  const choices = fresh.length > 0 ? fresh : pool;
  return choices[Math.floor(Math.random() * choices.length)];
}

/**
 * Generates a balanced, VARIED daily plate across food groups (fruit + vegetable
 * + dal/grain/protein + nut/seed) using multi-nutrient overlap so every spin feels
 * fresh, avoids repeating the last 2 spins, and stays around ~5–7 realistic foods.
 */
export function generateOptimizedDailyPlate(
  diet: DietFilter,
  recentStapleIds?: string[]
): ReducedPlateResult {
  const candidates = ESSENTIAL_STAPLES.filter(
    (s) => diet === "all" || s.diets.includes(diet)
  );
  const recentSet = new Set(recentStapleIds ?? []);
  const uncovered = new Set(NUTRIENTS.map((n) => n.id));
  const selected: EssentialStaple[] = [];

  const addStaple = (item: EssentialStaple | null) => {
    if (!item || selected.includes(item)) return;
    selected.push(item);
    for (const id of item.covers) uncovered.delete(id);
  };

  // 1. Always pick 1 varied FRUIT (papaya, kiwi, mango, orange, berries, guava, amla, banana, anar, avocado)
  const fruits = candidates.filter((c) => c.category === "fruit");
  addStaple(pickRandomAvoidRecent(fruits, recentSet));

  // 2. Always pick 1 varied VEGETABLE / GREEN (palak, moringa, chaulai, pumpkin, peas, bell pepper, beetroot, gobhi, methi, broccoli, sweet potato)
  const veggies = candidates.filter((c) => c.category === "vegetable");
  addStaple(pickRandomAvoidRecent(veggies, recentSet));

  // 3. Always pick 1 varied MAIN ANCHOR (legume/grain, dairy, egg, or seafood depending on diet)
  const anchors = candidates.filter(
    (c) =>
      c.category === "legume-grain" ||
      c.category === "egg-seafood-meat" ||
      (c.category === "dairy-fortified" && c.covers.length >= 6)
  );
  addStaple(pickRandomAvoidRecent(anchors, recentSet));

  // 4. Always pick 1 varied NUT or SEED (almonds, walnuts/pista, pumpkin seeds, sesame, sunflower, peanuts)
  const nutsSeeds = candidates.filter((c) => c.category === "nut-seed");
  addStaple(pickRandomAvoidRecent(nutsSeeds, recentSet));

  // 5. Fill any remaining uncovered nutrients with multi-nutrient overlap + strong anti-repeat bias
  while (uncovered.size > 0) {
    const scored = candidates
      .filter((s) => !selected.includes(s))
      .map((s) => {
        const gain = s.covers.filter((id) => uncovered.has(id)).length;
        // Strongly reward items not shown in the last 2 spins while keeping overlap high
        const novelty = recentSet.has(s.id) ? 0 : 1.75;
        const jitter = Math.random() * 1.1;
        return { staple: s, gain, score: gain + novelty + jitter };
      })
      .filter((x) => x.gain > 0)
      .sort((a, b) => b.score - a.score);

    if (scored.length === 0) break;
    addStaple(scored[0].staple);
  }

  return buildPlateResult(selected);
}

/**
 * Computes the strict fewest non-negotiable everyday foods covering all 18 nutrients
 * for the selected diet using a deterministic greedy set-cover algorithm.
 */
export function computeReducedDailyPlate(
  diet: DietFilter
): ReducedPlateResult {
  const candidates = ESSENTIAL_STAPLES.filter(
    (s) => diet === "all" || s.diets.includes(diet)
  );
  const uncovered = new Set(NUTRIENTS.map((n) => n.id));
  const selected: EssentialStaple[] = [];

  while (uncovered.size > 0) {
    let best: EssentialStaple | null = null;
    let bestGain = 0;

    for (const staple of candidates) {
      if (selected.includes(staple)) continue;
      const gain = staple.covers.filter((id) => uncovered.has(id)).length;
      if (gain === 0) continue;

      if (
        gain > bestGain ||
        (gain === bestGain && best !== null && staple.priority > best.priority)
      ) {
        best = staple;
        bestGain = gain;
      }
    }

    if (!best) break;
    selected.push(best);
    for (const id of best.covers) {
      uncovered.delete(id);
    }
  }

  return buildPlateResult(selected);
}
