export interface MoviePairing {
  title: string;
  year: string;
  mood: string;
  snackPair: string;
  recipeSlug: string;
  pitch: string;
}

export interface TriviaQuestion {
  id: string;
  category: "World Traditions" | "Food & Kitchen" | "Movies & Carols" | "Riddles & Fun";
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const MOVIE_PAIRINGS: MoviePairing[] = [
  {
    title: "Klaus",
    year: "2019",
    mood: "Heartwarming Animated",
    snackPair: "Cinnamon Stars (Zimtsterne) & Classic Hot Chocolate",
    recipeSlug: "cinnamon-stars-zimtsterne",
    pitch: "Hand-drawn winter magic about a postman and a reclusive toymaker in a snowy northern town.",
  },
  {
    title: "Home Alone",
    year: "1990",
    mood: "Slapstick Family Comedy",
    snackPair: "Cranberry & Brie Bites + Spiced Apple Cider",
    recipeSlug: "cranberry-and-brie-bites",
    pitch: "Crisp puff pastry bites and warm cider while Kevin defends the house.",
  },
  {
    title: "Elf",
    year: "2003",
    mood: "Cheerful Comedy",
    snackPair: "Peppermint Chocolate Bark & Peppermint Hot Chocolate",
    recipeSlug: "peppermint-chocolate-bark",
    pitch: "Buddy's four main food groups pair best with crushed candy cane chocolate.",
  },
  {
    title: "The Muppet Christmas Carol",
    year: "1992",
    mood: "Classic Musical",
    snackPair: "Classic Scottish Shortbread & Warm Tea",
    recipeSlug: "classic-shortbread",
    pitch: "Michael Caine plays Scrooge completely straight beside the Muppets—timeless for every age.",
  },
  {
    title: "The Holiday",
    year: "2006",
    mood: "Cosy Winter Romance",
    snackPair: "Christmas Cheese Board & Cranberry-Orange Mocktail",
    recipeSlug: "christmas-cheese-board",
    pitch: "A Surrey cottage, a roaring hearth, and an effortless grazing board.",
  },
  {
    title: "Arthur Christmas",
    year: "2011",
    mood: "Clever Family Adventure",
    snackPair: "Chocolate Crinkle Cookies & Vanilla Mocktail",
    recipeSlug: "chocolate-crinkle-cookies",
    pitch: "Santa's clumsy younger son sets off on a one-night mission to deliver one forgotten bicycle.",
  },
];

export const BINGO_TROPES: string[] = [
  "Snow starts falling right on cue",
  "Someone wears an oversized knit jumper",
  "Warm mug held with both hands",
  "A character hates Christmas at first",
  "Busy big-city job vs sleepy snowy town",
  "Giant glittering tree lighting ceremony",
  "Baking flour accidentally lands on a nose",
  "A wise grandparent gives life advice",
  "Carollers sing outside a window",
  "Twinkling fairy lights wrap an entire porch",
  "Wrapped present gets shaken to guess",
  "Mistletoe hangs in an awkward doorway",
  "Airport dash or snowed-in flight delay",
  "Classic jazz Christmas song starts playing",
  "Roast dinner nearly goes wrong",
  "A golden retriever wears antlers or a scarf",
  "Letter to Santa plays a key plot role",
  "Secret Santa / surprise gift swap",
  "Two rivals forced to plan the town festival",
  "Fireplace crackling in the background",
  "Hot cocoa with towering whipped cream",
  "Character learns the 'true meaning' speech",
  "Sleigh bells chime in the soundtrack",
  "Someone trips while carrying gift boxes",
  "Ice skating scene with rosy cheeks",
  "Countdown clock to Christmas Eve midnight",
  "Small bakery or bookshop needs saving",
  "A red pickup truck carries a pine tree",
  "Family sings together around a piano",
  "Snowball fight turns into laughter",
  "Suspiciously tidy Christmas morning living room",
  "Ending hug as chimes ring out",
];

// Deterministic 4 distinct 24-square sets (+ centre FREE space) so 4 players get unique boards
export function getBingoBoardSquares(boardIndex: number, seedOffset = 0): string[] {
  const pool = [...BINGO_TROPES];
  // Seeded Fisher-Yates shuffle
  let seed = (boardIndex + 1) * 7919 + seedOffset * 104729;
  const nextRand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(nextRand() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const picked = pool.slice(0, 24);
  // Insert FREE space at centre index 12
  return [
    ...picked.slice(0, 12),
    "FREE: Cozy Mug in Hand",
    ...picked.slice(12),
  ];
}

export const FAMILY_TRIVIA_QUESTIONS: TriviaQuestion[] = [
  // World Traditions (6)
  {
    id: "triv-w1",
    category: "World Traditions",
    question: "Which tall, citrus-scented Italian Christmas bread is traditionally associated with Milan?",
    options: ["Focaccia", "Panettone", "Brioche", "Ciabatta"],
    correctIndex: 1,
    explanation: "Panettone originated in Milan and is baked in tall paper moulds so its buttery crumb rises into a dome.",
  },
  {
    id: "triv-w2",
    category: "World Traditions",
    question: "In France, what does the traditional Christmas dessert 'Bûche de Noël' represent?",
    options: ["A snow-covered chalet", "A ceremonial Yule hearth log", "A wrapped ribbon box", "A winter pine cone"],
    correctIndex: 1,
    explanation: "Before modern fireplaces shrank, families burned a ceremonial Yule log on Christmas Eve—later echoed by rolled chocolate sponge cake.",
  },
  {
    id: "triv-w3",
    category: "World Traditions",
    question: "Which Southern Hemisphere dessert topped with cream and fresh berries is a Christmas staple in Australia and New Zealand?",
    options: ["Pavlova", "Tiramisu", "Crème Brûlée", "Stollen"],
    correctIndex: 0,
    explanation: "Because December falls in summer in Australia and New Zealand, chilled meringue Pavlova with fresh summer fruit takes centre stage.",
  },
  {
    id: "triv-w4",
    category: "World Traditions",
    question: "German 'Zimtsterne' cookies get their signature flavour and snow-white topping from which combination?",
    options: ["Oats and honey glaze", "Almonds, cinnamon, and meringue", "Ginger and caramel", "Hazelnuts and dark cocoa"],
    correctIndex: 1,
    explanation: "Zimtsterne (Cinnamon Stars) are naturally wheat-free cookies made from ground almonds, cinnamon, and whipped egg-white meringue.",
  },
  {
    id: "triv-w5",
    category: "World Traditions",
    question: "In which European city did traditional marzipan-filled Christmas Stollen become most famous?",
    options: ["Munich", "Dresden", "Vienna", "Zurich"],
    correctIndex: 1,
    explanation: "Dresden's Christstollen dates back to the Middle Ages and is still celebrated at an annual Stollen Festival each December.",
  },
  {
    id: "triv-w6",
    category: "World Traditions",
    question: "Where did the modern tradition of decorating an indoor evergreen Christmas tree largely spread from in the 16th–19th centuries?",
    options: ["Germany", "Spain", "Greece", "Brazil"],
    correctIndex: 0,
    explanation: "Indoor decorated evergreens began in German-speaking regions before Queen Victoria and Prince Albert popularised the custom across Britain and beyond.",
  },

  // Food & Kitchen (6)
  {
    id: "triv-f1",
    category: "Food & Kitchen",
    question: "What is the verified safe internal temperature (in Celsius / Fahrenheit) for roast turkey breast and thigh?",
    options: ["63°C (145°F)", "68°C (155°F)", "74°C (165°F)", "82°C (180°F)"],
    correctIndex: 2,
    explanation: "All poultry—including whole roast turkey and chicken—is safe when an instant-read thermometer reaches 74°C (165°F).",
  },
  {
    id: "triv-f2",
    category: "Food & Kitchen",
    question: "Traditional Scottish shortbread follows the classic 1:2:3 weight ratio of which three core ingredients?",
    options: ["1 Sugar : 2 Butter : 3 Flour", "1 Butter : 2 Sugar : 3 Flour", "1 Flour : 2 Butter : 3 Sugar", "1 Milk : 2 Butter : 3 Flour"],
    correctIndex: 0,
    explanation: "One part sugar, two parts butter, and three parts flour (often swapping a little flour for rice flour) gives shortbread its tender snap.",
  },
  {
    id: "triv-f3",
    category: "Food & Kitchen",
    question: "Traditional British bread sauce gets its distinctive warm aroma from steeping milk with bay leaf and what whole spice?",
    options: ["Cumin seeds", "Whole cloves studded in an onion", "Turmeric root", "Black cardamom"],
    correctIndex: 1,
    explanation: "Studding a peeled onion with whole cloves lets the spice infuse smoothly without leaving stray cloves in the finished sauce.",
  },
  {
    id: "triv-f4",
    category: "Food & Kitchen",
    question: "Why do cooks shake parboiled potatoes in a dry colander before roasting them in hot fat?",
    options: ["To cool them down faster", "To rough up starchy edges for crispier crunch", "To remove salt", "To stop them browning"],
    correctIndex: 1,
    explanation: "Roughing up the parboiled exteriors creates a thin layer of mashed starch that turns glass-crisp in hot butter or oil.",
  },
  {
    id: "triv-f5",
    category: "Food & Kitchen",
    question: "Which layer inside a classic Beef Wellington keeps the puff pastry bottom from getting soggy?",
    options: ["Boiling stock", "Thoroughly cooked dry mushroom duxelles", "Uncooked sliced tomatoes", "Cold cream"],
    correctIndex: 1,
    explanation: "Cooking chopped mushrooms until all moisture evaporates (plus wrapping in prosciutto) keeps the surrounding puff pastry crisp.",
  },
  {
    id: "triv-f6",
    category: "Food & Kitchen",
    question: "What temperature should a cooked custard eggnog base reach to pasteurise the yolks safely without curdling?",
    options: ["50°C (122°F)", "71°C (160°F)", "100°C (212°F)", "40°C (104°F)"],
    correctIndex: 1,
    explanation: "Heating egg-milk custard gently to 71°C (160°F) makes it food-safe while keeping the texture silky rather than scrambled.",
  },

  // Movies & Carols (6)
  {
    id: "triv-m1",
    category: "Movies & Carols",
    question: "In the movie 'Elf', what are Buddy's 'four main food groups'?",
    options: [
      "Cookies, cake, cocoa, and pie",
      "Candy, candy canes, candy corns, and syrup",
      "Chocolate, peppermint, shortbread, and fudge",
      "Pancakes, waffles, icing, and marshmallows",
    ],
    correctIndex: 1,
    explanation: "Buddy famously tells Jovie that elves try to stick to the four main food groups: candy, candy canes, candy corns, and syrup!",
  },
  {
    id: "triv-m2",
    category: "Movies & Carols",
    question: "In 'The Twelve Days of Christmas', how many 'Lords a-Leaping' appear on the tenth day?",
    options: ["Eight", "Nine", "Ten", "Twelve"],
    correctIndex: 2,
    explanation: "On the tenth day it's ten lords a-leaping (followed by eleven pipers piping and twelve drummers drumming).",
  },
  {
    id: "triv-m3",
    category: "Movies & Carols",
    question: "Which holiday song was originally written in 1857 for Thanksgiving rather than Christmas?",
    options: ["Silent Night", "Jingle Bells", "Deck the Halls", "O Holy Night"],
    correctIndex: 1,
    explanation: "James Lord Pierpont's 'The One Horse Open Sleigh' (later 'Jingle Bells') didn't even mention Christmas—it celebrated winter sleigh races.",
  },
  {
    id: "triv-m4",
    category: "Movies & Carols",
    question: "In 'Home Alone', where is Kevin McCallister's family flying for Christmas when they accidentally leave him behind?",
    options: ["London", "Paris", "Rome", "New York"],
    correctIndex: 1,
    explanation: "The McCallisters are rushing to catch an international flight to Paris (while Uncle Frank pays for the trip).",
  },
  {
    id: "triv-m5",
    category: "Movies & Carols",
    question: "In Charles Dickens' 'A Christmas Carol', which spirit visits Ebenezer Scrooge first after Jacob Marley?",
    options: [
      "Ghost of Christmas Present",
      "Ghost of Christmas Yet to Come",
      "Ghost of Christmas Past",
      "Ghost of New Year's Eve",
    ],
    correctIndex: 2,
    explanation: "After Marley's warning, Scrooge is visited by Past, then Present, and finally Yet to Come.",
  },
  {
    id: "triv-m6",
    category: "Movies & Carols",
    question: "In the animated film 'Klaus' (2019), what is the main character Jesper's profession?",
    options: ["Carpenter", "Postman", "Baker", "Clockmaker"],
    correctIndex: 1,
    explanation: "Spoiled academy trainee Jesper is stationed as a postman in frozen Smeerensburg, where his deliveries spark an unexpected friendship.",
  },

  // Riddles & Fun (6)
  {
    id: "triv-r1",
    category: "Riddles & Fun",
    question: "Riddle: What kind of elf can sing the best at the Christmas party?",
    options: ["An Elvis impersonator", "A wrapper", "Elfis Presley", "A jingle bell"],
    correctIndex: 2,
    explanation: "Elfis Presley—ready for the Christmas playlist!",
  },
  {
    id: "triv-r2",
    category: "Riddles & Fun",
    question: "Which famous reindeer's name translates from German as 'Thunder'?",
    options: ["Comet", "Donner", "Blitzen", "Dasher"],
    correctIndex: 1,
    explanation: "Donner means 'thunder' in German, and Blitzen comes from 'lightning' (Blitz)!",
  },
  {
    id: "triv-r3",
    category: "Riddles & Fun",
    question: "If you leave out a carrot on Christmas Eve in many European homes, who is it traditionally meant for?",
    options: ["The robin", "Santa's reindeer (or horse)", "Jack Frost", "The snowman"],
    correctIndex: 1,
    explanation: "A crisp carrot gives the reindeer (or St. Nicholas's horse in Dutch tradition) energy for the long winter journey.",
  },
  {
    id: "triv-r4",
    category: "Riddles & Fun",
    question: "Riddle: What stays right where it is in the corner, yet travels all around the world on Christmas cards?",
    options: ["A postage stamp", "A ribbon bow", "An envelope flap", "A wax seal"],
    correctIndex: 0,
    explanation: "A postage stamp sits quietly in the corner of the envelope while travelling across continents.",
  },
  {
    id: "triv-r5",
    category: "Riddles & Fun",
    question: "Which spice in gingerbread, Zimtsterne, and spiced cider actually comes from the dried inner bark of a tree?",
    options: ["Nutmeg", "Cinnamon", "Cloves", "Cardamom"],
    correctIndex: 1,
    explanation: "Cinnamon quills are rolled sheets of fragrant inner bark harvested from Cinnamomum trees.",
  },
  {
    id: "triv-r6",
    category: "Riddles & Fun",
    question: "Approximately how many total days does the 25-Day Christmas Activity Calendar run from 1 December to Christmas Day?",
    options: ["24 days", "25 days", "12 days", "31 days"],
    correctIndex: 1,
    explanation: "One cosy ritual for every morning from 1 December through 25 December—25 days in total!",
  },
];
