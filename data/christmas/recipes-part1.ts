import type { RecipeEntry } from "./recipes";

// Chapters 1-4 (23 complete recipes)
export const RECIPES_PART_1: RecipeEntry[] = [
  // ==========================================
  // CHAPTER 1: APPETISERS & STARTERS (6)
  // ==========================================
  {
    slug: "cranberry-and-brie-bites",
    chapterId: "appetisers",
    title: "Cranberry and Brie Bites",
    countryLabel: "North America",
    dishType: "Festive party appetiser",
    traditionType: "International Festive Favourite",
    fromTableOf:
      "From the Christmas table of North American holiday gatherings, where flaky puff pastry cups hold molten brie, tart cranberry sauce, and crisp rosemary.",
    edition: "final",
    isPublished: true,
    image: "/christmas/recipes/cranberry-brie-bites.jpg",
    prepTime: "15 min",
    cookTime: "16 min",
    totalTime: "31 min",
    servings: "24 bites",
    intro:
      "Warm, crisp pastry squares filled with creamy brie and jewel-bright cranberry sauce take thirty minutes from fridge to platter and disappear before the main course arrives.",
    ingredients: [
      { metric: "320 g", us: "1 sheet (11 oz)", item: "All-butter puff pastry, thawed if frozen" },
      { metric: "225 g", us: "8 oz", item: "Cold brie cheese, rind trimmed lightly, cut into 24 cubes" },
      { metric: "120 g", us: "1/2 cup", item: "Whole-berry cranberry sauce" },
      { metric: "40 g", us: "1/3 cup", item: "Pecans or walnuts, finely chopped" },
      { metric: "2 tbsp", us: "2 tbsp", item: "Fresh rosemary needles, finely chopped" },
      { metric: "15 g", us: "1 tbsp", item: "Unsalted butter, melted (for greasing)" },
      { metric: "1 tsp", us: "1 tsp", item: "Runny honey (optional, for finishing)" },
    ],
    instructions: [
      "Preheat the oven to 190°C (375°F / Gas 5). Lightly brush a 24-cup mini muffin tin with melted butter.",
      "Unroll the puff pastry on a lightly floured surface and cut evenly into 24 squares (about 5 cm / 2 inches each).",
      "Gently press one pastry square into each mini muffin well, letting the corners point upward.",
      "Place one cube of cold brie into the centre of each pastry cup.",
      "Spoon 1 heaped teaspoon of cranberry sauce over the brie, then scatter over chopped pecans and rosemary.",
      "Bake for 15–17 minutes until the pastry edges are deeply golden and crisp and the cheese is bubbling.",
      "Rest in the tin for 5 minutes before lifting out cleanly; drizzle lightly with honey if desired.",
    ],
    substitutions: [
      "Use Camembert instead of brie for a slightly earthier flavour.",
      "Swap pecans for chopped pistachios or omit nuts and top with toasted pumpkin seeds.",
    ],
    storage:
      "Best served warm within 30 minutes of baking. Leftovers keep refrigerated for up to 2 days; re-crisp in a 180°C (350°F) oven for 5 minutes.",
    foodSafety:
      "Keep raw puff pastry and brie refrigerated until assembly so butter layers puff properly. Allow hot cranberry filling to cool 5 minutes before serving.",
  },
  {
    slug: "devilled-eggs",
    chapterId: "appetisers",
    title: "Devilled Eggs",
    countryLabel: "United States",
    dishType: "Chilled festive starter",
    traditionType: "International Festive Favourite",
    fromTableOf:
      "From the Christmas table of American family buffets—velvety whipped egg yolks seasoned with Dijon mustard, lemon, and smoked paprika.",
    edition: "final",
    isPublished: true,
    image: "/christmas/recipes/devilled-eggs.jpg",
    prepTime: "20 min",
    cookTime: "12 min",
    totalTime: "35 min",
    servings: "12 halves (6 guests)",
    intro:
      "Easy-to-peel hard-boiled eggs piped with satin-smooth mustard-mayo yolk filling and finished with smoked paprika and crisp chives make an effortless starter you can chill ahead.",
    ingredients: [
      { metric: "6 large", us: "6 large", item: "Eggs (1 week old peels easiest)" },
      { metric: "60 g", us: "1/4 cup", item: "Whole-egg mayonnaise" },
      { metric: "1.5 tsp", us: "1.5 tsp", item: "Dijon mustard" },
      { metric: "1 tsp", us: "1 tsp", item: "Apple cider vinegar or fresh lemon juice" },
      { metric: "1/4 tsp", us: "1/4 tsp", item: "Fine sea salt & freshly ground black pepper" },
      { metric: "1/2 tsp", us: "1/2 tsp", item: "Smoked or sweet paprika, for dusting" },
      { metric: "1 tbsp", us: "1 tbsp", item: "Fresh chives, finely snipped" },
    ],
    instructions: [
      "Bring a saucepan of water to a gentle boil, lower the eggs in carefully with a spoon, and simmer for 11 minutes.",
      "Transfer eggs immediately into a large bowl of ice water and chill for 10 minutes before peeling under cold water.",
      "Slice each egg neatly lengthwise and pop the yolks into a mixing bowl. Arrange the whites on a platter.",
      "Mash the yolks thoroughly with mayonnaise, Dijon mustard, vinegar, salt, and pepper (or blitz briefly in a mini processor for extra smoothness).",
      "Spoon or pipe the yolk mixture generously back into the egg white hollows.",
      "Dust lightly with smoked paprika, scatter with snipped chives, and chill until ready to serve.",
    ],
    substitutions: [
      "Replace half the mayonnaise with thick Greek yoghurt for a lighter tang.",
      "Top with finely chopped crispy shallots or pickled jalapeño slices for crunch.",
    ],
    storage:
      "Keep covered in the refrigerator for up to 24 hours (pipe just before serving for cleanest presentation).",
    foodSafety:
      "Hard-boiled eggs must stay refrigerated at or below 4°C (40°F) and should not remain at room temperature for more than 2 hours.",
  },
  {
    slug: "stuffed-mushrooms",
    chapterId: "appetisers",
    title: "Stuffed Mushrooms",
    countryLabel: "Europe",
    dishType: "Warm savoury starter",
    traditionType: "International Festive Favourite",
    fromTableOf:
      "From the Christmas table of European winter starters—roasted chestnut mushroom caps brimming with garlic herb breadcrumbs, cream cheese, and aged parmesan.",
    edition: "final",
    isPublished: true,
    image: "/christmas/recipes/cranberry-brie-bites.jpg",
    prepTime: "20 min",
    cookTime: "20 min",
    totalTime: "40 min",
    servings: "16 mushrooms",
    intro:
      "Savory, garlicky, and crisp on top, stuffed mushrooms pack huge umami into two bites and keep the oven clear since they bake in twenty minutes flat.",
    ingredients: [
      { metric: "16 medium", us: "16 medium (approx. 450 g / 1 lb)", item: "Chestnut or cremini mushrooms, wiped clean" },
      { metric: "30 g", us: "2 tbsp", item: "Unsalted butter + 1 tbsp olive oil" },
      { metric: "3 cloves", us: "3 cloves", item: "Garlic, finely minced" },
      { metric: "115 g", us: "4 oz (1/2 cup)", item: "Full-fat cream cheese, softened" },
      { metric: "45 g", us: "1/2 cup", item: "Freshly grated Parmesan or aged hard cheese" },
      { metric: "40 g", us: "1/2 cup", item: "Panko or fresh sourdough breadcrumbs" },
      { metric: "2 tbsp", us: "2 tbsp", item: "Fresh parsley & thyme, finely chopped + salt & pepper" },
    ],
    instructions: [
      "Preheat the oven to 200°C (400°F / Gas 6). Twist the stems gently out of the mushrooms and finely chop the stems.",
      "Brush the mushroom caps lightly with olive oil, season with a pinch of salt, and place hollow-side up on a parchment-lined baking tray.",
      "Melt half the butter in a skillet over medium heat; sauté the chopped stems and garlic for 4–5 minutes until dry and fragrant. Cool slightly.",
      "Mix the sautéed stems with cream cheese, half the Parmesan, parsley, thyme, and black pepper.",
      "Toss breadcrumbs with the remaining melted butter and remaining Parmesan in a small bowl.",
      "Mound the cheese filling into each mushroom cap and press the buttered crumbs over top.",
      "Bake for 18–20 minutes until the mushrooms are tender and the crumb topping is golden brown.",
    ],
    substitutions: [
      "Use gluten-free breadcrumbs or finely chopped toasted walnuts for a grain-free crunch.",
      "Stir 2 tbsp finely diced sun-dried tomatoes into the filling for bright colour.",
    ],
    storage:
      "Stuff the caps up to 1 day ahead and keep chilled; bake straight from the fridge (add 3–4 minutes). Leftovers keep 2 days refrigerated.",
    foodSafety:
      "Never soak fresh mushrooms in water before roasting—wipe with a damp cloth so they roast rather than steam; refrigerate leftovers within 2 hours.",
  },
  {
    slug: "garlic-butter-prawns",
    chapterId: "appetisers",
    title: "Garlic Butter Prawns",
    countryLabel: "International",
    dishType: "Seafood festive starter",
    traditionType: "International Festive Favourite",
    fromTableOf:
      "From coastal Christmas Eve tables around the world—plump king prawns flash-seared in foaming garlic butter, parsley, and lemon.",
    edition: "final",
    isPublished: true,
    image: "/christmas/recipes/garlic-butter-prawns.jpg",
    prepTime: "15 min",
    cookTime: "6 min",
    totalTime: "21 min",
    servings: "4–6 as starter",
    internalTemp: "63°C (145°F) — flesh turns opaque pearly pink throughout",
    intro:
      "Ready in six minutes in one hot skillet, garlic butter prawns feel restaurant-worthy without stealing oven space from the main roast.",
    ingredients: [
      { metric: "600 g", us: "1.3 lb", item: "Raw large king prawns (shrimp), peeled & deveined (tails intact optional)" },
      { metric: "60 g", us: "1/4 cup", item: "Unsalted butter, cubed" },
      { metric: "15 ml", us: "1 tbsp", item: "Olive oil" },
      { metric: "5 cloves", us: "5 cloves", item: "Garlic, thinly sliced or minced" },
      { metric: "1/4 tsp", us: "1/4 tsp", item: "Red chilli flakes (optional)" },
      { metric: "30 ml", us: "2 tbsp", item: "Fresh lemon juice + zest of 1 lemon" },
      { metric: "3 tbsp", us: "3 tbsp", item: "Flat-leaf parsley, finely chopped + crusty bread to serve" },
    ],
    instructions: [
      "Pat the prawns thoroughly dry with kitchen paper and season lightly with salt and pepper.",
      "Heat olive oil and 15 g (1 tbsp) of the butter in a wide skillet over medium-high heat until shimmering.",
      "Lay the prawns in a single layer and sear for 1.5–2 minutes until pink underneath, then flip.",
      "Drop the heat to medium-low; add the remaining butter, garlic, and chilli flakes, tossing for 1.5–2 minutes until the garlic is fragrant (not browned) and prawns are opaque throughout (63°C / 145°F).",
      "Remove from the heat, squeeze over fresh lemon juice, scatter with zest and parsley, and serve immediately with crusty bread to mop the butter.",
    ],
    substitutions: [
      "Use scallops or firm white fish chunks with the exact same garlic-lemon butter.",
      "Dairy-free option: use extra-virgin olive oil and roasted garlic.",
    ],
    storage:
      "Always best eaten immediately; refrigerate leftovers promptly and enjoy cold in salads or reheat gently within 24–48 hours.",
    foodSafety:
      "Keep raw prawns chilled below 4°C (40°F) until cooking and thaw frozen prawns in the fridge overnight. Cook until pearly opaque (63°C / 145°F).",
  },
  {
    slug: "christmas-cheese-board",
    chapterId: "appetisers",
    title: "Christmas Cheese Board",
    countryLabel: "Europe",
    dishType: "No-cook grazing board",
    traditionType: "International Festive Favourite",
    fromTableOf:
      "From European festive entertaining—balancing soft bloomy rind, aged hard cheese, and blue cheese alongside crisp fruit, nuts, and chutney.",
    edition: "final",
    isPublished: true,
    image: "/christmas/recipes/christmas-cheese-board.jpg",
    prepTime: "20 min (+ 45 min tempering)",
    cookTime: "0 min",
    totalTime: "1 hr 5 min",
    servings: "8–10",
    intro:
      "A memorable cheese board relies on contrast rather than complexity: three distinct cheese textures, something sweet, something crisp, and bringing the cheeses to cool room temperature before guests arrive.",
    ingredients: [
      { metric: "200 g", us: "7 oz", item: "Soft cheese (Brie or Camembert)" },
      { metric: "200 g", us: "7 oz", item: "Aged hard cheese (mature Cheddar, Gruyère, or Manchego)" },
      { metric: "150 g", us: "5 oz", item: "Blue or crumbly cheese (Stilton, Gorgonzola, or aged Goat cheese)" },
      { metric: "200 g", us: "1.5 cups", item: "Red grapes, fresh figs, or sliced crisp pears" },
      { metric: "100 g", us: "3/4 cup", item: "Toasted walnuts, pecans, or almonds" },
      { metric: "120 g", us: "1/2 cup", item: "Cranberry sauce, fig jam, or spiced onion chutney" },
      { metric: "200 g", us: "7 oz", item: "Water biscuits, rosemary crackers & sliced baguette" },
    ],
    instructions: [
      "Take all cheeses out of the fridge 45 minutes before serving so their aromas and creamy textures open up.",
      "Place the three cheeses spaced across a large wooden board, pre-slicing a few wedges of the hard cheese to invite guests in.",
      "Tuck small bowls of cranberry sauce, chutney, or honey between the cheeses.",
      "Fill open spaces with grape clusters, quartered figs, and pear slices.",
      "Scatter toasted nuts and rosemary crackers around the edges and tuck fresh rosemary sprigs in for fragrance.",
    ],
    substitutions: [
      "Replace blue cheese with smoked gouda or herb-crusted goat cheese if your guests prefer milder flavours.",
      "Add seed crackers and apple slices for gluten-free grazing.",
    ],
    storage:
      "Wrap leftover cheese tightly in waxed cheese paper or parchment followed by a loose zip bag; refrigerate and eat within 5–7 days.",
    foodSafety:
      "Discard soft cheeses left unrefrigerated for longer than 4 hours; use separate knives for each cheese to prevent flavour transfer and allergen cross-contact.",
  },
  {
    slug: "mini-savoury-pastry-tarts",
    chapterId: "appetisers",
    title: "Mini Savoury Pastry Tarts",
    countryLabel: "United Kingdom",
    dishType: "Baked pastry canapés",
    traditionType: "International Festive Favourite",
    fromTableOf:
      "From British holiday drinks parties—crisp shortcrust shells baked with caramelised onion, thyme, and melted vintage Cheddar.",
    edition: "final",
    isPublished: true,
    image: "/christmas/recipes/cranberry-brie-bites.jpg",
    prepTime: "25 min",
    cookTime: "20 min",
    totalTime: "45 min",
    servings: "18 mini tarts",
    intro:
      "Golden little shortcrust cups filled with sweet slow-cooked onions and sharp cheese feel deeply comforting and can be served warm or at room temperature.",
    ingredients: [
      { metric: "250 g", us: "9 oz", item: "Ready-rolled savoury shortcrust pastry" },
      { metric: "2 medium", us: "2 medium", item: "Onions, thinly sliced" },
      { metric: "15 g", us: "1 tbsp", item: "Butter + 1 tbsp olive oil" },
      { metric: "1 tsp", us: "1 tsp", item: "Brown sugar + 1 tbsp balsamic vinegar" },
      { metric: "2 large", us: "2 large", item: "Eggs + 120 ml (1/2 cup) double/heavy cream" },
      { metric: "90 g", us: "3/4 cup", item: "Mature Cheddar or Gruyère, finely grated" },
      { metric: "1 tbsp", us: "1 tbsp", item: "Fresh thyme leaves + salt & nutmeg" },
    ],
    instructions: [
      "Slowly cook sliced onions in butter and oil over medium-low heat for 15 minutes until deeply golden. Stir in brown sugar and balsamic vinegar for 2 minutes; cool.",
      "Preheat oven to 190°C (375°F / Gas 5). Cut 18 rounds from the pastry using a 7 cm cutter and press into mini muffin tins.",
      "Divide the caramelised onions and half the grated cheese among the pastry shells.",
      "Whisk eggs, cream, thyme, pinch of nutmeg, salt, and pepper; spoon carefully into each shell.",
      "Scatter the remaining cheese on top and bake 18–20 minutes until puffed, set, and crisp golden.",
    ],
    substitutions: [
      "Swap caramelised onion for roasted red pepper and goat cheese.",
      "Use puff pastry squares if you prefer lighter flaky layers.",
    ],
    storage:
      "Keeps refrigerated for 3 days; reheat in a 180°C (350°F) oven for 6 minutes.",
    foodSafety:
      "Ensure the egg custard filling sets firmly (approx. 74°C / 165°F) and refrigerate uneaten tarts within 2 hours.",
  },

  // ==========================================
  // CHAPTER 2: MAIN COURSES (6)
  // ==========================================
  {
    slug: "herb-roasted-whole-chicken",
    chapterId: "mains",
    title: "Herb-Roasted Whole Chicken",
    countryLabel: "Europe & International",
    dishType: "Golden Sunday & holiday roast",
    traditionType: "International Festive Favourite",
    fromTableOf:
      "From European and international holiday tables—ideal for smaller gatherings where a golden, lemon-garlic herb chicken delivers all the roast magic in under ninety minutes.",
    edition: "final",
    isPublished: true,
    image: "/christmas/recipe-roast-turkey.jpg",
    prepTime: "20 min",
    cookTime: "1 hr 20 min",
    totalTime: "1 hr 55 min",
    servings: "4–6",
    internalTemp: "74°C (165°F) in the thickest thigh and breast",
    intro:
      "For households of four to six, a high-quality whole chicken roasted with lemon, garlic, and rosemary butter gives crisp bronzed skin and succulent meat without an all-day oven commitment.",
    ingredients: [
      { metric: "1.8 kg", us: "4 lb", item: "Whole free-range chicken, patted completely dry" },
      { metric: "60 g", us: "1/4 cup", item: "Unsalted butter, softened" },
      { metric: "1.5 tbsp", us: "1.5 tbsp", item: "Fresh rosemary, thyme, and sage, finely chopped" },
      { metric: "4 cloves", us: "4 cloves", item: "Garlic, 1 grated into butter & 3 whole crushed" },
      { metric: "1", us: "1", item: "Lemon, zested and halved" },
      { metric: "10 g", us: "2 tsp", item: "Fine sea salt & 1 tsp cracked black pepper" },
      { metric: "1", us: "1", item: "Large onion, thickly sliced (as roasting trivet)" },
    ],
    instructions: [
      "Preheat the oven to 200°C (400°F / Gas 6). Mix softened butter with chopped herbs, grated garlic, lemon zest, salt, and pepper.",
      "Loosen the skin gently over the breast and rub half the herb butter directly onto the meat; rub the rest over the outside skin.",
      "Tuck the lemon halves and crushed garlic inside the cavity and tie the legs loosely.",
      "Set the chicken breast-side up on top of the sliced onions in a roasting tin.",
      "Roast for 1 hour 15–25 minutes, basting once halfway, until the skin is deep amber and a meat thermometer reads 74°C (165°F) in both breast and inner thigh.",
      "Rest on a warm board tented loosely with foil for 15–20 minutes before carving.",
    ],
    substitutions: [
      "Use extra-virgin olive oil instead of butter for dairy-free roasting.",
      "Add baby carrots and shallots around the chicken for the final 40 minutes.",
    ],
    storage:
      "Refrigerate carved leftover chicken within 2 hours and use within 3–4 days (great in soup, pies, or sandwiches).",
    foodSafety:
      "Never rinse raw chicken. Verify 74°C (165°F) internal temperature in the thickest thigh without touching bone.",
  },
  {
    slug: "honey-glazed-ham",
    chapterId: "mains",
    title: "Honey-Glazed Ham",
    countryLabel: "United States",
    dishType: "Caramelised festive roast",
    traditionType: "Christmas Tradition",
    fromTableOf:
      "From the Christmas table of American holiday dinners—scored in diamonds, studded with aromatic cloves, and lacquered in warm honey, Dijon, and orange glaze.",
    edition: "final",
    isPublished: true,
    image: "/christmas/recipes/honey-glazed-ham.jpg",
    prepTime: "20 min",
    cookTime: "1 hr 45 min",
    totalTime: "2 hr 15 min",
    servings: "10–12",
    internalTemp: "60°C (140°F) for fully cooked ham; 63°C (145°F) for cook-before-eating ham",
    intro:
      "Baking a pre-cooked bone-in ham low and slow covered in foil keeps every slice juicy, while brushing on the honey-mustard glaze during the final thirty minutes gives a sticky mahogany crust without scorching.",
    ingredients: [
      { metric: "3.5 kg", us: "8 lb", item: "Fully cooked bone-in ham (not spiral-cut, or wrap tightly if spiral)" },
      { metric: "160 g", us: "1/2 cup", item: "Clear blossom honey" },
      { metric: "75 g", us: "1/3 cup", item: "Dark brown sugar, packed" },
      { metric: "30 g", us: "2 tbsp", item: "Wholegrain or Dijon mustard" },
      { metric: "60 ml", us: "1/4 cup", item: "Fresh orange juice + 1 tbsp apple cider vinegar" },
      { metric: "1/2 tsp", us: "1/2 tsp", item: "Ground cinnamon + 1/4 tsp ground ginger" },
      { metric: "20", us: "20", item: "Whole cloves (optional, for studding diamonds)" },
    ],
    instructions: [
      "Preheat the oven to 165°C (325°F / Gas 3). Line a deep roasting tin with heavy foil and set the ham flat-side down.",
      "Score the fat cap in a neat 2.5 cm diamond pattern (about 5 mm deep, not cutting into the meat) and stud diamond centres with whole cloves if desired.",
      "Cover tightly with foil and bake for 1 hour 15 minutes until heated gently through.",
      "Meanwhile, simmer honey, brown sugar, mustard, orange juice, vinegar, cinnamon, and ginger in a small pan for 4 minutes until syrupy.",
      "Increase oven to 200°C (400°F). Uncover the ham, brush generously with half the glaze, and roast uncovered for 15 minutes.",
      "Brush with the remaining glaze and roast 12–15 minutes more until glossy, bubbling, and internal temperature reaches 60°C (140°F) for pre-cooked or 63°C (145°F) for raw/uncooked ham.",
      "Rest 15 minutes before carving and spooning pan glaze over slices.",
    ],
    substitutions: [
      "Swap honey for pure maple syrup or apricot preserves for a classic fruit glaze.",
      "Use pineapple juice in place of orange juice for a nostalgic sweet-tangy glaze.",
    ],
    storage:
      "Keeps tightly wrapped in the fridge for 5 days; freeze leftover slices or ham bone for split-pea soup up to 2 months.",
    foodSafety:
      "Always check the butcher/package label: pre-cooked cured ham needs 60°C (140°F), while uncooked fresh/cured ham must reach 63°C (145°F).",
  },
  {
    slug: "roast-turkey-with-herb-butter",
    chapterId: "mains",
    title: "Roast Turkey with Herb Butter",
    countryLabel: "United Kingdom & United States",
    dishType: "Christmas centrepiece roast",
    traditionType: "Christmas Tradition",
    fromTableOf:
      "From the Christmas table of British and American festive dinners, where aromatic sage-and-thyme butter tucked under the skin keeps the breast tender while the skin turns mahogany crisp.",
    edition: "final",
    isPublished: true,
    image: "/christmas/recipe-roast-turkey.jpg",
    prepTime: "35 min",
    cookTime: "2 hr 45 min – 3 hr 15 min",
    totalTime: "4 hr (including resting)",
    servings: "8–10",
    internalTemp: "74°C (165°F) in both the thickest part of the breast and innermost thigh",
    intro:
      "A great roast turkey depends less on constant basting and more on two quiet techniques: rubbing seasoned herb butter directly beneath the breast skin and trusting an instant-read thermometer.",
    ingredients: [
      { metric: "5.5 kg", us: "12 lb", item: "Whole turkey, thawed completely if frozen, giblets removed" },
      { metric: "170 g", us: "3/4 cup (1.5 sticks)", item: "Unsalted butter, softened to room temperature" },
      { metric: "2 tbsp", us: "2 tbsp", item: "Fresh thyme, rosemary, and sage leaves, finely chopped" },
      { metric: "4 cloves", us: "4 cloves", item: "Garlic, finely grated" },
      { metric: "1", us: "1", item: "Lemon, zested and halved" },
      { metric: "15 g", us: "1 tbsp", item: "Fine sea salt (reduce to 1 tsp if turkey is pre-brined)" },
      { metric: "1 tsp", us: "1 tsp", item: "Freshly cracked black pepper" },
      { metric: "2", us: "2", item: "Large onions, quartered + 2 chopped carrots + 2 celery stalks" },
      { metric: "350 ml", us: "1.5 cups", item: "Low-sodium chicken or turkey stock" },
    ],
    instructions: [
      "Pat the turkey completely dry inside and out. Let stand 45 minutes at cool room temperature while preheating the oven to 175°C (350°F / Gas 4).",
      "Mash softened butter with chopped herbs, grated garlic, lemon zest, half the salt, and pepper.",
      "Gently slide fingers under the breast skin to loosen a pocket without tearing and spread two-thirds of the herb butter inside.",
      "Rub remaining butter outside, season with remaining salt, place halved lemon and half the onion inside the cavity, and tie legs loosely.",
      "Scatter remaining veg across a roasting tin, add stock, and place turkey breast-side up on a rack.",
      "Roast uncovered 2 hr 45 min – 3 hr 15 min (tent loosely with foil after 2 hours if browning fast) until breast and innermost thigh read 74°C (165°F).",
      "Transfer to a carving board, tent loosely with foil, and rest 35–40 minutes before carving.",
    ],
    substitutions: [
      "For a smaller 2.5–3 kg (6 lb) turkey crown, halve the butter and check temperature from 1 hr 30 min.",
      "Dairy-free: blend olive oil with the herbs and garlic.",
    ],
    storage:
      "Carve leftover meat within 2 hours of roasting and refrigerate in shallow covered containers for up to 3–4 days.",
    foodSafety:
      "Never wash raw turkey. Thaw frozen turkey in the fridge (24 hours per 2 kg). Cook unstuffed; thermometer must read 74°C (165°F).",
  },
  {
    slug: "garlic-butter-salmon",
    chapterId: "mains",
    title: "Garlic Butter Salmon",
    countryLabel: "Scandinavia",
    dishType: "Roasted festive fish centrepiece",
    traditionType: "International Festive Favourite",
    fromTableOf:
      "From Scandinavian winter tables—a whole side of salmon baked gently with dill, lemon, and warm garlic-herb butter in under twenty minutes.",
    edition: "final",
    isPublished: true,
    image: "/christmas/recipes/garlic-butter-salmon.jpg",
    prepTime: "10 min",
    cookTime: "16 min",
    totalTime: "26 min",
    servings: "6–8",
    internalTemp: "63°C (145°F) — flakes easily with a fork while staying moist inside",
    intro:
      "Whether as a pescatarian Christmas Eve main or a lighter alternative to meat, a side of salmon crowned with lemon wheels, fresh dill, and garlic butter looks dramatic and bakes in sixteen minutes.",
    ingredients: [
      { metric: "1.1 kg", us: "2.4 lb", item: "Whole side of skin-on salmon fillet, pin-boned" },
      { metric: "60 g", us: "1/4 cup", item: "Unsalted butter, melted" },
      { metric: "3 cloves", us: "3 cloves", item: "Garlic, finely minced" },
      { metric: "30 ml", us: "2 tbsp", item: "Fresh lemon juice + 1 lemon thinly sliced into wheels" },
      { metric: "3 tbsp", us: "3 tbsp", item: "Fresh dill & parsley, finely chopped" },
      { metric: "1 tsp", us: "1 tsp", item: "Flaky sea salt & 1/2 tsp cracked black pepper" },
    ],
    instructions: [
      "Preheat the oven to 190°C (375°F / Gas 5) and line a large baking tray with parchment paper.",
      "Lay the salmon skin-side down on the tray and pat dry with kitchen paper.",
      "Whisk melted butter, minced garlic, lemon juice, half the dill, salt, and pepper; pour evenly over the salmon.",
      "Arrange fresh lemon wheels neatly along the top.",
      "Bake for 14–18 minutes (depending on thickness) until the salmon reaches 63°C (145°F) at the thickest centre and flakes cleanly.",
      "Scatter with remaining fresh dill (and optional pomegranate or cranberries for festive colour) and serve warm.",
    ],
    substitutions: [
      "Works identically with 6 individual salmon fillets (bake 11–13 minutes).",
      "Replace dill with tarragon or thyme if preferred.",
    ],
    storage:
      "Store leftovers covered in the refrigerator for up to 2–3 days; delicious cold on rye bread with mustard-dill sauce.",
    foodSafety:
      "Keep raw salmon refrigerated at or below 4°C (40°F) and cook to 63°C (145°F) internal temperature.",
  },
  {
    slug: "beef-wellington",
    chapterId: "mains",
    title: "Beef Wellington",
    countryLabel: "United Kingdom",
    dishType: "Showstopper pastry roast",
    traditionType: "Christmas Tradition",
    fromTableOf:
      "From British celebratory tables—seared beef tenderloin wrapped in savoury mushroom duxelles, prosciutto, and flaky golden puff pastry.",
    edition: "final",
    isPublished: true,
    image: "/christmas/recipes/beef-wellington.jpg",
    prepTime: "55 min (+ chilling)",
    cookTime: "35 min",
    totalTime: "2 hr 30 min",
    servings: "6–8",
    internalTemp: "52–54°C (125–130°F) for medium-rare; 63°C (145°F) for medium",
    intro:
      "The secret to a crisp-bottomed Beef Wellington is driving every drop of moisture out of the mushroom duxelles, chilling the wrapped parcel twice, and using a probe thermometer.",
    ingredients: [
      { metric: "900 g", us: "2 lb", item: "Centre-cut beef fillet (tenderloin), trimmed & tied evenly" },
      { metric: "500 g", us: "1.1 lb", item: "Chestnut or cremini mushrooms, finely pulsed in food processor" },
      { metric: "8–10 slices", us: "8–10 slices", item: "Prosciutto or Parma ham" },
      { metric: "2 tbsp", us: "2 tbsp", item: "English or Dijon mustard" },
      { metric: "400 g", us: "14 oz", item: "All-butter puff pastry sheet, cold" },
      { metric: "30 g", us: "2 tbsp", item: "Butter + 1 tbsp neutral oil + 1 tsp fresh thyme leaves" },
      { metric: "2", us: "2", item: "Egg yolks beaten with 1 tbsp milk (egg wash)" },
    ],
    instructions: [
      "Season the beef well. Sear in hot oil in a heavy pan for 60 seconds per side until browned (still raw inside). Brush all over with mustard while warm and chill 20 minutes.",
      "Cook minced mushrooms in butter and thyme over medium-high heat for 10–12 minutes until completely dry and dark (no steam remaining); season and cool flat on a plate.",
      "Lay cling film on the counter, overlap prosciutto slices into a neat rectangle, and spread cool mushroom duxelles evenly across it.",
      "Set the chilled beef at the edge, roll tightly into a neat cylinder using the cling film, twist ends, and chill 30 minutes.",
      "Roll puff pastry into a rectangle large enough to enclose the beef. Unwrap the beef cylinder, wrap neatly in pastry, brush seams with egg wash, trim excess, and chill 20 minutes.",
      "Preheat oven to 200°C (400°F / Gas 6). Brush pastry all over with egg wash, score lightly with a back of a knife (without cutting through), and sprinkle flaky salt.",
      "Bake for 32–38 minutes until deep golden brown and a probe thermometer into the centre reads 52–54°C (125–130°F) for medium-rare. Rest 15 minutes before slicing thick.",
    ],
    substitutions: [
      "Use thin crêpes inside the prosciutto layer to absorb any extra mushroom moisture.",
      "Swap prosciutto for bresaola (cured beef) for pork-free guests.",
    ],
    storage:
      "Can be assembled wrapped in pastry up to 24 hours ahead and baked straight from the fridge (add 5 minutes). Refrigerate leftovers up to 3 days.",
    foodSafety:
      "Use a clean digital thermometer through one end into the exact centre; reheat leftovers thoroughly.",
  },
  {
    slug: "mushroom-wellington",
    chapterId: "mains",
    title: "Mushroom Wellington",
    countryLabel: "United Kingdom (Vegetarian)",
    dishType: "Vegetarian centrepiece roast",
    traditionType: "Christmas Tradition",
    fromTableOf:
      "From modern British Christmas tables—a deeply savoury vegetarian centrepiece of portobello mushrooms, roasted chestnuts, spinach, and thyme in golden pastry.",
    edition: "final",
    isPublished: true,
    image: "/christmas/recipes/beef-wellington.jpg",
    prepTime: "40 min (+ chill)",
    cookTime: "35 min",
    totalTime: "1 hr 45 min",
    servings: "6",
    intro:
      "Earthy, nutty, and rich with garlic and thyme, this vegetarian Wellington slices cleanly at the table and pairs seamlessly with roast potatoes, cranberry sauce, and vegetarian gravy.",
    ingredients: [
      { metric: "400 g", us: "14 oz", item: "Portobello or chestnut mushrooms, chopped" },
      { metric: "150 g", us: "1 cup", item: "Cooked peeled chestnuts, roughly chopped (or walnuts)" },
      { metric: "100 g", us: "3.5 oz", item: "Baby spinach, wilted and squeezed completely dry" },
      { metric: "1", us: "1", item: "Shallot, finely diced + 3 cloves garlic, minced" },
      { metric: "50 g", us: "1/2 cup", item: "Panko breadcrumbs + 1 tbsp soy sauce + 1 tbsp Dijon mustard" },
      { metric: "375 g", us: "13 oz", item: "All-butter (or vegan) puff pastry sheet" },
      { metric: "1", us: "1", item: "Beaten egg (or oat milk for vegan) for glazing" },
    ],
    instructions: [
      "Sauté shallot, garlic, and mushrooms in 2 tbsp olive oil with thyme over medium-high heat for 10–12 minutes until all mushroom liquid evaporates.",
      "Stir in soy sauce, mustard, chopped chestnuts, squeezed spinach, breadcrumbs, and black pepper. Cool completely.",
      "Shape the cooled filling into a compact log on the centre of the unrolled puff pastry sheet.",
      "Fold pastry neatly around the log, seal seams, score decorative lattice marks on top, and chill 20 minutes.",
      "Preheat oven to 200°C (400°F / Gas 6). Brush with egg wash or plant milk and bake 32–35 minutes until puffed and deeply golden.",
      "Rest 10 minutes before slicing with a serrated knife.",
    ],
    substitutions: [
      "Naturally vegan when made with plant-based puff pastry and brushed with oat milk.",
      "Add 60 g crumbled goats' cheese or Gruyère inside for extra richness.",
    ],
    storage:
      "Can be assembled 1 day ahead chilled; leftovers keep refrigerated for 3 days and re-crisp in a 180°C (350°F) oven.",
    foodSafety:
      "Ensure the mushroom filling is cooled completely before wrapping in cold pastry so the butter layers stay crisp.",
  },

  // ==========================================
  // CHAPTER 3: SIDE DISHES (7)
  // ==========================================
  {
    slug: "creamy-mashed-potatoes",
    chapterId: "sides",
    title: "Creamy Mashed Potatoes",
    countryLabel: "International",
    dishType: "Velvety classic side",
    traditionType: "International Festive Favourite",
    fromTableOf:
      "From winter holiday tables everywhere—floury potatoes steamed dry and folded with warm infused cream and generous salted butter.",
    edition: "final",
    isPublished: true,
    image: "/christmas/recipes/garlic-roasted-potatoes.jpg",
    prepTime: "15 min",
    cookTime: "20 min",
    totalTime: "35 min",
    servings: "6–8",
    intro:
      "Warming the butter and cream together before folding them into hot, steam-dried potatoes prevents gluey mash and produces cloud-light spoonfuls ready for gravy.",
    ingredients: [
      { metric: "1.5 kg", us: "3.3 lb", item: "Floury potatoes (Yukon Gold, Maris Piper, or Russet), peeled & halved" },
      { metric: "115 g", us: "1/2 cup (1 stick)", item: "Unsalted butter, cubed" },
      { metric: "240 ml", us: "1 cup", item: "Whole milk or double/heavy cream, warmed" },
      { metric: "2 cloves", us: "2 cloves", item: "Garlic, smashed (optional, steeped in warm cream)" },
      { metric: "1.5 tsp", us: "1.5 tsp", item: "Fine sea salt & 1/4 tsp white or black pepper" },
    ],
    instructions: [
      "Place potatoes in a large pot of cold salted water, bring to a simmer, and cook 16–20 minutes until completely tender when pierced with a knife.",
      "Meanwhile, heat the butter, milk/cream, and smashed garlic gently in a small pan until butter melts (remove garlic).",
      "Drain the potatoes thoroughly and return to the hot dry pot over low heat for 1 minute to evaporate excess steam.",
      "Press through a potato ricer or mash cleanly until lump-free.",
      "Fold in the warm butter-cream mixture gently with a wooden spoon until silky; season to taste and top with an extra pat of butter.",
    ],
    substitutions: [
      "Use olive oil and warm unsweetened oat milk for dairy-free mash.",
      "Stir in 2 tbsp chopped chives or roasted garlic.",
    ],
    storage:
      "Keeps refrigerated for 3 days; reheat slowly in a covered heatproof bowl over simmering water or in a covered baking dish with a splash of milk.",
    foodSafety:
      "Cool leftovers within 2 hours before sealing in the refrigerator; reheat piping hot to 74°C (165°F).",
  },
  {
    slug: "garlic-butter-roasted-potatoes",
    chapterId: "sides",
    title: "Garlic Butter Roasted Potatoes",
    countryLabel: "Europe",
    dishType: "Crisp roast side dish",
    traditionType: "International Festive Favourite",
    fromTableOf:
      "From the Christmas table of European winter feasts—parboiled for rough starchy edges, then roasted in bubbling butter, oil, and crushed garlic until glass-crisp outside and fluffy inside.",
    edition: "final",
    isPublished: true,
    image: "/christmas/recipes/garlic-roasted-potatoes.jpg",
    prepTime: "20 min",
    cookTime: "50 min",
    totalTime: "1 hr 10 min",
    servings: "6–8",
    intro:
      "Parboiling in salted water, shaking them in the dry colander to rough up the edges, and tipping into shimmering hot fat gives crisp golden potatoes every single time.",
    ingredients: [
      { metric: "1.5 kg", us: "3.3 lb", item: "Floury potatoes (Maris Piper, King Edward, or Yukon Gold), 5 cm chunks" },
      { metric: "60 g", us: "1/4 cup", item: "Unsalted butter" },
      { metric: "45 ml", us: "3 tbsp", item: "Neutral high-heat oil" },
      { metric: "6 cloves", us: "6 cloves", item: "Garlic, lightly crushed in their skins" },
      { metric: "4 sprigs", us: "4 sprigs", item: "Fresh rosemary or thyme" },
      { metric: "10 g", us: "1.5 tsp", item: "Fine salt for boiling water, plus flaky sea salt to finish" },
    ],
    instructions: [
      "Preheat the oven to 210°C (410°F / Gas 6.5) with a heavy roasting tray and oil inside for 10 minutes.",
      "Simmer potatoes in cold salted water 7–8 minutes until edges just soften. Drain, steam dry 2 minutes, and shake firmly in the colander.",
      "Pull out the hot tray, drop in the butter, tip in the potatoes in a single layer, and toss to coat.",
      "Roast 30 minutes undisturbed, turn, add garlic and herbs, and roast 18–22 minutes more until crisp and deep gold.",
      "Transfer to a warmed dish and scatter with flaky sea salt.",
    ],
    substitutions: [
      "Use all olive oil for vegan roasties, or duck/goose fat in place of oil and butter for traditional British roast potatoes.",
    ],
    storage:
      "Best straight from the oven; re-crisp leftovers on a dry tray at 210°C (410°F) for 10–12 minutes.",
    foodSafety:
      "Refrigerate leftover garlic-roasted potatoes within 2 hours and enjoy within 3 days.",
  },
  {
    slug: "green-bean-casserole",
    chapterId: "sides",
    title: "Green Bean Casserole",
    countryLabel: "United States",
    dishType: "Classic holiday bake",
    traditionType: "Christmas Tradition",
    fromTableOf:
      "From the Christmas table of American family dinners—remade completely from scratch with crisp-tender green beans, a velvety mushroom cream sauce, and golden frizzled shallots.",
    edition: "final",
    isPublished: true,
    image: "/christmas/recipes/green-bean-casserole.jpg",
    prepTime: "25 min",
    cookTime: "30 min",
    totalTime: "55 min",
    servings: "8",
    intro:
      "Making green bean casserole from scratch takes only one skillet and rewards you with bright green beans, roasted mushroom flavour, and crisp shallots on top.",
    ingredients: [
      { metric: "700 g", us: "1.5 lb", item: "Fresh green beans, trimmed and halved" },
      { metric: "300 g", us: "10.5 oz", item: "Cremini or chestnut mushrooms, finely sliced" },
      { metric: "45 g", us: "3 tbsp", item: "Unsalted butter" },
      { metric: "3 cloves", us: "3 cloves", item: "Garlic, minced" },
      { metric: "30 g", us: "1/4 cup", item: "All-purpose / plain flour" },
      { metric: "240 ml", us: "1 cup", item: "Vegetable or chicken stock" },
      { metric: "240 ml", us: "1 cup", item: "Double / heavy cream" },
      { metric: "1 tsp", us: "1 tsp", item: "Fresh thyme + 1/4 tsp freshly grated nutmeg" },
      { metric: "60 g", us: "1 cup", item: "Crispy fried onions or shallots" },
    ],
    instructions: [
      "Preheat oven to 190°C (375°F / Gas 5) and butter a 23 × 33 cm (9 × 13 in) baking dish.",
      "Blanch green beans in boiling salted water 4 minutes, shock in ice water, drain, and pat dry.",
      "Cook mushrooms in butter 7–8 minutes until browned. Add garlic, thyme, nutmeg, then flour and stir 1–2 minutes.",
      "Whisk in stock and cream slowly; simmer 4–5 minutes until glossy and thick. Season well.",
      "Fold in beans, transfer to dish, top with half the onions, and bake 20 minutes. Scatter remaining onions and bake 5 minutes more.",
    ],
    substitutions: [
      "Thicken with cornstarch slurry for gluten-free, or use frozen green beans thawed and dried.",
    ],
    storage:
      "Assemble beans and sauce 1 day ahead chilled; add onions just before baking. Leftovers keep 3 days refrigerated.",
    foodSafety:
      "Cool leftovers promptly within 2 hours and reheat to 74°C (165°F) throughout.",
  },
  {
    slug: "honey-glazed-carrots",
    chapterId: "sides",
    title: "Honey-Glazed Carrots",
    countryLabel: "United Kingdom",
    dishType: "Sweet-savoury roast veg",
    traditionType: "International Festive Favourite",
    fromTableOf:
      "From British winter roasts—tender carrots glossed in thyme-scented honey butter with bright lemon and cracked pepper.",
    edition: "final",
    isPublished: true,
    image: "/christmas/recipes/garlic-roasted-potatoes.jpg",
    prepTime: "10 min",
    cookTime: "25 min",
    totalTime: "35 min",
    servings: "6",
    intro:
      "Roasting or pan-glazing carrots concentrates their natural sweetness and adds jewel-like colour beside roast meats and pale mashed potatoes.",
    ingredients: [
      { metric: "800 g", us: "1.75 lb", item: "Chantenay or slender carrots, scrubbed & halved lengthwise" },
      { metric: "40 g", us: "3 tbsp", item: "Unsalted butter" },
      { metric: "40 g", us: "2 tbsp", item: "Runny honey (or maple syrup)" },
      { metric: "4 sprigs", us: "4 sprigs", item: "Fresh thyme + 1 tbsp fresh parsley, chopped" },
      { metric: "1 tbsp", us: "1 tbsp", item: "Fresh lemon juice + flaky salt & black pepper" },
    ],
    instructions: [
      "Preheat oven to 200°C (400°F / Gas 6). Toss carrots on a baking tray with melted butter, honey, thyme, salt, and pepper.",
      "Roast for 22–28 minutes, turning once, until tender when pierced and caramelised at the edges.",
      "Toss immediately with lemon juice and chopped parsley before plating.",
    ],
    substitutions: [
      "Use maple syrup and olive oil for a vegan glaze, or roast alongside parsnips.",
    ],
    storage:
      "Keeps refrigerated up to 3 days; reheat in a warm skillet or oven.",
    foodSafety:
      "Store cooled cooked vegetables chilled below 4°C (40°F) within 2 hours of serving.",
  },
  {
    slug: "christmas-stuffing",
    chapterId: "sides",
    title: "Christmas Stuffing",
    countryLabel: "United Kingdom & United States",
    dishType: "Baked sage-onion dressing",
    traditionType: "Christmas Tradition",
    fromTableOf:
      "From British and American Christmas tables—toasted sourdough cubes soaked in aromatic sage, celery, onion, butter, and warm stock, baked crisp on top in its own dish.",
    edition: "final",
    isPublished: true,
    image: "/christmas/recipes/green-bean-casserole.jpg",
    prepTime: "25 min",
    cookTime: "45 min",
    totalTime: "1 hr 10 min",
    servings: "8–10",
    internalTemp: "74°C (165°F) at the centre",
    intro:
      "Baking stuffing in a buttered dish rather than inside the bird guarantees crisp golden edges, soft herb-soaked centres, and effortless food safety.",
    ingredients: [
      { metric: "450 g", us: "1 lb", item: "Day-old sourdough or country white bread, cut into 2 cm cubes & toasted dry" },
      { metric: "85 g", us: "6 tbsp", item: "Unsalted butter" },
      { metric: "2", us: "2", item: "Large onions, finely diced + 3 stalks celery, diced" },
      { metric: "3 cloves", us: "3 cloves", item: "Garlic, minced + 2 tbsp fresh sage, thyme & parsley, chopped" },
      { metric: "600 ml", us: "2.5 cups", item: "Warm chicken or vegetable stock" },
      { metric: "2 large", us: "2 large", item: "Eggs, lightly beaten + 1 tsp salt & 1/2 tsp black pepper" },
    ],
    instructions: [
      "Preheat oven to 180°C (350°F / Gas 4) and butter a 23 × 33 cm baking dish.",
      "Melt butter in a large skillet over medium heat; sweat onions and celery 10–12 minutes until soft. Stir in garlic and herbs for 1 minute.",
      "Toss toasted bread cubes with the warm buttered vegetables in a large bowl.",
      "Whisk warm stock with beaten eggs, salt, and pepper; pour gradually over bread, tossing gently until moistened without turning mushy.",
      "Transfer to the dish, dot with extra butter, cover with foil, and bake 25 minutes. Uncover and bake 18–22 minutes until golden crisp and 74°C (165°F) inside.",
    ],
    substitutions: [
      "Fold in 80 g dried cranberries or sautéed chestnuts for festive texture.",
      "Omit eggs and use vegetable stock + olive oil for vegan dressing.",
    ],
    storage:
      "Keeps chilled 3–4 days; reheat covered at 180°C until steaming.",
    foodSafety:
      "Always bake egg-enriched stuffing to 74°C (165°F) in the centre and refrigerate leftovers within 2 hours.",
  },
  {
    slug: "creamed-spinach",
    chapterId: "sides",
    title: "Creamed Spinach",
    countryLabel: "United States",
    dishType: "Steakhouse-style festive greens",
    traditionType: "International Festive Favourite",
    fromTableOf:
      "From American steakhouse and holiday tables—tender spinach folded into a nutmeg-scented cream and Parmesan sauce.",
    edition: "final",
    isPublished: true,
    image: "/christmas/recipes/green-bean-casserole.jpg",
    prepTime: "15 min",
    cookTime: "15 min",
    totalTime: "30 min",
    servings: "6",
    intro:
      "Quick to make on the stovetop while the roast rests, rich creamed spinach brings deep green vibrancy and velvety comfort to any plate.",
    ingredients: [
      { metric: "600 g", us: "21 oz", item: "Fresh baby spinach (or 450 g frozen spinach, thawed & squeezed dry)" },
      { metric: "40 g", us: "3 tbsp", item: "Unsalted butter + 1 small shallot, finely chopped" },
      { metric: "2 cloves", us: "2 cloves", item: "Garlic, minced + 20 g (2.5 tbsp) plain flour" },
      { metric: "300 ml", us: "1.25 cups", item: "Whole milk or half-and-half + 60 ml heavy cream" },
      { metric: "45 g", us: "1/2 cup", item: "Freshly grated Parmesan + 1/4 tsp nutmeg + salt & pepper" },
    ],
    instructions: [
      "Wilt fresh spinach in batches in a dry pan over medium heat (2–3 minutes), drain in a colander, cool briefly, and squeeze out excess water cleanly. Roughly chop.",
      "Melt butter in the pan over medium heat; cook shallot 3 minutes, add garlic and flour, and stir 1 minute.",
      "Gradually whisk in milk and cream; simmer 4 minutes until thick and smooth.",
      "Stir in Parmesan, nutmeg, salt, pepper, and chopped spinach; heat through gently 2 minutes and serve warm.",
    ],
    substitutions: [
      "Substitute kale (stems removed, simmered 5 minutes) for heartier texture.",
    ],
    storage:
      "Refrigerate covered up to 3 days; warm slowly on the stovetop with a splash of milk.",
    foodSafety:
      "Cool dairy-based greens promptly and reheat to 74°C (165°F) before serving leftovers.",
  },
  {
    slug: "roasted-brussels-sprouts",
    chapterId: "sides",
    title: "Roasted Brussels Sprouts",
    countryLabel: "Belgium & Wider Europe",
    dishType: "Caramelised winter brassica",
    traditionType: "Christmas Tradition",
    fromTableOf:
      "From Belgium and Northern European winter tables—high-heat roasted halved sprouts caramelised crisp with balsamic glaze and toasted pecans.",
    edition: "final",
    isPublished: true,
    image: "/christmas/recipes/garlic-roasted-potatoes.jpg",
    prepTime: "15 min",
    cookTime: "24 min",
    totalTime: "39 min",
    servings: "6",
    intro:
      "Never boiled—roasting halved Brussels sprouts cut-side down in a hot oven transforms them into nutty, crispy-edged morsels finished with tart balsamic.",
    ingredients: [
      { metric: "700 g", us: "1.5 lb", item: "Fresh Brussels sprouts, trimmed and halved lengthwise" },
      { metric: "45 ml", us: "3 tbsp", item: "Extra-virgin olive oil" },
      { metric: "1 tsp", us: "1 tsp", item: "Fine sea salt & 1/2 tsp cracked black pepper" },
      { metric: "40 g", us: "1/3 cup", item: "Toasted pecans or hazelnuts, roughly chopped" },
      { metric: "1.5 tbsp", us: "1.5 tbsp", item: "Aged balsamic vinegar or balsamic glaze + optional dried cranberries" },
    ],
    instructions: [
      "Preheat the oven to 220°C (425°F / Gas 7) with a large baking sheet inside.",
      "Toss halved sprouts with olive oil, salt, and pepper so cut faces are coated.",
      "Tip onto the hot tray and flip cut-side down in a single layer (do not crowd).",
      "Roast 20–24 minutes until charred crisp at the edges and tender inside.",
      "Toss in a warm bowl with balsamic vinegar, toasted nuts, and dried cranberries.",
    ],
    substitutions: [
      "Add crispy diced pancetta or smoked bacon lardons before roasting for traditional British sprouts.",
    ],
    storage:
      "Best hot; leftovers keep 3 days chilled and re-crisp cleanly in an air fryer or hot skillet.",
    foodSafety:
      "Wash sprouts thoroughly before trimming and refrigerate leftovers within 2 hours.",
  },

  // ==========================================
  // CHAPTER 4: SAUCES & EXTRAS (4)
  // ==========================================
  {
    slug: "homemade-turkey-gravy",
    chapterId: "sauces",
    title: "Homemade Turkey Gravy",
    countryLabel: "United Kingdom & United States",
    dishType: "Rich roast pan gravy",
    traditionType: "Christmas Tradition",
    fromTableOf:
      "From British and American Christmas dinners—simmered right in the turkey roasting tin using browned vegetable drippings and warm stock.",
    edition: "final",
    isPublished: true,
    image: "/christmas/recipes/cranberry-sauce.jpg",
    prepTime: "10 min",
    cookTime: "15 min",
    totalTime: "25 min",
    servings: "8–10 (approx. 750 ml / 3 cups)",
    intro:
      "While the roast turkey rests for forty minutes, making silky pan gravy takes fifteen calm minutes and ties the whole plate together.",
    ingredients: [
      { metric: "60 ml", us: "1/4 cup", item: "Skimmed turkey pan fat (or unsalted butter)" },
      { metric: "45 g", us: "1/3 cup", item: "Plain / all-purpose flour" },
      { metric: "750 ml", us: "3 cups", item: "Warm turkey or chicken stock, plus strained pan juices" },
      { metric: "2 sprigs", us: "2 sprigs", item: "Fresh thyme or sage + 1 tsp soy sauce or Worcestershire (optional)" },
      { metric: "to taste", us: "to taste", item: "Fine salt & freshly cracked black pepper" },
    ],
    instructions: [
      "Pour all juices from the turkey roasting tin into a fat separator or jug; reserve 60 ml (1/4 cup) fat and add the defatted pan juices to your warm stock.",
      "Set the roasting tin (or a wide saucepan) over medium heat with the reserved fat. Whisk in flour and cook 2–3 minutes until golden nutty brown.",
      "Gradually ladle in the warm stock-and-pan-juice mixture while whisking constantly so no lumps form.",
      "Add thyme and simmer gently for 8–10 minutes until glossy and thick enough to coat the back of a spoon.",
      "Strain through a fine sieve into a warmed gravy boat, season with salt, pepper, and optional Worcestershire, and serve piping hot.",
    ],
    substitutions: [
      "For gluten-free gravy, thicken warm stock with 3 tbsp cornstarch mixed into cold water instead of flour.",
      "For vegetarian onion gravy, caramelise 2 sliced onions in butter before adding flour and rich vegetable stock.",
    ],
    storage:
      "Keeps chilled 3–4 days or frozen up to 3 months; reheat to a rolling boil before serving.",
    foodSafety:
      "Always bring reheated meat gravy to a full rolling boil (over 74°C / 165°F) for at least 1 minute before serving.",
  },
  {
    slug: "cranberry-sauce",
    chapterId: "sauces",
    title: "Cranberry Sauce",
    countryLabel: "North America & United Kingdom",
    dishType: "Essential festive condiment",
    traditionType: "Christmas Tradition",
    fromTableOf:
      "From the Christmas table of North American and British roasts—ruby berries burst gently in orange juice, zest, cinnamon, and sugar in just fifteen minutes.",
    edition: "final",
    isPublished: true,
    image: "/christmas/recipes/cranberry-sauce.jpg",
    prepTime: "5 min",
    cookTime: "15 min",
    totalTime: "20 min (plus cooling)",
    servings: "8–10 (approx. 450 ml / 2 cups)",
    intro:
      "Bright, tart, and gently spiced, homemade cranberry sauce cuts cleanly through rich roast meat, gravy, and brie—and tastes even better made two days in advance.",
    ingredients: [
      { metric: "340 g", us: "12 oz (3 cups)", item: "Fresh or frozen cranberries, rinsed" },
      { metric: "150 g", us: "3/4 cup", item: "Caster / granulated sugar" },
      { metric: "120 ml", us: "1/2 cup", item: "Freshly squeezed orange juice" },
      { metric: "120 ml", us: "1/2 cup", item: "Water" },
      { metric: "1 tbsp", us: "1 tbsp", item: "Finely grated orange zest" },
      { metric: "1 stick", us: "1 stick", item: "Cinnamon stick + 1 pinch sea salt" },
    ],
    instructions: [
      "Combine sugar, orange juice, water, cinnamon stick, and salt in a non-reactive stainless-steel saucepan over medium heat until dissolved.",
      "Add cranberries, bring to a gentle boil, then reduce to a steady simmer for 10–12 minutes until most berries pop.",
      "Remove from heat, discard the cinnamon stick, and stir in orange zest.",
      "Cool completely in a clean bowl or jar before serving or chilling.",
    ],
    substitutions: [
      "Replace half the water with pomegranate juice or use maple syrup in place of sugar.",
    ],
    storage:
      "Keeps covered in the fridge for 10–14 days or freezes for up to 3 months.",
    foodSafety:
      "Use a stainless-steel or enamelled pan (never bare aluminium) for acidic cranberries, and cool before sealing jars.",
  },
  {
    slug: "garlic-herb-butter",
    chapterId: "sauces",
    title: "Garlic Herb Butter",
    countryLabel: "Europe",
    dishType: "Compound finishing butter",
    traditionType: "International Festive Favourite",
    fromTableOf:
      "From European tables—a fragrant log of cultured butter whipped with roasted or minced garlic, parsley, chives, lemon, and flaky sea salt.",
    edition: "final",
    isPublished: true,
    image: "/christmas/recipes/garlic-roasted-potatoes.jpg",
    prepTime: "10 min (+ chill)",
    cookTime: "0 min",
    totalTime: "1 hr 10 min",
    servings: "1 log (approx. 240 g)",
    intro:
      "Made in ten minutes and chilled into a neat parchment log, compound garlic herb butter melts effortlessly over hot rolls, steaks, salmon, or steamed winter greens.",
    ingredients: [
      { metric: "225 g", us: "1 cup (2 sticks)", item: "Best-quality salted or unsalted butter, very soft" },
      { metric: "3 cloves", us: "3 cloves", item: "Garlic, finely grated (or 1 whole roasted garlic bulb, squeezed soft)" },
      { metric: "3 tbsp", us: "3 tbsp", item: "Fresh parsley, chives & thyme, finely chopped" },
      { metric: "1 tsp", us: "1 tsp", item: "Finely grated lemon zest" },
      { metric: "1/2 tsp", us: "1/2 tsp", item: "Flaky sea salt & 1/4 tsp black pepper" },
    ],
    instructions: [
      "Beat softened butter in a bowl with a wooden spoon or spatula until creamy.",
      "Fold in grated garlic, chopped herbs, lemon zest, sea salt, and black pepper until evenly speckled.",
      "Spoon onto a sheet of baking parchment, roll into a neat cylinder, twist ends like a sweet wrapper, and chill at least 1 hour until firm.",
      "Slice into medallions and set out alongside warm bread, fish, or roast vegetables.",
    ],
    substitutions: [
      "Swap herbs for chopped rosemary and cranberry zest for a sweet-savoury butter.",
    ],
    storage:
      "Keeps chilled 10 days or frozen wrapped tightly in foil for up to 3 months (slice straight from frozen).",
    foodSafety:
      "Always store fresh raw-garlic herb butter refrigerated below 4°C (40°F) rather than on the counter.",
  },
  {
    slug: "traditional-bread-sauce",
    chapterId: "sauces",
    title: "Traditional Bread Sauce",
    countryLabel: "United Kingdom",
    dishType: "Velvety clove-infused sauce",
    traditionType: "Christmas Tradition",
    fromTableOf:
      "From centuries-old British Christmas dinners—whole milk steeped gently with clove-studded onion, bay leaf, and nutmeg, thickened softly with fresh white breadcrumbs.",
    edition: "final",
    isPublished: true,
    image: "/christmas/recipes/cranberry-sauce.jpg",
    prepTime: "10 min (+ 30 min steep)",
    cookTime: "10 min",
    totalTime: "50 min",
    servings: "8",
    intro:
      "Warm, comforting, and delicately aromatic with cloves and nutmeg, traditional British bread sauce sits beside gravy and cranberry sauce on every classic Christmas plate.",
    ingredients: [
      { metric: "600 ml", us: "2.5 cups", item: "Whole milk" },
      { metric: "1", us: "1", item: "Medium onion, peeled & studded with 6 whole cloves" },
      { metric: "1", us: "1", item: "Bay leaf + 4 black peppercorns" },
      { metric: "110 g", us: "2 cups", item: "Fresh crustless white breadcrumbs" },
      { metric: "30 g", us: "2 tbsp", item: "Unsalted butter + 3 tbsp double/heavy cream" },
      { metric: "1/4 tsp", us: "1/4 tsp", item: "Freshly grated nutmeg + salt & white pepper" },
    ],
    instructions: [
      "Place milk, clove-studded onion, bay leaf, and peppercorns in a saucepan. Bring just to a simmer, turn off heat, cover, and steep for 30 minutes.",
      "Strain out the onion, cloves, bay leaf, and peppercorns cleanly.",
      "Stir breadcrumbs into the infused milk and warm gently over low heat for 4–5 minutes until thick and velvety.",
      "Beat in butter, cream, grated nutmeg, salt, and white pepper; serve warm in a jug.",
    ],
    substitutions: [
      "Use gluten-free white bread for fresh crumbs if needed.",
    ],
    storage:
      "Make up to 2 days ahead; loosen with a splash of milk when reheating gently.",
    foodSafety:
      "Cool dairy sauce promptly and reheat until steaming hot before serving.",
  },
];
