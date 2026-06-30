import type { DateResult } from '../types';

export const results: Record<string, DateResult> = {

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // HOME RESULTS
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  'home-cosy': {
    id: 'home-cosy',
    type: 'result',
    title: 'The Perfect Nest',
    emoji: '🕯️',
    description: "Just the two of you, the sofa, and nowhere to be. Sometimes the best date night is simply deciding to be fully present with each other — no plans, no pressure, just together.",
    tips: [
      "Make a proper drinks station before you settle in",
      "Order your favourite food delivery — no cooking required",
      "Phones on do not disturb for the whole evening",
      "Pick something to watch together without debating for 45 minutes",
    ],
    tags: ['home', 'cosy'],
  },

  'home-movie': {
    id: 'home-movie',
    type: 'result',
    title: 'Cinema for Two',
    emoji: '🎬',
    description: "Lights down, snacks up. Transform your living room into the cosiest cinema in the world — just the two of you, a carefully chosen film, and absolutely nowhere to be.",
    tips: [
      "Pick a film neither of you has seen — no vetoes allowed",
      "Build a proper snack board before the film starts",
      "Blankets, fairy lights, full cinema mode",
      "Rate it together afterwards — start a film diary",
    ],
    tags: ['home', 'cosy'],
  },

  'home-cook': {
    id: 'home-cook',
    type: 'result',
    title: "Chef's Table for Two",
    emoji: '👨‍🍳',
    description: "Pick a recipe you've never tried before and cook it together. Assign roles, follow the steps, make a glorious mess, and turn your kitchen into the best restaurant in town.",
    tips: [
      "Pick something ambitious — try a new cuisine entirely",
      "One person is Head Chef, one is Sous Chef",
      "Set a fake MasterChef timer for dramatic effect",
      "Plate it properly and eat by candlelight",
    ],
    tags: ['home', 'cosy', 'creative'],
  },

  'home-cook-healthy': {
    id: 'home-cook-healthy',
    type: 'result',
    title: 'The Clean Feast',
    emoji: '🥗',
    description: "Who says healthy can't be impressive? Pick a recipe that's as nourishing as it is delicious, cook it together, and prove that clean eating deserves its moment at the fine dining table.",
    tips: [
      "Try Japanese, Mediterranean, or Vietnamese — naturally fresh and vibrant",
      "Invest in one special ingredient to elevate a simple dish",
      "Set the table properly — it transforms the whole meal",
      "Dessert can still be amazing — fruit with quality chocolate never fails",
    ],
    tags: ['home', 'cosy', 'diet-friendly'],
  },

  'home-drinks': {
    id: 'home-drinks',
    type: 'result',
    title: 'The Home Bar',
    emoji: '🍸',
    description: "Set up your own cocktail bar, research three recipes you've never made before, and take turns playing bartender. Cheaper than going out, and the service is impeccable.",
    tips: [
      "Pick 3 cocktail recipes and shop the ingredients beforehand",
      "Make a grazing board — olives, charcuterie, cheese, crackers",
      "Dress up a little — it sets the whole tone",
      "Rate each cocktail out of 10 and crown a winner",
    ],
    tags: ['home', 'fun'],
  },

  'home-drinks-budget': {
    id: 'home-drinks-budget',
    type: 'result',
    title: 'The House Special',
    emoji: '🥂',
    description: "A great drinks night doesn't need a premium bar tab. Grab a bottle of something you enjoy, find a simple recipe online, and let the living room become your favourite bar.",
    tips: [
      "Pick one spirit and learn two cocktails you can make with it",
      "A good playlist is half the ambiance — make it a good one",
      "Make simple syrup at home — it upgrades everything instantly",
      "Snacks from the cupboard count as a snack board if you plate them nicely",
    ],
    tags: ['home', 'budget-friendly', 'fun'],
  },

  'home-games': {
    id: 'home-games',
    type: 'result',
    title: 'May the Best Player Win',
    emoji: '🎲',
    description: "Dust off the best games you own (or pick up a new one), establish the house rules, and prepare to see each other's competitive sides. Trash talk is not only allowed — it's encouraged.",
    tips: [
      "Pick 2–3 games of different types: strategy, luck, word",
      "Winner picks the next game",
      "Establish the rules before starting — no mid-game rule changes",
      "Snacks and drinks are non-negotiable",
    ],
    tags: ['home', 'fun'],
  },

  'home-creative': {
    id: 'home-creative',
    type: 'result',
    title: "The Artist's Date",
    emoji: '🖌️',
    description: "Set up canvases, pour the drinks, find a YouTube tutorial, and paint the same scene in completely different styles. The result doesn't matter — the process (and the laughter) is the whole point.",
    tips: [
      "Grab cheap canvases and acrylics from a craft shop or supermarket",
      "Find a paint-along YouTube video to follow together",
      "Pour drinks and put on a great playlist",
      "Frame whatever you make — they'll be yours forever",
    ],
    tags: ['home', 'creative', 'fun'],
  },

  'home-full': {
    id: 'home-full',
    type: 'result',
    title: 'The Full Night In',
    emoji: '✨',
    description: "A proper evening with everything — food, drinks, entertainment, each other. The best nights are the ones that meander from dinner to drinks to the sofa to laughter and back again.",
    tips: [
      "Start with drinks and snacks while you decide on dinner",
      "Cook something you're both excited about",
      "Have something planned after — a film, games, or just talking",
      "No phones after 9pm — this evening is for the two of you",
    ],
    tags: ['home', 'cosy', 'fun'],
  },

  'home-dinner-movie': {
    id: 'home-dinner-movie',
    type: 'result',
    title: 'Dinner & a Movie',
    emoji: '🍝',
    description: "The classic for a reason. A properly cooked meal, a great film chosen in advance, and the whole evening stretching out beautifully. Simple, romantic, and absolutely foolproof.",
    tips: [
      "Cook dinner first — film goes on when the plates are cleared",
      "Pick the film in advance to avoid the 30-minute browsing spiral",
      "Use proper glasses and plates — it elevates everything",
      "Dessert during the film is mandatory",
    ],
    tags: ['home', 'cosy', 'romantic'],
  },

  'home-cook-drinks': {
    id: 'home-cook-drinks',
    type: 'result',
    title: 'Cook, Drink, Repeat',
    emoji: '🍷',
    description: "A cocktail in hand while you cook turns a weeknight dinner into an event. Make something you're both excited about, drink while you do it, and let the evening take its time.",
    tips: [
      "Start with an aperitif while you prep",
      "Pair the drinks with the cuisine — margaritas with Mexican, Negronis with Italian",
      "Take the cooking slowly — the journey is the whole point",
      "Music is essential. Use the kitchen speaker and make it loud",
    ],
    tags: ['home', 'cosy', 'fun'],
  },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // LOCAL OUT RESULTS
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  'local-eat': {
    id: 'local-eat',
    type: 'result',
    title: 'The Local Gem',
    emoji: '🍽️',
    description: "That restaurant you've been meaning to try, or the old favourite you haven't visited in too long. Tonight you're claiming a table, ordering properly, and staying for dessert.",
    tips: [
      "Book ahead — don't risk turning up to a full house",
      "Order something you've never tried from the menu",
      "Share starters so you get to taste more",
      "Phones in pockets for the whole meal",
    ],
    tags: ['out', 'local', 'romantic'],
  },

  'local-eat-budget': {
    id: 'local-eat-budget',
    type: 'result',
    title: 'Best Value Night Out',
    emoji: '🌮',
    description: "Great food doesn't need to be expensive. Find the best value spot in your area — a brilliant local curry house, a no-fuss pizza place, or that street food spot with outdoor tables.",
    tips: [
      "Ask locals or check Google reviews for best value places nearby",
      "Go at off-peak times for better service and occasionally better prices",
      "Share dishes to try more things from the menu",
      "BYOB if the restaurant allows it — big savings",
    ],
    tags: ['out', 'local', 'budget-friendly'],
  },

  'local-pub': {
    id: 'local-pub',
    type: 'result',
    title: 'The Local Night',
    emoji: '🍺',
    description: "There's something timeless about a good pub on a weeknight. Find your local, claim a corner, and actually talk to each other — no background screen, just conversation and a decent pint.",
    tips: [
      "Find a pub with a cosy atmosphere rather than a loud bar",
      "Try something from the menu you haven't had before",
      "Play the quiz machine if there is one",
      "Walk a different route home than you came",
    ],
    tags: ['out', 'local', 'casual'],
  },

  'local-cinema': {
    id: 'local-cinema',
    type: 'result',
    title: 'Cinema Date Night',
    emoji: '🎬',
    description: "The cinema is one of the great romantic inventions. Shared darkness, a story unfolding in front of you both, and the mutual understanding that phones are off for two hours. Bliss.",
    tips: [
      "Pick a film neither of you would choose alone — stretch each other",
      "Get there early and pick good seats",
      "Sneak in better snacks if the cinema prices make your eyes water",
      "Talk about it over a drink afterwards — first reactions are the best",
    ],
    tags: ['out', 'local', 'casual'],
  },

  'local-activity': {
    id: 'local-activity',
    type: 'result',
    title: 'The Local Adventure',
    emoji: '🎳',
    description: "Bowling, mini golf, an arcade, a climbing wall — whatever your area has, tonight you're using it. Get competitive, play to win, and end up somewhere for drinks to debrief.",
    tips: [
      "Research what's actually nearby — you might be surprised",
      "Establish a prize for the winner before you start",
      "Take photos of each other's worst moments",
      "Drinks or food to finish off",
    ],
    tags: ['out', 'local', 'fun', 'active'],
  },

  'local-outdoor': {
    id: 'local-outdoor',
    type: 'result',
    title: 'Neighbourhood Wander',
    emoji: '🌿',
    description: "Put on something comfortable, pick a direction, and just walk. Your area has corners you've never explored. Tonight you're finding them.",
    tips: [
      "Pick a route neither of you knows well",
      "Stop somewhere for a drink or coffee halfway",
      "Take one photo you'd actually want to keep",
      "Walk somewhere new on the way home",
    ],
    tags: ['out', 'local', 'outdoor', 'budget-friendly'],
  },

  'local-mixed': {
    id: 'local-mixed',
    type: 'result',
    title: 'The Local Night Out',
    emoji: '🌆',
    description: "A proper local evening — food, drinks, maybe a walk between the two. The kind of night that reminds you how much there is to enjoy right on your doorstep.",
    tips: [
      "Don't rush between places — linger longer than you think you should",
      "Try somewhere you've walked past but never been in",
      "Walk between spots wherever possible",
      "Pick the venue for drinks before you commit to dinner",
    ],
    tags: ['out', 'local', 'fun'],
  },

  'local-mixed-budget': {
    id: 'local-mixed-budget',
    type: 'result',
    title: 'The Brilliant Free Night',
    emoji: '🌟',
    description: "Free things done well beat expensive things done half-heartedly every time. A walk, a park, a cheap pint, a free gallery — a full evening for next to nothing.",
    tips: [
      "Check what free events are on locally — often surprisingly good",
      "A park, a flask, and good company is a proper date",
      "The 'worth it' pub is worth the extra effort to find",
      "Creativity beats budget every single time",
    ],
    tags: ['out', 'local', 'budget-friendly', 'outdoor'],
  },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // MEDIUM DISTANCE OUT RESULTS
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  'medium-restaurant': {
    id: 'medium-restaurant',
    type: 'result',
    title: 'Table for Two',
    emoji: '🍷',
    description: "A proper restaurant, a proper booking, and a proper evening. Go somewhere with a menu that genuinely excites you both, and commit to the full experience from start to finish.",
    tips: [
      "Book ahead and mention it's a date — some restaurants reserve better tables",
      "Order the thing you've never tried",
      "Stay for cheese or dessert — don't rush the ending",
      "Make it a phones-away dinner",
    ],
    tags: ['out', 'romantic', 'moderate'],
  },

  'medium-eat-budget': {
    id: 'medium-eat-budget',
    type: 'result',
    title: 'Hidden Gem Dining',
    emoji: '💎',
    description: "The best restaurants in any city aren't always the most expensive. Tonight you're finding the hidden gem — the family-run place, the street food spot with a Michelin star in its heart.",
    tips: [
      "Research independently — not just the obvious tourist-facing places",
      "Try a cuisine you haven't had together before",
      "Skip expensive wine and ask for a recommendation in your price range",
      "The food is the whole point tonight — let it shine",
    ],
    tags: ['out', 'budget-friendly', 'moderate'],
  },

  'medium-cocktails': {
    id: 'medium-cocktails',
    type: 'result',
    title: 'The Cocktail Bar Hop',
    emoji: '🍹',
    description: "Pick three bars you haven't been to, have one cocktail in each, and turn a night out into a mini adventure. By the end you'll have found a new favourite.",
    tips: [
      "Research 3 interesting or themed bars in advance",
      "Order the house special at each one",
      "Rate each bar out of 10 and compare notes",
      "Finish somewhere with food before heading home",
    ],
    tags: ['out', 'fun', 'moderate'],
  },

  'medium-dinner-show': {
    id: 'medium-dinner-show',
    type: 'result',
    title: 'Dinner & a Show',
    emoji: '🎭',
    description: "The gold standard evening. A proper meal, then a show to follow. Dress up for both, drink appropriately throughout, and let the evening be the kind you remember for years.",
    tips: [
      "Book both in advance — restaurants near theatres fill up fast",
      "Aim to eat before rather than rush afterwards",
      "Dress up properly — it makes the whole evening feel bigger",
      "Discuss the show over a nightcap — first reactions are pure gold",
    ],
    tags: ['out', 'romantic', 'moderate'],
  },

  'medium-show': {
    id: 'medium-show',
    type: 'result',
    title: 'A Night at the Theatre',
    emoji: '🎸',
    description: "Commit to an evening of live entertainment — theatre, live music, a comedy night, a gig. Shared live experiences are incomparably electric. Phones off. Eyes forward. Feel it together.",
    tips: [
      "Try something neither of you would normally choose",
      "Buy tickets in advance and pick seats properly",
      "Arrive early enough to have a drink and settle in",
      "Talk about it over a drink afterwards — first reactions are the best",
    ],
    tags: ['out', 'fun', 'moderate'],
  },

  'medium-activity': {
    id: 'medium-activity',
    type: 'result',
    title: 'The Experience Date',
    emoji: '🏺',
    description: "A class, an experience, something you've never done before. Pottery, cocktail making, axe throwing, a cookery class — something you'll both remember and probably laugh about forever.",
    tips: [
      "Book in advance — popular experiences fill up fast",
      "Go in with zero expectations and full enthusiasm",
      "You will be bad at it. That is entirely the point",
      "Keep whatever you make, however terrible it turns out",
    ],
    tags: ['out', 'creative', 'fun', 'moderate'],
  },

  'medium-outdoor': {
    id: 'medium-outdoor',
    type: 'result',
    title: 'The Golden Hour Escape',
    emoji: '🌅',
    description: "Travel somewhere with a proper view and watch the golden hour do what it does. Bring something to drink, find a good spot, and just be there together with nowhere to be.",
    tips: [
      "Check the sunset time and leave early enough to get there in time",
      "Pack a flask of something warm or cold drinks in a bag",
      "Find somewhere a little off the beaten track — it'll feel more like yours",
      "Photos, but not too many — save some of the moment for your own eyes",
    ],
    tags: ['out', 'outdoor', 'romantic'],
  },

  'medium-eat-drinks': {
    id: 'medium-eat-drinks',
    type: 'result',
    title: 'Dinner with Cocktails',
    emoji: '🥂',
    description: "A proper dinner with a cocktail bar worked in around it — before, after, or both. The best evenings are the ones with no fixed ending time.",
    tips: [
      "Find a good cocktail bar near a restaurant and book both",
      "Have aperitif cocktails before dinner, digestifs after",
      "Don't rush between places — linger",
      "Walk between them if you can",
    ],
    tags: ['out', 'romantic', 'moderate'],
  },

  'medium-mixed': {
    id: 'medium-mixed',
    type: 'result',
    title: 'The Evening Out',
    emoji: '🌃',
    description: "A full evening with room to breathe — dinner somewhere worth it, drinks somewhere good, maybe a walk in between. The kind of night that fills you up completely.",
    tips: [
      "Don't over-schedule — leave space for things to happen naturally",
      "Walk between venues wherever possible",
      "The best conversations happen in transit between places",
      "Agree on the last stop in advance so it doesn't turn into 'one more drink'",
    ],
    tags: ['out', 'fun', 'moderate'],
  },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // FAR OUT RESULTS
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  'far-dining': {
    id: 'far-dining',
    type: 'result',
    title: 'Destination Dining',
    emoji: '🥂',
    description: "Make a journey of it — go somewhere worth travelling for, book somewhere genuinely special, and commit to the full experience. Food this good deserves a proper occasion.",
    tips: [
      "Book well in advance — the best places fill up fast",
      "Dress for the occasion — it changes your whole state of mind",
      "Order the tasting menu if there is one",
      "Don't look at prices before you go — you already decided to spend it",
    ],
    tags: ['out', 'romantic', 'splash'],
  },

  'far-eat-budget': {
    id: 'far-eat-budget',
    type: 'result',
    title: 'Worth the Journey',
    emoji: '🚗',
    description: "A brilliant restaurant doesn't have to cost a fortune — and sometimes the best hidden gems are a bit of a journey. Tonight you're going to find one.",
    tips: [
      "Search 'best value restaurants [area]' and do the research properly",
      "A BYO restaurant can cut the bill significantly",
      "Go for the prix fixe or set menu where offered",
      "The journey there and back is part of the date — enjoy it",
    ],
    tags: ['out', 'budget-friendly'],
  },

  'far-show': {
    id: 'far-show',
    type: 'result',
    title: 'The Big Night Out',
    emoji: '🎤',
    description: "Get tickets, get dressed, get out. An event worth travelling for — a show, a concert, a night at a venue that makes the city feel exciting and alive.",
    tips: [
      "Book tickets in advance — don't leave this to chance",
      "Plan where you're eating before or after and make a reservation",
      "The getting ready part is half the date",
      "Make it the kind of night you'll still be talking about in ten years",
    ],
    tags: ['out', 'fun', 'splash'],
  },

  'far-adventure': {
    id: 'far-adventure',
    type: 'result',
    title: 'The Grand Adventure',
    emoji: '🥾',
    description: "Travel somewhere genuinely beautiful or wild, do something active, and come back tired in the best possible way. Adventure dates create the best stories.",
    tips: [
      "Research your destination properly and plan the route in advance",
      "Pack food and water — don't rely on finding somewhere",
      "Take photos, but not so many you forget to actually look up",
      "The drive or journey there is part of the date",
    ],
    tags: ['out', 'outdoor', 'active'],
  },

  'far-big-night': {
    id: 'far-big-night',
    type: 'result',
    title: 'The Grand Occasion',
    emoji: '🌟',
    description: "An evening worth the journey — dinner somewhere brilliant, drinks somewhere atmospheric, and the city feeling like it was laid on just for you.",
    tips: [
      "Plan the logistics in advance: booking, transport, getting home",
      "Pre-book everything: restaurant, bars, any show",
      "The best nights require the best planning",
      "End with something you'll remember — the view, the last cocktail, the walk to the station",
    ],
    tags: ['out', 'fun', 'splash'],
  },
};
