import { RECIPES_PART_1 } from "./recipes-part1";
import { RECIPES_PART_2 } from "./recipes-part2";

export type RecipeChapterId =
  | "appetisers"
  | "mains"
  | "sides"
  | "sauces"
  | "cookies"
  | "desserts"
  | "drinks"
  | "breakfast";

export interface RecipeChapter {
  id: RecipeChapterId;
  number: number;
  title: string;
  totalPlanned: number;
  description: string;
}

export interface RecipeIngredient {
  metric: string;
  us: string;
  item: string;
  note?: string;
}

export interface RecipeEntry {
  slug: string;
  chapterId: RecipeChapterId;
  title: string;
  countryLabel: string;
  dishType: string;
  traditionType: "Christmas Tradition" | "International Festive Favourite";
  fromTableOf: string;
  edition: "v1" | "v2" | "final";
  isPublished: boolean;
  image: string;
  prepTime: string;
  cookTime: string;
  totalTime: string;
  servings: string;
  intro: string;
  ingredients: RecipeIngredient[];
  instructions: string[];
  substitutions: string[];
  storage: string;
  foodSafety: string;
  internalTemp?: string;
}

export interface WorldTraditionHighlight {
  country: string;
  dishes: string;
  summary: string;
  recipeSlug?: string;
}

export const RECIPE_CHAPTERS: RecipeChapter[] = [
  {
    id: "appetisers",
    number: 1,
    title: "Appetisers & starters",
    totalPlanned: 6,
    description: "Warm bites, grazing boards, and savoury starters to open the table.",
  },
  {
    id: "mains",
    number: 2,
    title: "Main courses",
    totalPlanned: 6,
    description: "Centrepiece roasts, baked fish, and pastry-wrapped celebration mains.",
  },
  {
    id: "sides",
    number: 3,
    title: "Side dishes",
    totalPlanned: 7,
    description: "Crisp potatoes, glazed root vegetables, stuffings, and greens.",
  },
  {
    id: "sauces",
    number: 4,
    title: "Sauces & extras",
    totalPlanned: 4,
    description: "Pan gravies, jewel-bright cranberry sauce, compound butter, and bread sauce.",
  },
  {
    id: "cookies",
    number: 5,
    title: "Cookies & treats",
    totalPlanned: 7,
    description: "Spiced German stars, Scottish shortbread, crinkle cookies, and sweet tins.",
  },
  {
    id: "desserts",
    number: 6,
    title: "Cakes & desserts",
    totalPlanned: 7,
    description: "Panettone, Bûche de Noël, pavlova, stollen, and timeless Christmas puddings.",
  },
  {
    id: "drinks",
    number: 7,
    title: "Drinks & mocktails",
    totalPlanned: 5,
    description: "Warm spiced ciders, velvety hot chocolates, and alcohol-free festive pours.",
  },
  {
    id: "breakfast",
    number: 8,
    title: "Breakfast & brunch",
    totalPlanned: 5,
    description: "Slow-morning cinnamon rolls, baked French toast, and Christmas Day brunch.",
  },
];

export const WORLD_TRADITIONS: WorldTraditionHighlight[] = [
  {
    country: "Italy",
    dishes: "Panettone",
    summary:
      "Tall, dome-shaped Milanese sweet bread studded with candied citrus peel and raisins, shared with morning coffee or after Christmas dinner.",
    recipeSlug: "panettone",
  },
  {
    country: "Germany",
    dishes: "Stollen and Zimtsterne",
    summary:
      "Fragrant almond-and-cinnamon star cookies (Zimtsterne) and sugar-dusted marzipan stollen baked throughout Advent.",
    recipeSlug: "stollen",
  },
  {
    country: "France",
    dishes: "Bûche de Noël",
    summary:
      "A rolled chocolate sponge and ganache Yule log echoing the old winter custom of burning a ceremonial hearth log on Christmas Eve.",
    recipeSlug: "yule-log-buche-de-noel",
  },
  {
    country: "United Kingdom",
    dishes: "Roast turkey, fruit cake & trifle",
    summary:
      "Herb-buttered roasts with crisp potatoes and cranberry sauce alongside rich, spiced dried-fruit bakes and layered custard trifles.",
    recipeSlug: "classic-christmas-fruit-cake",
  },
  {
    country: "Australia & New Zealand",
    dishes: "Christmas Pavlova",
    summary:
      "A crisp-shelled, marshmallow-centred meringue crowned with whipped cream and fresh summer berries for a warm-weather December celebration.",
    recipeSlug: "christmas-pavlova",
  },
  {
    country: "United States",
    dishes: "Glazed ham, green bean casserole & holiday cookies",
    summary:
      "Generous, crowd-pleasing savoury casseroles, honey-glazed ham, and tray after tray of spiced and frosted cookies.",
    recipeSlug: "honey-glazed-ham",
  },
];

// Complete 47-Recipe Edition (all 47 recipes published across all 8 chapters)
export const PUBLISHED_RECIPES: RecipeEntry[] = [
  ...RECIPES_PART_1,
  ...RECIPES_PART_2,
];

export interface RecipeIndexItem {
  slug: string;
  chapterId: RecipeChapterId;
  title: string;
  inspiration: string;
  edition: "v1" | "v2" | "final";
}

export const ALL_47_RECIPE_INDEX: RecipeIndexItem[] = PUBLISHED_RECIPES.map((r) => ({
  slug: r.slug,
  chapterId: r.chapterId,
  title: r.title,
  inspiration: r.countryLabel,
  edition: "final",
}));

export function getRecipeBySlug(slug: string): RecipeEntry | undefined {
  return PUBLISHED_RECIPES.find((r) => r.slug === slug);
}
