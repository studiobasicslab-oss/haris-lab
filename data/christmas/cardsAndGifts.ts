export interface PrintableCard {
  id: string;
  title: string;
  style: "Classic" | "Minimalist" | "Illustrated";
  tagline: string;
  frontHeadline: string;
  frontSubline: string;
  insideGreeting: string;
  palette: "red" | "green" | "cream";
  pdfHref: string;
}

export interface WishMessage {
  id: string;
  category: "Family" | "Friends" | "Colleagues" | "Funny";
  text: string;
}

export interface GiftIdea {
  id: string;
  title: string;
  recipient: "her" | "him" | "parents" | "friends";
  recipientLabel: string;
  budgetTier: "under-500" | "under-1000" | "under-2000";
  budgetLabel: string;
  approxPrice: string;
  description: string;
  pairingTip: string;
}

export interface InternationalGiftIdea {
  id: string;
  regionStyle: string;
  title: string;
  budgetRange: string;
  description: string;
}

export interface DiyGiftIdea {
  id: string;
  title: string;
  prepTime: string;
  contents: string[];
  tagNote: string;
}

export interface WrappingIdea {
  id: string;
  title: string;
  materials: string;
  howTo: string;
}

export interface PrintableItem {
  id: string;
  title: string;
  badge: string;
  pages: string;
  description: string;
  includes: string[];
  pdfHref: string;
  filename: string;
  featured?: boolean;
}

export const PRINTABLE_CARDS: PrintableCard[] = [
  {
    id: "classic-holly-frame",
    title: "The Candlelight Crest",
    style: "Classic",
    tagline: "Deep burgundy border, muted gold hairline frame, and traditional serif greeting.",
    frontHeadline: "Merry Christmas",
    frontSubline: "Peace, warmth & good cheer to your home",
    insideGreeting: "Wishing you a slow, joyful December and a table filled with warmth.",
    palette: "red",
    pdfHref: "/christmas/Christmas_Cards_Collection.pdf",
  },
  {
    id: "classic-evergreen-seal",
    title: "Winter Pine & Gold",
    style: "Classic",
    tagline: "Forest green card front with an editorial gold crest for formal family notes.",
    frontHeadline: "Season's Greetings",
    frontSubline: "From our hearth to yours",
    insideGreeting: "May the quiet magic of the season stay with you well into the New Year.",
    palette: "green",
    pdfHref: "/christmas/Christmas_Cards_Collection.pdf",
  },
  {
    id: "minimalist-cream-star",
    title: "Warm Cream & Star",
    style: "Minimalist",
    tagline: "Generous cream whitespace, crisp typography, and a single muted gold North Star.",
    frontHeadline: "Joy & Light",
    frontSubline: "December twenty-fifth",
    insideGreeting: "Warmest wishes for calm mornings, good company, and bright days ahead.",
    palette: "cream",
    pdfHref: "/christmas/Christmas_Cards_Collection.pdf",
  },
  {
    id: "minimalist-green-monogram",
    title: "The Forest Note",
    style: "Minimalist",
    tagline: "Clean editorial serif layout ideal for colleagues, mentors, and modern homes.",
    frontHeadline: "Warmest Wishes",
    frontSubline: "For a restful winter season",
    insideGreeting: "Thank you for a wonderful year—wishing you rest and bright beginnings.",
    palette: "green",
    pdfHref: "/christmas/Christmas_Cards_Collection.pdf",
  },
  {
    id: "illustrated-botanical-wreath",
    title: "Evergreen Wreath & Berries",
    style: "Illustrated",
    tagline: "Botanical pine, holly berry, and cinnamon motif inspired by heirloom stationery.",
    frontHeadline: "A Magical Christmas",
    frontSubline: "Gathered with love & evergreen",
    insideGreeting: "Sending love, warm cocoa, and every good wish for the festive season.",
    palette: "cream",
    pdfHref: "/christmas/Christmas_Cards_Collection.pdf",
  },
  {
    id: "illustrated-christmas-table",
    title: "The Christmas Table Card",
    style: "Illustrated",
    tagline: "Designed to tuck inside homemade cookie tins, gift baskets, and recipe bundles.",
    frontHeadline: "From Our Kitchen",
    frontSubline: "Baked with cheer for your table",
    insideGreeting: "A little homemade treat to sweeten your December evenings.",
    palette: "red",
    pdfHref: "/christmas/Christmas_Cards_Collection.pdf",
  },
];

export const CHRISTMAS_WISHES: WishMessage[] = [
  {
    id: "w-fam-1",
    category: "Family",
    text: "May our home stay loud with laughter, warm from the oven, and rich with memories we'll retell next December. Merry Christmas!",
  },
  {
    id: "w-fam-2",
    category: "Family",
    text: "No matter how busy the year has been, everything feels steady when we are all gathered around the same table. Wishing you the cosiest Christmas.",
  },
  {
    id: "w-fam-3",
    category: "Family",
    text: "Sending you a warm hug across the miles this Christmas. Save a slice of cake for me—wishing you peace, health, and bright mornings.",
  },
  {
    id: "w-fri-1",
    category: "Friends",
    text: "Grateful for another year of late-night talks, shared playlists, and showing up when it mattered. Have the happiest, cosiest Christmas!",
  },
  {
    id: "w-fri-2",
    category: "Friends",
    text: "Wishing you good food, zero alarm clocks, and a December full of small magic. Merry Christmas, my friend!",
  },
  {
    id: "w-fri-3",
    category: "Friends",
    text: "May your mug stay full, your fairy lights never tangle, and the new year bring everything we talked about.",
  },
  {
    id: "w-col-1",
    category: "Colleagues",
    text: "Wishing you a joyful Christmas and a genuinely restful break. Thank you for being such a thoughtful, steady teammate all year.",
  },
  {
    id: "w-col-2",
    category: "Colleagues",
    text: "Warmest Season's Greetings! May you enjoy well-earned time offline with family and return refreshed for a bright New Year.",
  },
  {
    id: "w-col-3",
    category: "Colleagues",
    text: "It has been a pleasure building and problem-solving alongside you this year. Wishing you and your family a peaceful holiday season.",
  },
  {
    id: "w-fun-1",
    category: "Funny",
    text: "May your Christmas be merry, your sweater delightfully questionable, and your relatives refrain from asking about next year's plans.",
  },
  {
    id: "w-fun-2",
    category: "Funny",
    text: "I told Santa you were on the Nice List—and conveniently left out the group chat screenshots. Merry Christmas!",
  },
  {
    id: "w-fun-3",
    category: "Funny",
    text: "Christmas calories are legally classified as seasonal insulation. Enjoy the third shortbread guilt-free!",
  },
];

export const GIFT_IDEAS: GiftIdea[] = [
  // Under ₹500
  {
    id: "g-1",
    title: "Hand-Poured Cinnamon & Vanilla Tea Light Set",
    recipient: "her",
    recipientLabel: "For Her",
    budgetTier: "under-500",
    budgetLabel: "Under ₹500",
    approxPrice: "₹350–₹480",
    description: "Warm amber-glass soy candles or spice-scented votives that immediately make a reading corner feel festive.",
    pairingTip: "Pair with a handwritten Classic Christmas card.",
  },
  {
    id: "g-2",
    title: "Small-Batch Filter Coffee or Masala Chai Tin",
    recipient: "him",
    recipientLabel: "For Him",
    budgetTier: "under-500",
    budgetLabel: "Under ₹500",
    approxPrice: "₹380–₹490",
    description: "Single-estate Chikmagalur roast or aromatic cardamom-ginger loose-leaf blend in a keepsake metal tin.",
    pairingTip: "Add a printed recipe card for Classic Shortbread.",
  },
  {
    id: "g-3",
    title: "Brass Bookmark & Dotted Pocket Notebook",
    recipient: "friends",
    recipientLabel: "For Friends",
    budgetTier: "under-500",
    budgetLabel: "Under ₹500",
    approxPrice: "₹320–₹450",
    description: "Stitched cream-paper pocket journal with a slim brass page marker for ideas, recipes, or travel notes.",
    pairingTip: "Write a warm note on the inside front cover.",
  },
  {
    id: "g-4",
    title: "Cotton Kitchen Apron or Waffle Tea Towels",
    recipient: "parents",
    recipientLabel: "For Parents",
    budgetTier: "under-500",
    budgetLabel: "Under ₹500",
    approxPrice: "₹400–₹495",
    description: "Crisp forest-green or striped handloom cotton kitchen towels that age beautifully with daily cooking.",
    pairingTip: "Roll and tie with red baker's twine and a cinnamon stick.",
  },
  // Under ₹1,000
  {
    id: "g-5",
    title: "Speckled Stoneware Mug + Artisanal Cocoa",
    recipient: "her",
    recipientLabel: "For Her",
    budgetTier: "under-1000",
    budgetLabel: "Under ₹1,000",
    approxPrice: "₹650–₹950",
    description: "A hefty, wheel-thrown ceramic mug paired with dark single-origin drinking chocolate.",
    pairingTip: "Tuck a sprig of rosemary and dried orange onto the ribbon.",
  },
  {
    id: "g-6",
    title: "Leather Cord Organiser & Desk Valet Tray",
    recipient: "him",
    recipientLabel: "For Him",
    budgetTier: "under-1000",
    budgetLabel: "Under ₹1,000",
    approxPrice: "₹600–₹900",
    description: "Clean stitched tan or forest leather tray for keys, watch, and charging cables on a bedside table.",
    pairingTip: "Wrap in kraft paper with a gold wax seal.",
  },
  {
    id: "g-7",
    title: "Curated Hardcover Fiction + Reading Lamp Clip",
    recipient: "friends",
    recipientLabel: "For Friends",
    budgetTier: "under-1000",
    budgetLabel: "Under ₹1,000",
    approxPrice: "₹700–₹950",
    description: "A beloved winter read or timeless essay collection with a warm-amber clip reading light.",
    pairingTip: "Slip a personal bookplate note inside.",
  },
  {
    id: "g-8",
    title: "Teak Wood Serving Board & Brass Cheese Knife",
    recipient: "parents",
    recipientLabel: "For Parents",
    budgetTier: "under-1000",
    budgetLabel: "Under ₹1,000",
    approxPrice: "₹750–₹990",
    description: "Warm oiled acacia or teak platter ideal for serving evening snacks, fruit, or holiday cheese.",
    pairingTip: "Include the Cranberry & Brie Bites recipe card.",
  },
  // Under ₹2,000
  {
    id: "g-9",
    title: "Woven Cashmere-Feel Winter Scarf or Shawl",
    recipient: "her",
    recipientLabel: "For Her",
    budgetTier: "under-2000",
    budgetLabel: "Under ₹2,000",
    approxPrice: "₹1,250–₹1,850",
    description: "Deep burgundy, tartan, or oat-cream winter wrap soft enough for cool December evenings.",
    pairingTip: "Wrap using furoshiki linen cloth for zero waste.",
  },
  {
    id: "g-10",
    title: "French Press or Moka Pot Coffee Brewer",
    recipient: "him",
    recipientLabel: "For Him",
    budgetTier: "under-2000",
    budgetLabel: "Under ₹2,000",
    approxPrice: "₹1,300–₹1,900",
    description: "Borosilicate glass French press or classic stove-top espresso maker for unhurried weekend mornings.",
    pairingTip: "Gift alongside a bag of freshly ground medium-dark roast.",
  },
  {
    id: "g-11",
    title: "Enamel Dutch-Style Baking Dish or Pie Plate",
    recipient: "parents",
    recipientLabel: "For Parents",
    budgetTier: "under-2000",
    budgetLabel: "Under ₹2,000",
    approxPrice: "₹1,400–₹1,950",
    description: "Oven-to-table ceramic baker in deep crimson or forest green that turns every roast into a centrepiece.",
    pairingTip: "Bind a printed copy of The Christmas Table v1 beside it.",
  },
  {
    id: "g-12",
    title: "Classic Tabletop Board Game or Deluxe Card Deck",
    recipient: "friends",
    recipientLabel: "For Friends",
    budgetTier: "under-2000",
    budgetLabel: "Under ₹2,000",
    approxPrice: "₹1,100–₹1,800",
    description: "A replayable strategy or party game (Codenames, Azul travel, or linen-finish playing cards) for holiday nights.",
    pairingTip: "Attach a tag: 'Good for one unplugged game night.'",
  },
];

export const INTERNATIONAL_GIFTS: InternationalGiftIdea[] = [
  {
    id: "intl-1",
    regionStyle: "Italy · Culinary",
    title: "Artisanal Panettone in Tin or Paper Wrap + Espresso Beans",
    budgetRange: "$25–$45",
    description: "A classic Milanese holiday gesture: gift a bakery-wrapped panettone beside a tin of dark Italian roast.",
  },
  {
    id: "intl-2",
    regionStyle: "Scandinavia · Hygge",
    title: "Wool Socks, Beeswax Taper Candles & Loose-Leaf Tea",
    budgetRange: "$20–$40",
    description: "Inspired by Nordic winter cosiness—tactile warmth paired with gentle scentless beeswax light.",
  },
  {
    id: "intl-3",
    regionStyle: "United Kingdom · Keepsake",
    title: "Tartan Biscuit Tin, Marmalade Jar & Literary Paperbacks",
    budgetRange: "$20–$35",
    description: "Simple pantry luxuries that encourage slow afternoons by the kettle.",
  },
  {
    id: "intl-4",
    regionStyle: "Japan · Craft & Ritual",
    title: "Furoshiki Cloth Wrap, Ceramic Matcha Bowl or Fountain Pen Ink",
    budgetRange: "$25–$50",
    description: "Thoughtful everyday tools where the reusable cloth wrapping becomes a second gift.",
  },
];

export const DIY_GIFT_BASKETS: DiyGiftIdea[] = [
  {
    id: "diy-1",
    title: "The Scottish Shortbread & Tea Tin",
    prepTime: "1 hr 15 min",
    contents: [
      "16 fingers of homemade Classic Shortbread layered in baking parchment",
      "Loose-leaf Assam or Earl Grey tea pouch",
      "Printed recipe card tucked under the lid",
    ],
    tagNote: "Stays crisp for 3 weeks—safe to gift early in December.",
  },
  {
    id: "diy-2",
    title: "The Spiced Cider & Citrus Night-In Basket",
    prepTime: "25 min",
    contents: [
      "2 whole cinnamon sticks, 4 star anise, and cloves tied in muslin",
      "Jar of homemade dried orange slices",
      "Bottle of cloudy pressed apple juice + Spiced Apple Cider recipe card",
    ],
    tagNote: "Zero-alcohol cosy night kit suitable for families and hosts.",
  },
  {
    id: "diy-3",
    title: "The Christmas Breakfast Morning Box",
    prepTime: "30 min",
    contents: [
      "Mason jar of dry spiced pancake or hot cocoa mix",
      "Small jar of homemade Cranberry-Orange Sauce",
      "Wooden whisk & printed Cinnamon Rolls card",
    ],
    tagNote: "Ideal for neighbours, newlyweds, or parents.",
  },
];

export const WRAPPING_IDEAS: WrappingIdea[] = [
  {
    id: "wrap-1",
    title: "Kraft Paper, Baker's Twine & Fresh Rosemary",
    materials: "Plain brown kraft roll, red-and-white cotton twine, fresh rosemary or cedar sprigs",
    howTo: "Wrap cleanly with crisp hospital corners, tie twice around with twine, and tuck a fresh herb sprig under the knot just before gifting.",
  },
  {
    id: "wrap-2",
    title: "Warm Cream Paper & Dried Orange Medallion",
    materials: "Heavyweight cream wrapping paper, dark green ribbon, baked dried orange slice",
    howTo: "Thread ribbon through a small hole near the orange rind or glue cleanly onto the bow centre—catches candlelight like stained glass.",
  },
  {
    id: "wrap-3",
    title: "Reusable Linen / Cotton Furoshiki Wrap",
    materials: "50 × 50 cm square of tartan, gingham, or plain handloom cotton cloth",
    howTo: "Set the box diagonally in the centre, fold opposite corners in, and tie the remaining two ends into a neat double knot—the cloth doubles as a tea towel or napkin.",
  },
];

export const PRINTABLES_CATALOGUE: PrintableItem[] = [
  {
    id: "christmas-table-v1",
    title: "The Christmas Table — Complete 47-Recipe Cookbook",
    badge: "Complete Digital Cookbook · 47 Recipes · 8 Chapters",
    pages: "51 Pages · A4 Printable PDF",
    description:
      "The complete edition of our international Christmas cookbook. Includes 'A Christmas Table Around the World', table of contents, and all 47 kitchen-tested recipes across 8 chapters with metric & US measurements, internal temperatures, and storage notes.",
    includes: [
      "A Christmas Table Around the World + full 8-chapter index",
      "All 47 complete recipes across Appetisers, Mains, Sides, Sauces, Cookies, Desserts, Drinks & Brunch",
      "Verified meat, poultry & seafood internal temperatures",
    ],
    pdfHref: "/christmas/The_Christmas_Table_Full_Edition.pdf",
    filename: "The_Christmas_Table_Full_Edition.pdf",
    featured: true,
  },
  {
    id: "christmas-planner",
    title: "Christmas Season Planner",
    badge: "Organiser · Printable PDF",
    pages: "2 Pages · A4",
    description:
      "Map out December week by week: key dates, hosting priorities, baking windows, and quiet evenings you want to protect.",
    includes: ["December overview grid", "Weekly priorities & baking timeline", "Notes & budget summary"],
    pdfHref: "/christmas/Christmas_Planner.pdf",
    filename: "Christmas_Planner.pdf",
  },
  {
    id: "gift-tracker",
    title: "Thoughtful Gift Tracker",
    badge: "Budget & Status · Printable PDF",
    pages: "1 Page · A4",
    description:
      "Track recipients, gift ideas, INR or local budgets, purchase status, wrapping progress, and card pairings on one calm sheet.",
    includes: ["Recipient & idea columns", "Budget vs actual check", "Bought / Wrapped / Gifted boxes"],
    pdfHref: "/christmas/Gift_Tracker.pdf",
    filename: "Gift_Tracker.pdf",
  },
  {
    id: "shopping-list",
    title: "Festive Pantry & Grocery List",
    badge: "Kitchen Prep · Printable PDF",
    pages: "1 Page · A4",
    description:
      "Categorised market list arranged by produce, butcher/dairy, dry baking pantry, spices, and table essentials.",
    includes: ["Grouped grocery aisles", "Make-ahead check column", "Last-minute fresh items box"],
    pdfHref: "/christmas/Shopping_List.pdf",
    filename: "Shopping_List.pdf",
  },
  {
    id: "menu-planner",
    title: "Christmas Menu Planner",
    badge: "Hosting Sheet · Printable PDF",
    pages: "1 Page · A4",
    description:
      "Design your Christmas Eve or Christmas Day menu from appetisers to morning brunch, plus oven-timing slots.",
    includes: ["8-course menu slots", "Make-ahead vs day-of prep", "Oven schedule & dietary notes"],
    pdfHref: "/christmas/Christmas_Menu_Planner.pdf",
    filename: "Christmas_Menu_Planner.pdf",
  },
  {
    id: "activity-calendar",
    title: "25-Day Christmas Activity Calendar",
    badge: "Family Tradition · Printable PDF",
    pages: "1 Page · A4",
    description:
      "Fridge-ready 25-day December countdown with daily cosy prompts so every household member can check off each day.",
    includes: ["Dec 1–25 numbered grid", "Daily 15–45 min traditions", "Checkboxes for the whole family"],
    pdfHref: "/christmas/Christmas_Activity_Calendar.pdf",
    filename: "Christmas_Activity_Calendar.pdf",
  },
  {
    id: "recipe-cards",
    title: "Printable Cookbook Recipe Cards",
    badge: "Keepsake Cards · Printable PDF",
    pages: "2 Pages · 4 Cards",
    description:
      "Cut-out recipe cards styled in forest green, deep red, and warm cream—ready to slip inside homemade cookie tins or keepsake binders.",
    includes: ["4 Classic Christmas cards (Shortbread, Zimtsterne, Cranberry Sauce & Spiced Cider)", "Blank kitchen card template", "Crop marks & fold lines"],
    pdfHref: "/christmas/Christmas_Recipe_Cards.pdf",
    filename: "Christmas_Recipe_Cards.pdf",
  },
  {
    id: "movie-bingo-trivia",
    title: "Movie Night Bingo & Family Trivia Pack",
    badge: "Family Games · Printable PDF",
    pages: "4 Pages · 4 Boards + 24 Qs",
    description:
      "Four unique 5×5 Christmas Movie Night Bingo boards ready to print for the sofa, plus 24 Family Christmas Trivia cards and host answer key.",
    includes: ["4 distinct 5×5 Movie Night Bingo cards", "24 Trivia questions across 4 categories", "Full host answer key & explanations"],
    pdfHref: "/christmas/Christmas_Movie_Bingo_And_Trivia.pdf",
    filename: "Christmas_Movie_Bingo_And_Trivia.pdf",
  },
];
