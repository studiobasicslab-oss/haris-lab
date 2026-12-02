import type { RecipeEntry } from "./recipes";

// Chapters 5-8 (24 complete recipes)
export const RECIPES_PART_2: RecipeEntry[] = [
  // ==========================================
  // CHAPTER 5: COOKIES & TREATS (7)
  // ==========================================
  {
    slug: "gingerbread-cookies",
    chapterId: "cookies",
    title: "Gingerbread Cookies",
    countryLabel: "Germany & Wider Europe",
    dishType: "Spiced cut-out Christmas biscuit",
    traditionType: "Christmas Tradition",
    fromTableOf:
      "From the Christmas markets and winter ovens of Germany and Northern Europe—warm molasses dough fragrant with ginger, cinnamon, cloves, and nutmeg.",
    edition: "final",
    isPublished: true,
    image: "/christmas/activities-gingerbread.jpg",
    prepTime: "25 min (+ 2 hr chill)",
    cookTime: "10 min",
    totalTime: "2 hr 45 min",
    servings: "24–28 cookies",
    intro:
      "Crisp around the edges yet softly spiced inside, this roll-out gingerbread dough holds sharp star, tree, and gingerbread-person silhouettes without spreading.",
    ingredients: [
      { metric: "380 g", us: "3 cups", item: "Plain / all-purpose flour" },
      { metric: "1 tsp", us: "1 tsp", item: "Baking soda (bicarbonate of soda) + 1/2 tsp fine salt" },
      { metric: "2 tsp", us: "2 tsp", item: "Ground ginger + 2 tsp ground cinnamon" },
      { metric: "1/2 tsp", us: "1/2 tsp", item: "Ground cloves + 1/4 tsp freshly grated nutmeg" },
      { metric: "115 g", us: "1/2 cup (1 stick)", item: "Unsalted butter, softened" },
      { metric: "135 g", us: "2/3 cup", item: "Dark brown sugar, packed" },
      { metric: "160 g", us: "1/2 cup", item: "Unsulphured molasses or black treacle" },
      { metric: "1 large", us: "1 large", item: "Egg, at room temperature + 1 tsp vanilla extract" },
    ],
    instructions: [
      "Whisk flour, baking soda, salt, ginger, cinnamon, cloves, and nutmeg in a medium bowl.",
      "Beat butter and dark brown sugar together 2 minutes until creamy; beat in molasses, egg, and vanilla.",
      "Add dry ingredients on low speed until a smooth dough forms. Divide into two discs, wrap, and chill at least 2 hours (or overnight).",
      "Preheat oven to 175°C (350°F / Gas 4) and line two baking sheets with parchment paper.",
      "Roll one chilled disc on lightly floured parchment to 5 mm (1/4 in) thickness, cut shapes, and transfer to trays spaced 3 cm apart.",
      "Bake 9–11 minutes (longer for crisper snaps, shorter for soft centres). Cool 5 minutes on tray before lifting to wire rack; pipe with royal icing once completely cold.",
    ],
    substitutions: [
      "Substitute golden syrup for half the molasses for a milder caramel spice.",
    ],
    storage:
      "Keeps crisp in an airtight biscuit tin for up to 3 weeks (un-iced dough also freezes up to 2 months).",
    foodSafety:
      "Bake thoroughly before gifting; avoid eating raw flour/egg dough.",
  },
  {
    slug: "sugar-cookies-with-royal-icing",
    chapterId: "cookies",
    title: "Sugar Cookies with Royal Icing",
    countryLabel: "United States",
    dishType: "Iced holiday cut-out cookies",
    traditionType: "Christmas Tradition",
    fromTableOf:
      "From American family cookie-decorating evenings—tender vanilla-almond butter cookies topped with smooth flood royal icing that sets firm for stacking.",
    edition: "final",
    isPublished: true,
    image: "/christmas/activities-gingerbread.jpg",
    prepTime: "30 min (+ chill & dry)",
    cookTime: "10 min",
    totalTime: "2 hr 30 min",
    servings: "24 cookies",
    intro:
      "Designed specifically for clean cookie-cutter shapes, this no-spread vanilla dough bakes pale gold with crisp edges and flat tops ideal for piping.",
    ingredients: [
      { metric: "360 g", us: "3 cups", item: "Plain / all-purpose flour + 1/2 tsp baking powder + 1/2 tsp salt" },
      { metric: "225 g", us: "1 cup (2 sticks)", item: "Unsalted butter, cool-soft" },
      { metric: "200 g", us: "1 cup", item: "Caster / granulated sugar" },
      { metric: "1 large", us: "1 large", item: "Egg + 2 tsp vanilla extract + 1/4 tsp almond extract (optional)" },
      { metric: "450 g", us: "3.5 cups", item: "Icing / powdered sugar (for royal icing)" },
      { metric: "3 tbsp + 60 ml", us: "3 tbsp + 1/4 cup", item: "Meringue powder + warm water (or 2 pasteurised egg whites)" },
    ],
    instructions: [
      "Beat butter and caster sugar 2 minutes until smooth (do not whip overly fluffy). Beat in egg, vanilla, and almond extract.",
      "Add flour, baking powder, and salt until dough gathers cleanly. Roll directly between two parchment sheets to 6 mm (1/4 in) and chill flat for 1 hour.",
      "Preheat oven to 175°C (350°F / Gas 4). Cut chilled shapes onto lined sheets and bake 9–11 minutes until edges barely hint pale gold. Cool completely.",
      "For icing, whisk meringue powder, warm water, and sifted icing sugar on medium 4 minutes until glossy peaks hold a ribbon trail for 15 seconds (thin with drops of water as needed).",
      "Pipe outlines and flood centres; allow icing to dry uncovered 4–6 hours before stacking.",
    ],
    substitutions: [
      "Swap almond extract for lemon zest for bright citrus sugar cookies.",
    ],
    storage:
      "Store iced cookies separated by parchment in an airtight tin for up to 2 weeks.",
    foodSafety:
      "Use meringue powder or pasteurised carton egg whites for royal icing that dries safely without baking.",
  },
  {
    slug: "chocolate-crinkle-cookies",
    chapterId: "cookies",
    title: "Chocolate Crinkle Cookies",
    countryLabel: "United States",
    dishType: "Fudgy snow-cracked cookies",
    traditionType: "Christmas Tradition",
    fromTableOf:
      "From American holiday cookie trays—rich brownie-like cocoa biscuits rolled thickly in icing sugar so they crack open like snow-dusted earth in the oven.",
    edition: "final",
    isPublished: true,
    image: "/christmas/activities-gingerbread.jpg",
    prepTime: "20 min (+ 2 hr chill)",
    cookTime: "11 min",
    totalTime: "2 hr 35 min",
    servings: "24 cookies",
    intro:
      "Intensely chocolatey with crisp sugar shells and brownie-soft centres, chocolate crinkle cookies need a thorough chill before rolling so the snowy powdered sugar stays bright white.",
    ingredients: [
      { metric: "60 g", us: "2/3 cup", item: "Unsweetened cocoa powder, sifted" },
      { metric: "200 g", us: "1 cup", item: "Caster / granulated sugar" },
      { metric: "60 ml", us: "1/4 cup", item: "Neutral oil (or melted cooled butter)" },
      { metric: "2 large", us: "2 large", item: "Eggs + 1 tsp vanilla extract" },
      { metric: "125 g", us: "1 cup", item: "Plain / all-purpose flour + 1 tsp baking powder + 1/4 tsp salt" },
      { metric: "70 g", us: "1/2 cup", item: "Icing / powdered sugar (for rolling)" },
    ],
    instructions: [
      "Whisk cocoa powder, caster sugar, oil, and vanilla together until glossy. Beat in eggs one at a time.",
      "Fold in flour, baking powder, and salt until a soft shiny batter forms. Cover and chill at least 2–3 hours until firm enough to scoop.",
      "Preheat oven to 175°C (350°F / Gas 4) and line two trays with parchment.",
      "Scoop 24 balls (1 tbsp each) and roll generously first in granulated sugar (optional, helps icing stick) then heavily in icing sugar.",
      "Bake 10–12 minutes until puffed and crinkled, with centres still soft. Cool on tray 5 minutes before transferring.",
    ],
    substitutions: [
      "Add 1/2 tsp espresso powder or 1/4 tsp peppermint extract for mocha or mint crinkles.",
    ],
    storage:
      "Keeps soft in an airtight container at room temperature for up to 1 week.",
    foodSafety:
      "Do not consume raw egg-and-flour batter; ensure centres are set.",
  },
  {
    slug: "classic-shortbread",
    chapterId: "cookies",
    title: "Classic Shortbread",
    countryLabel: "Scotland",
    dishType: "All-butter festive biscuit",
    traditionType: "Christmas Tradition",
    fromTableOf:
      "From the Christmas and Hogmanay table of Scotland—built strictly on the timeless 1:2:3 ratio of sugar, pure salted butter, and flour, with fine rice flour for a sandy melt-in-the-mouth crumb.",
    edition: "final",
    isPublished: true,
    image: "/christmas/activities-gingerbread.jpg",
    prepTime: "15 min (+ 30 min chill)",
    cookTime: "25–30 min",
    totalTime: "1 hr 15 min",
    servings: "16 fingers",
    intro:
      "True Scottish shortbread needs only four pantry ingredients and gentle heat. Slow baking keeps the fingers pale straw-gold with rich butter aroma.",
    ingredients: [
      { metric: "225 g", us: "1 cup (2 sticks)", item: "Best-quality salted butter, softened" },
      { metric: "110 g", us: "1/2 cup + 1 tbsp", item: "Caster / superfine sugar, plus extra for dusting" },
      { metric: "260 g", us: "2 cups", item: "Plain / all-purpose flour" },
      { metric: "60 g", us: "1/3 cup + 1 tbsp", item: "Fine rice flour (or cornstarch)" },
    ],
    instructions: [
      "Line a 20 cm (8 in) square baking tin with parchment paper.",
      "Beat softened butter and caster sugar 2 minutes until smooth without whipping excessive air.",
      "Fold in plain flour and rice flour gently until clumps form, then press evenly into the tin.",
      "Score into 16 fingers, prick each twice with a fork, and chill 30 minutes.",
      "Preheat oven to 160°C (325°F / Gas 3) and bake 25–30 minutes until pale straw-gold. Dust with sugar, re-score while warm, and cool completely in tin.",
    ],
    substitutions: [
      "Replace rice flour with 60 g cornstarch/cornflour, or fold in 1 tbsp finely chopped rosemary or orange zest.",
    ],
    storage:
      "Keeps crisp in an airtight biscuit tin for up to 3 weeks.",
    foodSafety:
      "Egg-free baked dough stores safely at cool room temperature away from moisture.",
  },
  {
    slug: "peppermint-chocolate-bark",
    chapterId: "cookies",
    title: "Peppermint Chocolate Bark",
    countryLabel: "United States",
    dishType: "No-bake layered sweet treat",
    traditionType: "Christmas Tradition",
    fromTableOf:
      "From American holiday candy tins—crisp dark chocolate layered with peppermint-scented white chocolate and crushed candy canes.",
    edition: "final",
    isPublished: true,
    image: "/christmas/activities-gingerbread.jpg",
    prepTime: "15 min (+ 1 hr set)",
    cookTime: "5 min",
    totalTime: "1 hr 20 min",
    servings: "24 shards",
    intro:
      "Takes fifteen minutes of active time, requires zero baking, and breaks into jewel-speckled red-and-white shards that make effortless edible gifts.",
    ingredients: [
      { metric: "300 g", us: "10.5 oz", item: "Good-quality dark chocolate (60–70%), finely chopped" },
      { metric: "300 g", us: "10.5 oz", item: "Good-quality white chocolate (cocoa butter), finely chopped" },
      { metric: "1/2 tsp", us: "1/2 tsp", item: "Pure peppermint extract (divided)" },
      { metric: "60 g", us: "1/2 cup", item: "Crushed peppermint candy canes (approx. 5–6 canes)" },
    ],
    instructions: [
      "Line a 23 × 33 cm baking tray smoothly with parchment paper.",
      "Melt dark chocolate gently in a heatproof bowl over barely simmering water (do not let steam touch chocolate); stir in 1/4 tsp peppermint extract.",
      "Spread dark chocolate into an even 5 mm rectangle and chill 20 minutes until just set (not rock-hard, so the layers bond).",
      "Melt white chocolate gently over warm water, stir in remaining 1/4 tsp peppermint extract, cool 2 minutes until lukewarm, and spread smoothly over the dark layer.",
      "Immediately press crushed candy canes evenly over the white chocolate. Let set at cool room temperature 1–2 hours before snapping into shards.",
    ],
    substitutions: [
      "Top with toasted pistachios, dried cranberries, and flaky sea salt instead of candy canes.",
    ],
    storage:
      "Store in a parchment-lined tin in a cool pantry (avoid damp fridges which make candy canes sticky) for up to 3 weeks.",
    foodSafety:
      "Keep dry utensils when melting chocolate so it does not seize.",
  },
  {
    slug: "cinnamon-stars-zimtsterne",
    chapterId: "cookies",
    title: "Cinnamon Stars (Zimtsterne)",
    countryLabel: "Germany",
    dishType: "Traditional Advent biscuit",
    traditionType: "Christmas Tradition",
    fromTableOf:
      "From the Christmas table of Germany and Switzerland, where spiced almond dough is topped with crisp snow-white meringue before baking—naturally wheat-free and deeply aromatic.",
    edition: "final",
    isPublished: true,
    image: "/christmas/activities-gingerbread.jpg",
    prepTime: "30 min (+ 1 hr chill)",
    cookTime: "12 min",
    totalTime: "1 hr 45 min",
    servings: "28–32 stars",
    intro:
      "Chewy almond-cinnamon dough crowned with a glossy white meringue glaze that stays snow-white in a gentle oven.",
    ingredients: [
      { metric: "300 g", us: "3 cups", item: "Ground almonds (almond meal)" },
      { metric: "250 g", us: "2 cups", item: "Icing / powdered sugar, sifted" },
      { metric: "3 large", us: "3 large", item: "Egg whites, at room temperature" },
      { metric: "2.5 tsp", us: "2.5 tsp", item: "Ground Ceylon cinnamon" },
      { metric: "1 tsp", us: "1 tsp", item: "Finely grated lemon zest + 1 pinch salt" },
    ],
    instructions: [
      "Whip egg whites and salt until frothy, gradually adding sifted icing sugar until stiff glossy peaks form.",
      "Reserve 80 ml (1/3 cup) meringue covered for glazing. Fold ground almonds, cinnamon, and lemon zest into the rest; chill 45–60 minutes.",
      "Preheat oven to 140°C (285°F / Gas 1). Roll dough between icing-sugar-dusted parchment to 7 mm thickness and cut 5 cm stars.",
      "Brush reserved meringue thinly over each star top and bake 11–13 minutes until meringue sets crisp white without browning.",
    ],
    substitutions: [
      "Swap half the almonds for ground hazelnuts, or use pasteurised carton egg whites.",
    ],
    storage:
      "Keeps in a parchment-lined biscuit tin at room temperature for up to 3 weeks.",
    foodSafety:
      "Use pasteurised egg whites if serving immunocompromised guests or young children; bake meringue until set dry.",
  },
  {
    slug: "christmas-fudge",
    chapterId: "cookies",
    title: "Christmas Fudge",
    countryLabel: "United Kingdom & United States",
    dishType: "Silky cut-square confectionery",
    traditionType: "Christmas Tradition",
    fromTableOf:
      "From British and American sweet tins—melt-in-the-mouth dark and milk chocolate fudge studded with cranberries, pistachios, and flaky sea salt.",
    edition: "final",
    isPublished: true,
    image: "/christmas/activities-gingerbread.jpg",
    prepTime: "10 min (+ 3 hr chill)",
    cookTime: "5 min",
    totalTime: "3 hr 15 min",
    servings: "36 squares",
    intro:
      "This reliable condensed-milk method skips sugar thermometers completely yet yields silky, sliceable chocolate fudge every time.",
    ingredients: [
      { metric: "400 g", us: "14 oz (1 tin)", item: "Sweetened condensed milk" },
      { metric: "350 g", us: "12 oz", item: "Dark chocolate (55–65%), finely chopped" },
      { metric: "100 g", us: "3.5 oz", item: "Milk chocolate, finely chopped" },
      { metric: "30 g", us: "2 tbsp", item: "Unsalted butter + 1 tsp vanilla extract + 1/4 tsp flaky salt" },
      { metric: "80 g", us: "1/2 cup", item: "Chopped pistachios & dried cranberries (optional)" },
    ],
    instructions: [
      "Line a 20 cm (8 in) square tin neatly with baking parchment.",
      "Combine condensed milk, chopped dark and milk chocolates, and butter in a heavy saucepan over very low heat.",
      "Stir gently and continuously for 4–5 minutes until melted, glossy, and smooth (do not boil).",
      "Remove from heat, stir in vanilla, salt, and half the pistachios/cranberries, then scrape smoothly into the lined tin.",
      "Scatter remaining pistachios and cranberries on top, press lightly, and chill 3 hours until firm before slicing into 36 squares.",
    ],
    substitutions: [
      "Use walnuts and stem ginger, or stir in 1/2 tsp orange extract for chocolate-orange fudge.",
    ],
    storage:
      "Store in an airtight container lined with wax paper in the fridge for up to 3 weeks.",
    foodSafety:
      "Store dairy-rich condensed-milk fudge refrigerated below 4°C (40°F) until gifting.",
  },

  // ==========================================
  // CHAPTER 6: CAKES & DESSERTS (7)
  // ==========================================
  {
    slug: "classic-christmas-fruit-cake",
    chapterId: "desserts",
    title: "Classic Christmas Fruit Cake",
    countryLabel: "United Kingdom",
    dishType: "Traditional spiced fruit cake",
    traditionType: "Christmas Tradition",
    fromTableOf:
      "From British Christmas celebrations—packed with tea- or citrus-soaked vine fruits, glacé cherries, almonds, warm mixed spice, and dark treacle.",
    edition: "final",
    isPublished: true,
    image: "/christmas/recipe-panettone.jpg",
    prepTime: "35 min (+ soak)",
    cookTime: "2 hr 15 min",
    totalTime: "3 hr (plus soaking)",
    servings: "16 slices",
    intro:
      "Moist, deeply spiced, and rich with plump citrus-soaked fruit rather than dry crumb, this classic bake tastes extraordinary straight away and improves every week in a tin.",
    ingredients: [
      { metric: "750 g", us: "4.5 cups", item: "Mixed vine fruits (raisins, sultanas, currants, chopped dried figs/apricots)" },
      { metric: "100 g", us: "1/2 cup", item: "Glacé cherries, halved & rinsed + 60 g candied citrus peel" },
      { metric: "180 ml", us: "3/4 cup", item: "Fresh orange juice + zest of 1 orange & 1 lemon (or spiced tea)" },
      { metric: "200 g", us: "7 oz", item: "Unsalted butter, softened + 200 g (1 cup) dark muscovado sugar" },
      { metric: "4 large", us: "4 large", item: "Eggs + 1 tbsp black treacle or molasses" },
      { metric: "225 g", us: "1.75 cups", item: "Plain flour + 50 g ground almonds + 2 tsp mixed spice + 1 tsp cinnamon" },
      { metric: "75 g", us: "1/2 cup", item: "Blanched almonds, roughly chopped" },
    ],
    instructions: [
      "Soak mixed dried fruits, peel, and cherries overnight (or simmer gently 5 minutes and cool 1 hour) in orange juice and citrus zest until plump.",
      "Preheat oven to 150°C (300°F / Gas 2). Double-line a deep 20 cm (8 in) round tin with baking parchment extending above the rim.",
      "Beat butter, dark muscovado sugar, and treacle until fluffy; beat in eggs one at a time with a spoonful of flour.",
      "Fold in flour, ground almonds, spices, soaked fruit (with any remaining juice), and chopped almonds until evenly combined.",
      "Spoon into tin, smooth top with a slight dip in the middle, and bake 2 hr 10–25 min until a skewer comes out clean (tent top with parchment after 90 min).",
      "Cool completely in the tin before unwrapping; enjoy plain or top with marzipan and royal icing.",
    ],
    substitutions: [
      "Soak fruits in warm Earl Grey tea, apple juice, or brandy/rum depending on household preference.",
    ],
    storage:
      "Wrap tightly in baking parchment and foil; keeps moist in an airtight tin for 2–3 months.",
    foodSafety:
      "Allow cake to cool completely before wrapping tightly so trapped steam does not encourage mould.",
  },
  {
    slug: "yule-log-buche-de-noel",
    chapterId: "desserts",
    title: "Yule Log (Bûche de Noël)",
    countryLabel: "France",
    dishType: "Rolled chocolate sponge cake",
    traditionType: "Christmas Tradition",
    fromTableOf:
      "From the Christmas Eve Réveillon table of France—feather-light cocoa sponge rolled around softly whipped cream and coated in rich dark chocolate bark ganache.",
    edition: "final",
    isPublished: true,
    image: "/christmas/recipe-buche-de-noel.jpg",
    prepTime: "45 min",
    cookTime: "12 min",
    totalTime: "1 hr 45 min",
    servings: "10–12",
    intro:
      "Rolling the cocoa sponge warm inside a sugar-dusted tea towel prevents cracks and makes this French holiday centrepiece easy to assemble.",
    ingredients: [
      { metric: "4 large", us: "4 large", item: "Eggs, separated" },
      { metric: "120 g", us: "1/2 cup + 2 tbsp", item: "Caster / granulated sugar, divided" },
      { metric: "45 g", us: "1/3 cup", item: "Plain flour + 35 g (1/3 cup) Dutch-process cocoa + 1 tsp vanilla" },
      { metric: "300 ml", us: "1.25 cups", item: "Cold heavy/double cream + 2 tbsp icing sugar (filling)" },
      { metric: "200 g", us: "7 oz", item: "Dark chocolate (60–70%), chopped + 200 ml hot cream + 15 g butter (ganache)" },
    ],
    instructions: [
      "Preheat oven to 190°C (375°F) and line a 25 × 38 cm tray. Whisk yolks with 80 g sugar & vanilla; whip whites with salt & 40 g sugar to stiff peaks.",
      "Fold whites, flour, and cocoa gently; spread in tray and bake 11–12 minutes. Turn onto a cocoa-dusted tea towel, peel parchment, and roll warm to cool.",
      "Pour hot cream over chopped chocolate and butter; stir smooth and let thicken 30–40 minutes.",
      "Whip filling cream; unroll sponge, spread cream, re-roll tightly, trim one angled end as a side branch, coat with bark-scored ganache, and dust icing sugar snow.",
    ],
    substitutions: [
      "Add 1/2 tsp espresso powder to the ganache or fill with mascarpone-raspberry cream.",
    ],
    storage:
      "Refrigerate covered up to 3 days; sit 15 minutes at room temperature before slicing.",
    foodSafety:
      "Because of fresh dairy cream filling, keep refrigerated at or below 4°C (40°F) until serving.",
  },
  {
    slug: "panettone",
    chapterId: "desserts",
    title: "Panettone",
    countryLabel: "Italy",
    dishType: "Christmas bread",
    traditionType: "Christmas Tradition",
    fromTableOf:
      "From the Christmas table of Milan and across Italy, where tall, golden, citrus-scented brioche bread rises slowly with candied peel and plump raisins.",
    edition: "final",
    isPublished: true,
    image: "/christmas/recipe-panettone.jpg",
    prepTime: "30 min (+ rising)",
    cookTime: "40 min",
    totalTime: "5 hr (mostly unattended)",
    servings: "1 tall loaf (10–12 slices)",
    intro:
      "A fragrant vanilla-and-citrus brioche bread studded with raisins and candied orange peel—slice vertically for dessert or toast thick slabs with salted butter for breakfast.",
    ingredients: [
      { metric: "420 g", us: "3.5 cups", item: "Strong white bread flour + 7 g (1 packet) instant dry yeast" },
      { metric: "120 ml", us: "1/2 cup", item: "Warm whole milk (38°C / 100°F) + 100 g (1/2 cup) caster sugar" },
      { metric: "3 large + 2 yolks", us: "3 large + 2 yolks", item: "Eggs + 150 g (2/3 cup) very soft butter + 25 g clear honey" },
      { metric: "1 tsp", us: "1 tsp", item: "Vanilla extract + zest of 1 orange & 1 lemon + 1/2 tsp salt" },
      { metric: "150 g + 80 g", us: "1 cup + 1/2 cup", item: "Soaked raisins & finely diced candied citrus peel" },
    ],
    instructions: [
      "Whisk warm milk, yeast, 1 tbsp sugar, and 60 g flour; rest 20 minutes until bubbly.",
      "Add remaining flour, sugar, whole eggs, yolks, honey, vanilla, citrus zest, and salt; knead 8 minutes until elastic.",
      "Work in softened butter 2 tbsp at a time until glossy (6–8 minutes). Fold in drained raisins and peel; rise 2 hours until doubled.",
      "Shape into a greased tall 15–18 cm paper panettone mould; rise 1.5–2 hours until domed. Snip a cross on top with a knob of butter.",
      "Bake at 180°C (350°F) for 38–42 minutes until deep golden and skewer comes clean (internal crumb 88°C / 190°F).",
    ],
    substitutions: [
      "Swap dried fruit for 180 g dark chocolate chips for Panettone al Cioccolato.",
    ],
    storage:
      "Wrap airtight once completely cold; keeps soft up to 5 days.",
    foodSafety:
      "Ensure enriched bread centre reaches at least 88°C (190°F) so eggs and milk bake fully.",
  },
  {
    slug: "stollen",
    chapterId: "desserts",
    title: "Stollen",
    countryLabel: "Germany",
    dishType: "Marzipan-filled Christmas bread",
    traditionType: "Christmas Tradition",
    fromTableOf:
      "From Dresden and winter bakeries across Germany—spiced butter yeast loaf folded around a log of almond marzipan and bathed in melted butter and snow-white icing sugar.",
    edition: "final",
    isPublished: true,
    image: "/christmas/recipes/stollen.jpg",
    prepTime: "35 min (+ rising)",
    cookTime: "45 min",
    totalTime: "4 hr",
    servings: "14–16 slices",
    intro:
      "Brushing warm Stollen directly out of the oven with melted butter and coating it generously in icing sugar locks in moisture and gives its signature snowy coat.",
    ingredients: [
      { metric: "450 g", us: "3.5 cups", item: "Strong bread flour + 7 g instant dry yeast" },
      { metric: "180 ml", us: "3/4 cup", item: "Warm whole milk + 75 g (1/3 cup) caster sugar" },
      { metric: "150 g", us: "2/3 cup", item: "Unsalted butter, softened (dough) + 60 g melted butter (for brushing)" },
      { metric: "1 large", us: "1 large", item: "Egg + 1 tsp vanilla + 1 tsp cardamom + 1/2 tsp nutmeg + 1/2 tsp salt" },
      { metric: "200 g", us: "1.25 cups", item: "Mixed raisins, candied peel & toasted slivered almonds" },
      { metric: "200 g", us: "7 oz", item: "Almond marzipan, rolled into a 22 cm log + 100 g icing sugar for coating" },
    ],
    instructions: [
      "Proof yeast in warm milk and 1 tbsp sugar for 10 minutes. Knead with flour, remaining sugar, 150 g butter, egg, vanilla, spices, and salt for 8 minutes until smooth.",
      "Knead in dried fruit, candied peel, and almonds. Cover and rise 1.5 hours until doubled.",
      "Press dough into a 25 × 30 cm oval. Lay the marzipan log just off-centre, fold the shorter side over, and tuck edges neatly.",
      "Rise 45 minutes on a lined tray; bake at 180°C (350°F) for 40–45 minutes until golden brown.",
      "While hot, brush generously with melted butter and dust thickly with sifted icing sugar (repeat once cooled).",
    ],
    substitutions: [
      "Omit marzipan if nut-free and increase spiced raisins and orange peel.",
    ],
    storage:
      "Wrap tightly in parchment and foil; keeps fresh and improves in flavour for up to 3 weeks.",
    foodSafety:
      "Bake until internal bread temperature reaches 88°C (190°F); cool thoroughly before wrapping tightly.",
  },
  {
    slug: "sticky-toffee-pudding",
    chapterId: "desserts",
    title: "Sticky Toffee Pudding",
    countryLabel: "United Kingdom",
    dishType: "Warm date sponge & caramel sauce",
    traditionType: "International Festive Favourite",
    fromTableOf:
      "From cosy British winter dining rooms—feather-soft steamed-feel date sponge smothered in bubbling dark-sugar butterscotch toffee sauce.",
    edition: "final",
    isPublished: true,
    image: "/christmas/recipe-buche-de-noel.jpg",
    prepTime: "20 min",
    cookTime: "35 min",
    totalTime: "55 min",
    servings: "8",
    intro:
      "A soothing alternative for guests who skip heavy fruit cake: deeply caramelised Medjool date sponge served warm with molten toffee sauce and cold pouring cream.",
    ingredients: [
      { metric: "200 g", us: "1.25 cups", item: "Pitted Medjool dates, finely chopped" },
      { metric: "240 ml", us: "1 cup", item: "Boiling water + 1 tsp baking soda" },
      { metric: "85 g", us: "6 tbsp", item: "Unsalted butter, softened + 150 g (3/4 cup) dark brown sugar" },
      { metric: "2 large", us: "2 large", item: "Eggs + 1 tsp vanilla + 1 tbsp black treacle" },
      { metric: "180 g", us: "1.5 cups", item: "Self-raising flour (or plain flour + 1.5 tsp baking powder)" },
      { metric: "115 g + 240 ml", us: "1/2 cup + 1 cup", item: "Butter + double/heavy cream + 175 g dark brown sugar (toffee sauce)" },
    ],
    instructions: [
      "Preheat oven to 180°C (350°F / Gas 4) and grease a 20 cm square baking dish.",
      "Pour boiling water over chopped dates and baking soda; soak 15 minutes then mash roughly with a fork.",
      "Beat 85 g butter and 150 g brown sugar until fluffy; add eggs, vanilla, and treacle. Fold in flour and date mixture.",
      "Bake 32–36 minutes until risen and springy.",
      "Meanwhile, simmer sauce butter, 175 g brown sugar, and cream for 4–5 minutes until glossy. Poke holes in warm pudding, pour half the sauce over, grill 2 minutes until bubbling, and serve with remaining sauce.",
    ],
    substitutions: [
      "Serve with vanilla bean ice cream or lightly whipped crème fraîche.",
    ],
    storage:
      "Keeps chilled 4 days; reheat portions with extra toffee sauce.",
    foodSafety:
      "Store leftovers containing fresh dairy cream sauce refrigerated below 4°C (40°F).",
  },
  {
    slug: "christmas-pavlova",
    chapterId: "desserts",
    title: "Christmas Pavlova",
    countryLabel: "Australia & New Zealand",
    dishType: "Crisp meringue celebration dessert",
    traditionType: "Christmas Tradition",
    fromTableOf:
      "From the Christmas table of Australia and New Zealand, where December brings summer fruit and a crackling meringue crown layered with pillowy cream, strawberries, kiwi, and passionfruit.",
    edition: "final",
    isPublished: true,
    image: "/christmas/recipes/christmas-pavlova.jpg",
    prepTime: "25 min",
    cookTime: "1 hr 15 min (+ cool)",
    totalTime: "3 hr",
    servings: "8–10",
    intro:
      "A crisp papery meringue shell that shatters softly under the spoon to reveal a cool marshmallow centre under whipped cream and jewel-bright fruit.",
    ingredients: [
      { metric: "4 large", us: "4 large", item: "Egg whites, at room temperature (completely yolk-free)" },
      { metric: "220 g", us: "1 cup + 2 tbsp", item: "Caster / superfine sugar" },
      { metric: "1 tbsp", us: "1 tbsp", item: "Cornstarch / cornflour + 1 tsp white vinegar + 1 tsp vanilla" },
      { metric: "350 ml", us: "1.5 cups", item: "Cold double / heavy whipping cream" },
      { metric: "350 g", us: "2.5 cups", item: "Strawberries, raspberries, kiwi slices & passionfruit pulp" },
    ],
    instructions: [
      "Preheat oven to 120°C (250°F / Gas 1/2) and line a tray with parchment marked with a 20 cm circle.",
      "Whip egg whites to soft peaks; add sugar 1 tbsp at a time until glossy and smooth with zero grit. Fold in cornstarch, vinegar, and vanilla.",
      "Mound inside the circle with high sides and a shallow crater; bake 1 hr 15 min, then cool inside the turned-off oven for 1.5 hours+.",
      "Just before serving, spoon over softly whipped cream and pile with fresh fruit.",
    ],
    substitutions: [
      "Top with winter pears, pomegranate, and toasted pistachios or use coconut cream.",
    ],
    storage:
      "Unfilled meringue keeps 2 days airtight; refrigerate assembled leftovers and eat within 24 hours.",
    foodSafety:
      "Keep whipped cream and washed berries chilled until assembly.",
  },
  {
    slug: "trifle",
    chapterId: "desserts",
    title: "Trifle",
    countryLabel: "United Kingdom",
    dishType: "Layered custard & berry trifle",
    traditionType: "Christmas Tradition",
    fromTableOf:
      "From traditional British Christmas buffets—tall glass bowls layered with berry-soaked sponge, vibrant raspberry jelly, thick vanilla custard, whipped cream, and toasted flaked almonds.",
    edition: "final",
    isPublished: true,
    image: "/christmas/recipes/christmas-pavlova.jpg",
    prepTime: "40 min (+ chill)",
    cookTime: "15 min",
    totalTime: "5 hr (chilling)",
    servings: "10–12",
    intro:
      "Cool, nostalgic, and made entirely the day before, trifle brings bright berry acidity and velvety vanilla custard after a rich savoury roast.",
    ingredients: [
      { metric: "250 g", us: "9 oz", item: "Madeira cake or sponge fingers, sliced" },
      { metric: "300 g", us: "2 cups", item: "Raspberries & strawberries + 120 ml orange or berry juice" },
      { metric: "500 ml", us: "2 cups", item: "Raspberry jelly (prepared per pack or gelatine + berry juice)" },
      { metric: "500 ml", us: "2 cups", item: "Thick vanilla egg custard (homemade or good-quality chilled)" },
      { metric: "350 ml", us: "1.5 cups", item: "Cold whipping cream + 2 tbsp icing sugar + 30 g toasted flaked almonds" },
    ],
    instructions: [
      "Arrange sliced sponge neatly in the base of a deep glass trifle bowl and drizzle with orange or berry juice (or sherry if desired).",
      "Scatter raspberries and sliced strawberries over the sponge, pour cooled liquid jelly over, and chill 3–4 hours until firmly set.",
      "Spoon thick cold vanilla custard evenly over the set jelly layer.",
      "Whip cream with icing sugar to soft peaks, swirl generously over custard, and scatter toasted flaked almonds and fresh berries on top.",
    ],
    substitutions: [
      "Use agar-agar with raspberry juice for a vegetarian/gelatine-free set jelly.",
    ],
    storage:
      "Best made 1 day ahead and kept refrigerated; enjoy within 2–3 days.",
    foodSafety:
      "Keep fresh dairy custard and whipped cream strictly refrigerated at or below 4°C (40°F).",
  },

  // ==========================================
  // CHAPTER 7: DRINKS & MOCKTAILS (5)
  // ==========================================
  {
    slug: "classic-hot-chocolate",
    chapterId: "drinks",
    title: "Classic Hot Chocolate",
    countryLabel: "International",
    dishType: "Velvety real-chocolate drink",
    traditionType: "International Festive Favourite",
    fromTableOf:
      "From winter cafés across Europe and North America—real dark chocolate melted slowly into steaming milk with a pinch of sea salt.",
    edition: "final",
    isPublished: true,
    image: "/christmas/activities-gingerbread.jpg",
    prepTime: "5 min",
    cookTime: "8 min",
    totalTime: "13 min",
    servings: "4 mugs",
    intro:
      "Made with real chopped dark chocolate rather than sugary powder, this cup tastes rich, glossy, and deeply comforting after a cold winter walk.",
    ingredients: [
      { metric: "720 ml", us: "3 cups", item: "Whole milk (or creamy barista oat milk)" },
      { metric: "120 ml", us: "1/2 cup", item: "Double/heavy cream (optional, for extra richness)" },
      { metric: "170 g", us: "6 oz", item: "Good dark chocolate (60–70%), finely chopped" },
      { metric: "2 tbsp", us: "2 tbsp", item: "Caster sugar or maple syrup + 1 tsp vanilla + pinch sea salt" },
    ],
    instructions: [
      "Warm milk, cream, sugar, and salt in a saucepan over medium heat until steaming around the edges (do not boil).",
      "Remove from heat, tip in finely chopped chocolate, let stand 1 minute, then whisk briskly until smooth and frothy.",
      "Return to low heat 1–2 minutes if needed, stir in vanilla, and ladle into warm mugs with whipped cream or marshmallows.",
    ],
    substitutions: [
      "Use barista oat milk and omit cream for a rich vegan hot chocolate.",
    ],
    storage:
      "Keep leftovers chilled up to 3 days and reheat gently while whisking.",
    foodSafety:
      "Never overheat milk above a gentle steam; cool leftovers promptly before chilling.",
  },
  {
    slug: "peppermint-hot-chocolate",
    chapterId: "drinks",
    title: "Peppermint Hot Chocolate",
    countryLabel: "North America",
    dishType: "Mint-chocolate winter warmer",
    traditionType: "Christmas Tradition",
    fromTableOf:
      "From North American holiday mugs—steaming dark hot chocolate infused with crisp peppermint, topped with whipped cream and crushed candy cane.",
    edition: "final",
    isPublished: true,
    image: "/christmas/activities-gingerbread.jpg",
    prepTime: "5 min",
    cookTime: "8 min",
    totalTime: "13 min",
    servings: "4 mugs",
    intro:
      "A single quarter-teaspoon of pure peppermint extract turns rich dark hot chocolate into an instant Christmas movie-night treat.",
    ingredients: [
      { metric: "720 ml", us: "3 cups", item: "Whole milk" },
      { metric: "170 g", us: "6 oz", item: "Dark chocolate (60–70%), finely chopped" },
      { metric: "2 tbsp", us: "2 tbsp", item: "Sugar + 1 tbsp unsweetened cocoa powder" },
      { metric: "1/4–1/2 tsp", us: "1/4–1/2 tsp", item: "Pure peppermint extract (start small & taste)" },
      { metric: "4", us: "4", item: "Mini candy canes & whipped cream, for topping" },
    ],
    instructions: [
      "Whisk milk, cocoa powder, and sugar over medium heat until steaming.",
      "Whisk in chopped dark chocolate until completely velvety, then stir in peppermint extract drop by drop to taste.",
      "Pour into warm mugs, swirl with whipped cream, and sprinkle crushed candy cane on top.",
    ],
    substitutions: [
      "Stir a whole candy cane directly into hot chocolate instead of peppermint extract.",
    ],
    storage:
      "Refrigerate leftovers up to 3 days and warm gently.",
    foodSafety:
      "Cool hot milk beverages before sealing in the refrigerator.",
  },
  {
    slug: "cranberry-orange-mocktail",
    chapterId: "drinks",
    title: "Cranberry-Orange Mocktail",
    countryLabel: "Modern Festive Table",
    dishType: "Sparkling zero-proof spritz",
    traditionType: "International Festive Favourite",
    fromTableOf:
      "From modern alcohol-free festive hosts—tart pure cranberry juice, fresh blood orange, rosemary syrup, and crisp sparkling water.",
    edition: "final",
    isPublished: true,
    image: "/christmas/recipes/cranberry-sauce.jpg",
    prepTime: "10 min",
    cookTime: "5 min",
    totalTime: "15 min",
    servings: "6 glasses",
    intro:
      "Bright ruby in cut glass with a fragrant sprig of rosemary, this crisp spritz feels celebratory without relying on heavy sugar or alcohol.",
    ingredients: [
      { metric: "480 ml", us: "2 cups", item: "Chilled 100% cranberry juice (or cranberry-pomegranate)" },
      { metric: "240 ml", us: "1 cup", item: "Freshly squeezed orange juice" },
      { metric: "60 ml", us: "1/4 cup", item: "Honey or rosemary simple syrup (2 tbsp sugar + 2 tbsp water + 1 rosemary sprig simmered)" },
      { metric: "480 ml", us: "2 cups", item: "Chilled sparkling water or ginger ale" },
      { metric: "garnish", us: "garnish", item: "Fresh cranberries, orange slices & rosemary sprigs" },
    ],
    instructions: [
      "Stir chilled cranberry juice, orange juice, and rosemary syrup together in a glass pitcher.",
      "Fill six glasses with ice, pour juice base two-thirds full, and top up gently with cold sparkling water.",
      "Garnish each glass with fresh cranberries, an orange wheel, and a rosemary sprig.",
    ],
    substitutions: [
      "Top with ginger beer for a spicy cranberry mule.",
    ],
    storage:
      "Mix the juice base up to 2 days ahead chilled; add sparkling water only when serving.",
    foodSafety:
      "Rinse fresh citrus peel, berries, and rosemary sprigs well before garnishing drinks.",
  },
  {
    slug: "spiced-apple-cider",
    chapterId: "drinks",
    title: "Spiced Apple Cider",
    countryLabel: "Northern Europe & North America",
    dishType: "Warm non-alcoholic festive drink",
    traditionType: "International Festive Favourite",
    fromTableOf:
      "From winter markets and Christmas kitchens across Europe and North America—fresh cloudy apple juice infused gently with cinnamon, cloves, star anise, and orange.",
    edition: "final",
    isPublished: true,
    image: "/christmas/activities-gingerbread.jpg",
    prepTime: "10 min",
    cookTime: "25 min",
    totalTime: "35 min",
    servings: "6–8 mugs",
    intro:
      "Simmering cloudy pressed apple juice with whole winter spices scents the entire house in minutes—just keep the pot below a hard boil.",
    ingredients: [
      { metric: "1.5 L", us: "6 cups", item: "Unfiltered cloudy apple juice (non-alcoholic)" },
      { metric: "1 + 1", us: "1 + 1", item: "Large orange & crisp red apple, thinly sliced" },
      { metric: "3 sticks", us: "3 sticks", item: "Cinnamon sticks + 3 star anise + 6 whole cloves" },
      { metric: "3 slices", us: "3 slices", item: "Fresh ginger + 2 tbsp pure maple syrup" },
    ],
    instructions: [
      "Pour apple juice into a heavy pot over medium heat with sliced orange, apple, cinnamon, star anise, cloves, ginger, and maple syrup.",
      "Bring just to the barest simmer, drop heat to low, cover partially, and steep 20–25 minutes without boiling.",
      "Strain into warm mugs and garnish with cinnamon sticks and fresh apple slices.",
    ],
    substitutions: [
      "Replace 250 ml apple juice with cranberry juice for ruby spiced cider.",
    ],
    storage:
      "Remove whole cloves before storing; refrigerate up to 5 days and reheat gently.",
    foodSafety:
      "Wash citrus peel cleanly before steeping; cool before refrigerating.",
  },
  {
    slug: "eggnog-inspired-vanilla-mocktail",
    chapterId: "drinks",
    title: "Eggnog-Inspired Vanilla Mocktail",
    countryLabel: "United Kingdom & North America",
    dishType: "Cooked custard spice drink",
    traditionType: "Christmas Tradition",
    fromTableOf:
      "From British posset and American holiday eggnog traditions—a safely cooked, alcohol-free vanilla-nutmeg cream drink served chilled or warm.",
    edition: "final",
    isPublished: true,
    image: "/christmas/activities-gingerbread.jpg",
    prepTime: "10 min",
    cookTime: "10 min (+ chill)",
    totalTime: "2 hr 20 min",
    servings: "6 small glasses",
    internalTemp: "71°C (160°F) cooked custard base for complete egg safety",
    intro:
      "Because this custard base is gently cooked to 71°C (160°F) rather than served raw, everyone at the table can enjoy velvety nutmeg-vanilla richness safely.",
    ingredients: [
      { metric: "480 ml", us: "2 cups", item: "Whole milk + 240 ml (1 cup) double/heavy cream" },
      { metric: "4 large", us: "4 large", item: "Egg yolks + 80 g (1/3 cup + 1 tbsp) caster sugar" },
      { metric: "1.5 tsp", us: "1.5 tsp", item: "Pure vanilla bean paste or extract" },
      { metric: "1/2 tsp", us: "1/2 tsp", item: "Freshly grated nutmeg + 1/4 tsp cinnamon + pinch salt" },
    ],
    instructions: [
      "Whisk egg yolks and sugar together in a heatproof bowl until pale.",
      "Warm milk, cream, cinnamon, half the nutmeg, and salt in a saucepan until just steaming.",
      "Slowly ladle half the hot milk into yolks while whisking continuously, then pour back into the saucepan.",
      "Cook over low heat, stirring constantly with a wooden spoon, until thickened slightly and thermometer reaches 71°C (160°F) — do not boil.",
      "Strain through a fine sieve, stir in vanilla, chill thoroughly 2 hours, and serve dusted with freshly grated nutmeg.",
    ],
    substitutions: [
      "Make egg-free using cornstarch-thickened oat cream, maple syrup, vanilla, and nutmeg.",
    ],
    storage:
      "Keep chilled in a covered bottle in the fridge for up to 3 days.",
    foodSafety:
      "Cook egg yolks gently to 71°C (160°F) and chill rapidly in the refrigerator below 4°C (40°F).",
  },

  // ==========================================
  // CHAPTER 8: BREAKFAST & BRUNCH (5)
  // ==========================================
  {
    slug: "cinnamon-rolls",
    chapterId: "breakfast",
    title: "Cinnamon Rolls",
    countryLabel: "Scandinavia & North America",
    dishType: "Christmas morning bake",
    traditionType: "Christmas Tradition",
    fromTableOf:
      "From the Christmas morning table of Scandinavian baking traditions and American holiday brunches—tender cardamom-kissed spirals glazed warm from the oven.",
    edition: "final",
    isPublished: true,
    image: "/christmas/recipe-panettone.jpg",
    prepTime: "30 min (+ rise)",
    cookTime: "24 min",
    totalTime: "2 hr 30 min (or overnight chill)",
    servings: "12 rolls",
    intro:
      "Soft, pillowy, and fragrant with cinnamon and brown sugar, these rolls can be shaped on Christmas Eve, chilled overnight, and baked fresh as everyone wakes up.",
    ingredients: [
      { metric: "480 g", us: "4 cups", item: "Plain / all-purpose flour + 7 g instant dry yeast" },
      { metric: "240 ml", us: "1 cup", item: "Warm whole milk (40°C / 105°F) + 60 g caster sugar" },
      { metric: "75 g", us: "1/3 cup", item: "Melted butter (dough) + 1 large egg + 1/2 tsp salt" },
      { metric: "75 g + 150 g", us: "1/3 cup + 3/4 cup", item: "Soft butter + dark brown sugar + 2 tbsp cinnamon + 1/4 tsp cardamom" },
      { metric: "120 g", us: "1 cup", item: "Icing sugar + 2 tbsp milk + 1/2 tsp vanilla (or 60 g cream cheese glaze)" },
    ],
    instructions: [
      "Proof yeast in warm milk and 1 tbsp sugar 10 minutes. Knead with flour, remaining sugar, melted butter, egg, and salt 7 minutes; rise 1 hour.",
      "Roll into a 30 × 45 cm rectangle, spread soft filling butter, and scatter brown sugar, cinnamon, and cardamom.",
      "Roll tightly into a log, slice 12 rolls, and arrange in a buttered 23 × 33 cm dish. Proof 40 minutes (or chill overnight, then bring to room temp 40 minutes).",
      "Bake at 180°C (350°F) for 22–26 minutes until golden; spread glaze over warm rolls.",
    ],
    substitutions: [
      "Use oat milk and vegan butter for dairy-free, or add chopped pecans to the swirl.",
    ],
    storage:
      "Keep covered 2 days at room temp (or 4 days chilled if glazed with cream cheese).",
    foodSafety:
      "Refrigerate leftovers containing cream cheese icing within 2 hours.",
  },
  {
    slug: "french-toast-casserole",
    chapterId: "breakfast",
    title: "French Toast Casserole",
    countryLabel: "United States",
    dishType: "Make-ahead baked brunch",
    traditionType: "Christmas Tradition",
    fromTableOf:
      "From American Christmas mornings—cubed brioche soaked overnight in cinnamon-vanilla egg custard and baked beneath a crisp brown-sugar pecan streusel.",
    edition: "final",
    isPublished: true,
    image: "/christmas/recipe-panettone.jpg",
    prepTime: "20 min (+ overnight soak)",
    cookTime: "45 min",
    totalTime: "1 hr 15 min (+ soak)",
    servings: "8–10",
    internalTemp: "71°C (160°F) custard centre set",
    intro:
      "Assemble this on Christmas Eve in ten minutes, slide it into the fridge overnight, and wake up to zero morning prep—just bake and pour warm maple syrup.",
    ingredients: [
      { metric: "450 g", us: "1 lb", item: "Stale brioche, challah, or Panettone loaf, cut into 3 cm cubes" },
      { metric: "6 large", us: "6 large", item: "Eggs + 480 ml (2 cups) whole milk + 120 ml (1/2 cup) cream" },
      { metric: "80 g", us: "1/3 cup", item: "Brown sugar + 1 tbsp vanilla + 1.5 tsp cinnamon + 1/4 tsp nutmeg" },
      { metric: "50 g + 60 g", us: "1/3 cup + 1/2 cup", item: "Flour + brown sugar + 55 g cold butter + 50 g pecans (streusel)" },
    ],
    instructions: [
      "Butter a 23 × 33 cm baking dish and pack bread cubes evenly inside.",
      "Whisk eggs, milk, cream, 80 g brown sugar, vanilla, cinnamon, nutmeg, and pinch salt; pour slowly over bread so every piece absorbs custard. Cover and chill overnight (or 2 hours).",
      "Rub streusel flour, brown sugar, and cold butter together into coarse crumbs; stir in pecans (keep streusel chilled).",
      "Preheat oven to 175°C (350°F). Scatter streusel over the soaked bread and bake uncovered 42–48 minutes until puffed, golden, and custard reaches 71°C (160°F).",
      "Rest 10 minutes and serve with berries and warm maple syrup.",
    ],
    substitutions: [
      "Use leftover slices of Panettone for an extra-fragrant citrus French toast bake.",
    ],
    storage:
      "Refrigerate leftovers covered up to 3 days and reheat in a warm oven.",
    foodSafety:
      "Keep overnight egg-soaked bread refrigerated below 4°C (40°F) until baking; bake until custard is fully set.",
  },
  {
    slug: "christmas-morning-pancakes-with-berries",
    chapterId: "breakfast",
    title: "Christmas Morning Pancakes with Berries",
    countryLabel: "International",
    dishType: "Fluffy buttermilk berry stack",
    traditionType: "International Festive Favourite",
    fromTableOf:
      "From family breakfast tables around the world—tall, golden buttermilk pancakes crowned with warm spiced berries, dusted icing sugar, and maple syrup.",
    edition: "final",
    isPublished: true,
    image: "/christmas/activities-gingerbread.jpg",
    prepTime: "15 min",
    cookTime: "15 min",
    totalTime: "30 min",
    servings: "12 pancakes (4–6 guests)",
    intro:
      "A pinch of nutmeg and lemon zest in fluffy buttermilk batter pairs effortlessly with tart winter berries and warm maple syrup.",
    ingredients: [
      { metric: "240 g", us: "2 cups", item: "Plain flour + 2 tbsp caster sugar + 2 tsp baking powder + 1/2 tsp baking soda" },
      { metric: "1/2 tsp", us: "1/2 tsp", item: "Fine salt + 1/4 tsp nutmeg + zest of 1/2 lemon" },
      { metric: "420 ml", us: "1.75 cups", item: "Buttermilk (or milk + 1 tbsp lemon juice rested 5 min)" },
      { metric: "2 large", us: "2 large", item: "Eggs + 45 g (3 tbsp) melted cooled butter + 1 tsp vanilla" },
      { metric: "250 g", us: "2 cups", item: "Fresh strawberries, blueberries & raspberries + maple syrup" },
    ],
    instructions: [
      "Whisk dry ingredients and lemon zest in a large bowl.",
      "Whisk buttermilk, eggs, melted butter, and vanilla in a jug, then pour into dry ingredients and fold lightly until just combined (tiny lumps are good).",
      "Heat a lightly buttered griddle or skillet over medium heat. Pour 60 ml (1/4 cup) batter per pancake and cook 2 minutes until bubbles pop on top, then flip for 1–2 minutes until golden.",
      "Stack warm onto plates, pile with mixed berries, dust lightly with icing sugar, and pour warm maple syrup.",
    ],
    substitutions: [
      "Swap buttermilk for yoghurt thinned with milk, or add dark chocolate chips.",
    ],
    storage:
      "Freeze cooled pancakes between parchment squares up to 2 months and reheat in a toaster.",
    foodSafety:
      "Wash fresh berries thoroughly right before plating.",
  },
  {
    slug: "breakfast-casserole",
    chapterId: "breakfast",
    title: "Breakfast Casserole",
    countryLabel: "United States",
    dishType: "Savoury egg & cheese bake",
    traditionType: "Christmas Tradition",
    fromTableOf:
      "From American Christmas mornings—a comforting savoury bake of seasoned sausage (or mushrooms), sourdough cubes, sharp Cheddar, and herb egg custard.",
    edition: "final",
    isPublished: true,
    image: "/christmas/recipes/green-bean-casserole.jpg",
    prepTime: "20 min (+ chill)",
    cookTime: "45 min",
    totalTime: "1 hr 15 min",
    servings: "8–10",
    internalTemp: "71°C (160°F) at the centre",
    intro:
      "For everyone who craves a savoury breakfast before an evening feast, this hearty make-ahead casserole bakes golden and bubbly while coffee brews.",
    ingredients: [
      { metric: "400 g", us: "14 oz", item: "Breakfast sausage meat (or chopped sautéed mushrooms & spinach for vegetarian)" },
      { metric: "300 g", us: "6 cups", item: "Day-old country bread or sourdough cubes" },
      { metric: "200 g", us: "2 cups", item: "Sharp Cheddar cheese, grated" },
      { metric: "8 large", us: "8 large", item: "Eggs + 480 ml (2 cups) whole milk" },
      { metric: "1 tsp", us: "1 tsp", item: "Dijon mustard + 1 tsp dried sage or chives + salt & pepper" },
    ],
    instructions: [
      "Brown sausage meat (or sauté mushrooms & onions) in a skillet until cooked through; drain excess fat and cool slightly.",
      "Spread bread cubes in a buttered 23 × 33 cm dish; scatter cooked sausage and three-quarters of the Cheddar evenly.",
      "Whisk eggs, milk, mustard, herbs, salt, and pepper; pour evenly over the dish. Chill covered overnight or 1 hour.",
      "Preheat oven to 175°C (350°F). Top with remaining Cheddar and bake uncovered 42–48 minutes until golden and centre reaches 71°C (160°F). Rest 10 minutes before slicing.",
    ],
    substitutions: [
      "Use roasted diced sweet potatoes instead of bread cubes for a gluten-free brunch.",
    ],
    storage:
      "Refrigerate leftovers up to 3 days and reheat squares piping hot.",
    foodSafety:
      "Always cook pork/poultry sausage fully before chilling overnight in raw egg mixture, and bake finished casserole to 71°C (160°F).",
  },
  {
    slug: "christmas-waffles",
    chapterId: "breakfast",
    title: "Christmas Waffles",
    countryLabel: "Belgium & International",
    dishType: "Crisp spiced Belgian waffles",
    traditionType: "International Festive Favourite",
    fromTableOf:
      "From Belgian winter mornings—crisp-edged, deeply pocketed waffles scented with cinnamon and vanilla, topped with whipped cream and warm berry compote.",
    edition: "final",
    isPublished: true,
    image: "/christmas/activities-gingerbread.jpg",
    prepTime: "15 min",
    cookTime: "20 min",
    totalTime: "35 min",
    servings: "8 waffles",
    intro:
      "Separating the eggs and folding in whipped whites gives golden waffles with audible crispness outside and feather-light pockets ready for syrup.",
    ingredients: [
      { metric: "250 g", us: "2 cups", item: "Plain flour + 2 tbsp sugar + 1 tbsp baking powder" },
      { metric: "1/2 tsp", us: "1/2 tsp", item: "Ground cinnamon + 1/4 tsp salt" },
      { metric: "420 ml", us: "1.75 cups", item: "Whole milk + 115 g (1/2 cup) melted cooled butter" },
      { metric: "2 large", us: "2 large", item: "Eggs, separated + 1.5 tsp vanilla extract" },
      { metric: "topping", us: "topping", item: "Fresh cranberries or berries, icing sugar & warm maple syrup" },
    ],
    instructions: [
      "Whisk flour, sugar, baking powder, cinnamon, and salt in a large bowl.",
      "Whisk egg yolks, milk, melted butter, and vanilla together; stir into dry ingredients until smooth.",
      "In a clean bowl, beat egg whites to soft peaks and fold gently into the waffle batter.",
      "Preheat waffle iron and brush lightly with butter. Cook ladles of batter 4–5 minutes until steaming stops and waffles are crisp deep gold.",
      "Serve immediately with warm berry compote, whipped cream, and icing sugar snow.",
    ],
    substitutions: [
      "Add 1/2 tsp ground cardamom or crushed pearl sugar for Liège-style pockets.",
    ],
    storage:
      "Freeze cooked waffles airtight and crisp directly in a toaster.",
    foodSafety:
      "Serve crisp straight from the iron or keep warm briefly on a wire rack in a 100°C (210°F) oven.",
  },
];
