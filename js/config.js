/**
 * Bellaz Treat N More — Central Configuration
 * Edit this file to customize brand identity, contact details, pricing, catalog, and policies.
 */

const BAKERY_CONFIG = {
  brandName: "Bellaz",
  brandFullName: "Bellaz Treat N More",
  brandTagline: "Taste of Goodness — Bespoke Couture Cakes & Artisan Treats",
  bakerName: "Chef Bellaz",
  bakerRole: "Founder & CEO, Bellaz Treat N More",
  phone: "+234 806 419 3036",
  whatsappNumber: "2348064193036",
  email: "hello@bellaztreatnmore.com",
  addressLine1: "842 Pâtisserie Boulevard, Design District",
  addressLine2: "New York, NY 10014",
  mapsUrl: "https://maps.google.com/?q=Design+District+New+York+NY",
  instagramHandle: "@bellaz.treatnmore",
  instagramUrl: "https://instagram.com/",
  tiktokHandle: "@bellaz.treatnmore",
  tiktokUrl: "https://tiktok.com/",
  currency: "$",
  openingHours: [
    { days: "Tuesday – Friday", hours: "9:00 AM – 6:30 PM" },
    { days: "Saturday", hours: "9:00 AM – 5:00 PM" },
    { days: "Sunday", hours: "10:00 AM – 3:00 PM (Pre-Booked Pickups & Events)" },
    { days: "Monday", hours: "Closed for Prep & Consultations" }
  ],

  // Categories for Menu Filtering
  categories: [
    { id: "all", label: "All Creations" },
    { id: "pastries-treats", label: "Pastries & Small Chops" },
    { id: "drinks-parfaits", label: "Parfaits, Yogurt & Zobo" },
    { id: "birthday", label: "Birthday Cakes" },
    { id: "wedding", label: "Wedding Cakes" },
    { id: "luxury", label: "Luxury Cakes" },
    { id: "dessert-boxes", label: "Cupcakes & Treat Boxes" },
    { id: "custom", label: "Custom Cakes" }
  ],

  // Occasion-Based Shopping Cards
  occasions: [
    { id: "birthday", icon: "🎂", title: "Birthday", subtitle: "Milestone & bespoke parties", filterCategory: "birthday" },
    { id: "wedding", icon: "💍", title: "Wedding", subtitle: "Tiered couture centerpieces", filterCategory: "wedding" },
    { id: "anniversary", icon: "❤️", title: "Anniversary", subtitle: "Romantic luxury cakes", filterCategory: "luxury" },
    { id: "baby-shower", icon: "👶", title: "Baby Shower", subtitle: "Gentle pastels & sweet treats", filterCategory: "birthday" },
    { id: "graduation", icon: "🎓", title: "Graduation", subtitle: "Small chops & celebration boxes", filterCategory: "pastries-treats" },
    { id: "celebration", icon: "🎉", title: "Celebration", subtitle: "Pastries, parfaits & Zobo packs", filterCategory: "pastries-treats" },
    { id: "mothers-day", icon: "💐", title: "Mother's Day", subtitle: "Parfaits & treat gift boxes", filterCategory: "drinks-parfaits" },
    { id: "christmas", icon: "🎄", title: "Christmas", subtitle: "Holiday hampers & platters", filterCategory: "dessert-boxes" },
    { id: "corporate", icon: "✨", title: "Corporate Events", subtitle: "Sandwiches, chops & VIP cakes", filterCategory: "pastries-treats" }
  ],

  // Full Cake Catalogue
  products: [
    {
      id: "regal-botanical-wedding",
      name: "The Regal Botanical Tiered Cake",
      category: "wedding",
      occasions: ["wedding", "anniversary", "corporate"],
      type: "Multi-Tier Couture",
      flavors: ["Madagascar Vanilla Bean", "Champagne & Wild Strawberry", "Meyer Lemon & Lavender"],
      sizes: [
        { label: "2-Tier (30–40 guests)", price: 340 },
        { label: "3-Tier (70–85 guests)", price: 580 },
        { label: "4-Tier (110+ guests)", price: 820 }
      ],
      startingPrice: 340,
      image: "images/hero_wedding_cake.jpg",
      alt: "Four-tier ivory and blush wedding cake decorated with handcrafted sugar roses and edible gold leaf",
      badge: "Signature Wedding",
      shortDesc: "Sculptured ivory Swiss meringue tiers finished with hand-crafted sugar roses and 24K edible gold leaf.",
      fullDesc: "Designed as an unforgettable centerpiece for weddings and grand milestone receptions. Three generous layers of tender sponge per tier, filled with delicate fruit compotes or velvety buttercream, and finished in warm ivory and soft blush textures.",
      allergens: "Contains wheat, dairy, eggs. Gluten-friendly & eggless options available on request.",
      leadTime: "4–6 weeks recommended"
    },
    {
      id: "pastel-lambeth-birthday",
      name: "Pastel Dream Lambeth Cake",
      category: "birthday",
      occasions: ["birthday", "celebration", "baby-shower"],
      type: "Vintage Piped Cake",
      flavors: ["Madagascar Vanilla Bean", "Strawberry Shortcake", "Red Velvet Buttermilk"],
      sizes: [
        { label: "6-inch Tall (12–16 guests)", price: 145 },
        { label: "8-inch Tall (22–28 guests)", price: 195 },
        { label: "2-Tier (32–42 guests)", price: 295 }
      ],
      startingPrice: 145,
      image: "images/birthday_luxury_cake.jpg",
      alt: "Two-tier lavender and blush pink Lambeth piped birthday cake topped with macarons and berries",
      badge: "Most Requested",
      shortDesc: "Romantic scalloped Lambeth piping adorned with French macarons, edible pearls, and seasonal berries.",
      fullDesc: "A nostalgic yet thoroughly modern celebration cake. Hand-piped ruffled garlands in soft pastel tones paired with freshly baked almond macarons and organic berries. Customizable in any pastel or bold palette.",
      allergens: "Contains wheat, dairy, eggs, tree nuts (macarons).",
      leadTime: "10–14 days recommended"
    },
    {
      id: "midnight-noir-ganache",
      name: "Midnight Noir Belgian Ganache",
      category: "luxury",
      occasions: ["birthday", "anniversary", "corporate", "celebration"],
      type: "Signature Single Tier",
      flavors: ["70% Belgian Dark Chocolate", "Salted Caramel Espresso", "Hazelnut Praline Crunch"],
      sizes: [
        { label: "6-inch (12–15 guests)", price: 135 },
        { label: "8-inch (20–26 guests)", price: 185 },
        { label: "10-inch (30–38 guests)", price: 245 }
      ],
      startingPrice: 135,
      image: "images/chocolate_drip_cake.jpg",
      alt: "Rich dark chocolate ganache drip cake topped with blackberries, fresh figs, hazelnuts, and gold leaf shards",
      badge: "Chocolate Lover's Pick",
      shortDesc: "Rich dark cocoa sponge draped in mirror Belgian chocolate ganache, fresh figs, blackberries, and roasted hazelnuts.",
      fullDesc: "Crafted for true chocolate connoisseurs. Moist dark fudge sponge layered with house-roasted hazelnut praline and whipped dark chocolate ganache, crowned with tempered chocolate shards and gold leaf.",
      allergens: "Contains wheat, dairy, eggs, hazelnuts.",
      leadTime: "5–7 days recommended"
    },
    {
      id: "parisian-cupcake-box",
      name: "The Couture Cupcake & Macaron Box",
      category: "dessert-boxes",
      occasions: ["mothers-day", "birthday", "corporate", "celebration", "graduation", "christmas"],
      type: "Gift & Treat Box",
      flavors: ["Assorted Signature Quartet", "Belgian Chocolate & Caramel", "Rose Pistachio & Vanilla"],
      sizes: [
        { label: "Box of 12 (6 Cupcakes + 6 Macarons)", price: 68 },
        { label: "Grand Box of 24 Assorted", price: 125 },
        { label: "Event Tower of 48 Treats", price: 235 }
      ],
      startingPrice: 68,
      image: "images/cupcake_deluxe_box.jpg",
      alt: "Luxury cream gift box filled with floral-piped gourmet cupcakes and pastel French macarons",
      badge: "Gifting Favorite",
      shortDesc: "Hand-piped floral cupcakes and Parisian almond macarons nestled in an embossed keepsake box.",
      fullDesc: "Ideal for birthdays, hostess gifts, corporate appreciation, and dessert bars. Each box is tied with satin ribbon and includes a handwritten calligraphy gift card.",
      allergens: "Contains wheat, dairy, eggs, almonds, pistachios.",
      leadTime: "3–5 days recommended"
    },
    {
      id: "bespoke-studio-commission",
      name: "Fully Bespoke Custom Cake by Chef Bellaz",
      category: "custom",
      occasions: ["wedding", "birthday", "anniversary", "corporate", "graduation", "baby-shower"],
      type: "Custom Commission",
      flavors: ["Madagascar Vanilla Bean", "Red Velvet Buttermilk", "Belgian Dark Chocolate", "Your Custom Pairing"],
      sizes: [
        { label: "Custom Single Tier", price: 145 },
        { label: "Custom Multi-Tier", price: 320 }
      ],
      startingPrice: 145,
      image: "images/baker_portrait.jpg",
      alt: "Chef Bellaz hand-crumb coating a bespoke celebration cake in the studio",
      badge: "Handcrafted by Chef Bellaz",
      shortDesc: "Bring us your mood board, color palette, or wildest celebration dream—Chef Bellaz sculpts it fresh from scratch.",
      fullDesc: "Collaborate directly with Chef Bellaz to create a one-of-a-kind cake tailored to your theme, guest count, and palate.",
      allergens: "Custom dietary recipes available (Gluten-Friendly, Eggless, Vegan).",
      leadTime: "2–4 weeks recommended"
    },
    {
      id: "bellaz-assorted-pastry-box",
      name: "Bellaz Assorted Golden Pastry Box",
      category: "pastries-treats",
      occasions: ["birthday", "celebration", "corporate", "graduation", "mothers-day"],
      type: "Artisan Pastry Box",
      flavors: ["Glazed Jam Doughnuts", "Spiced Beef Meat Pies", "Seasoned Sausage Rolls"],
      sizes: [
        { label: "Standard Box (18 pieces)", price: 45 },
        { label: "Party Box (36 pieces)", price: 85 }
      ],
      startingPrice: 45,
      image: "images/bellaz_pastry_box.jpg",
      alt: "Box of freshly baked golden doughnuts, crimped meat pies, and flaky sausage rolls",
      badge: "Bellaz Signature",
      shortDesc: "Pillow-soft golden doughnuts, fork-crimped savoury meat pies, and flaky scored sausage rolls packed fresh.",
      fullDesc: "Our most popular savoury-and-sweet crowd pleaser for office meetings, family brunches, and celebrations. Every pastry is baked golden in-house with rich butter pastry and seasoned fillings.",
      allergens: "Contains wheat, dairy, eggs.",
      leadTime: "24–48 hours recommended"
    },
    {
      id: "bellaz-small-chops-platter",
      name: "Bellaz Small Chops Party Platter",
      category: "pastries-treats",
      occasions: ["birthday", "wedding", "corporate", "celebration", "graduation"],
      type: "Event Small Chops",
      flavors: ["Crispy Spring Rolls", "Spiced Samosas", "Golden Puff-Puff"],
      sizes: [
        { label: "Host Box (Serves 10–15)", price: 55 },
        { label: "Grand Event Box (Serves 25–30)", price: 105 }
      ],
      startingPrice: 55,
      image: "images/bellaz_small_chops.jpg",
      alt: "White pastry platter box packed with crispy golden spring rolls, samosas, and puff-puff",
      badge: "Party Favorite",
      shortDesc: "Crispy golden spring rolls, flaky vegetable & beef samosas, and fluffy warm puff-puff made fresh for events.",
      fullDesc: "Guaranteed to disappear first at every party. Hand-rolled spring rolls and samosas fried crisp alongside irresistibly airy, golden puff-puff.",
      allergens: "Contains wheat, sesame/soy (spring roll filling).",
      leadTime: "24–48 hours recommended"
    },
    {
      id: "bellaz-golden-meat-pies",
      name: "Golden Flaky Nigerian Meat Pies",
      category: "pastries-treats",
      occasions: ["celebration", "corporate", "birthday"],
      type: "Savoury Bakery Classic",
      flavors: ["Classic Minced Beef & Potato", "Spicy Chicken & Herbs"],
      sizes: [
        { label: "Box of 6 Meat Pies", price: 24 },
        { label: "Box of 12 Meat Pies", price: 45 }
      ],
      startingPrice: 24,
      image: "images/bellaz_meat_pies.jpg",
      alt: "Close-up of flaky golden fork-crimped meat pies on parchment paper",
      badge: "Freshly Baked",
      shortDesc: "Buttery shortcrust pockets crimped by hand and generously stuffed with rich, slow-simmered beef and diced vegetables.",
      fullDesc: "Crisp, golden egg-washed crust that melts in the mouth, paired with tender seasoned minced beef, potatoes, and carrots.",
      allergens: "Contains wheat, dairy, eggs.",
      leadTime: "24 hours recommended"
    },
    {
      id: "bellaz-club-sandwiches",
      name: "Fresh Gourmet Club Sandwiches Box",
      category: "pastries-treats",
      occasions: ["corporate", "celebration", "birthday", "graduation"],
      type: "Executive Lunch & Picnic",
      flavors: ["Chicken Mayo & Garden Greens", "Egg Salad & Sweet Peppers"],
      sizes: [
        { label: "Box of 12 Individually Wrapped Halves", price: 42 },
        { label: "Corporate Box of 24 Halves", price: 78 }
      ],
      startingPrice: 42,
      image: "images/bellaz_sandwiches.jpg",
      alt: "Neatly wrapped crustless club sandwiches with fresh fillings in a bakery box",
      badge: "Office & Events",
      shortDesc: "Soft crustless club sandwiches layered with creamy seasoned chicken, crisp greens, and sweet peppers, hygienically wrapped.",
      fullDesc: "Prepared fresh the morning of delivery and individually sealed for effortless serving at corporate conferences, bridal prep mornings, and picnics.",
      allergens: "Contains wheat, eggs, dairy.",
      leadTime: "24 hours recommended"
    },
    {
      id: "bellaz-berry-granola-parfait",
      name: "Berry & Granola Greek Yogurt Parfait",
      category: "drinks-parfaits",
      occasions: ["mothers-day", "birthday", "corporate", "celebration"],
      type: "Fresh Layered Parfait",
      flavors: ["Honey Berry & Toasted Granola", "Strawberry Blueberry Crunch"],
      sizes: [
        { label: "Set of 4 Parfait Cups", price: 32 },
        { label: "Event Pack of 10 Cups", price: 75 }
      ],
      startingPrice: 32,
      image: "images/bellaz_parfait.jpg",
      alt: "Layered clear cups of creamy Greek yogurt, crunchy granola, fresh blueberries, strawberries, and honey",
      badge: "Wholesome & Fresh",
      shortDesc: "Velvety Bellaz Greek yogurt layered with honey-toasted oat granola, fresh blueberries, diced strawberries, and pure honey.",
      fullDesc: "A refreshing, guilt-free indulgence packed with rich protein, crisp toasted oats, and vibrant berries—beautifully layered and sealed for immediate enjoyment.",
      allergens: "Contains dairy (yogurt), oats, honey. Nut-free granola option on request.",
      leadTime: "24 hours recommended"
    },
    {
      id: "bellaz-creamy-greek-yogurt",
      name: "Bellaz Sweetened Creamy Greek Yogurt",
      category: "drinks-parfaits",
      occasions: ["celebration", "mothers-day", "birthday"],
      type: "Chilled Artisan Dairy",
      flavors: ["Sweetened Creamy Classic", "Vanilla Bean Light"],
      sizes: [
        { label: "500ml Family Tub", price: 14 },
        { label: "1 Litre Value Tub", price: 24 },
        { label: "Bundle of 4 × 500ml Tubs", price: 50 }
      ],
      startingPrice: 14,
      image: "images/bellaz_greek_yogurt.jpg",
      alt: "Chilled tub of Bellaz Foods Sweetened Creamy Greek Yogurt beside fresh blueberries and honey",
      badge: "100% Natural",
      shortDesc: "Thick, velvety low-fat Greek yogurt rich in protein—100% natural with zero preservatives.",
      fullDesc: "Cultured in small batches for unmatched creaminess and subtle sweetness. Enjoy straight from the chilled tub or top with fresh fruit and granola.",
      allergens: "Contains milk/dairy.",
      leadTime: "Same-day / Next-day availability"
    },
    {
      id: "bellaz-fruity-zobo-drink",
      name: "Bellaz 100% Organic Fruity Zobo Drink",
      category: "drinks-parfaits",
      occasions: ["birthday", "wedding", "celebration", "corporate", "christmas"],
      type: "Chilled Botanical Drink",
      flavors: ["Pineapple, Watermelon & Ginger Hibiscus", "Spiced Citrus Berry Zobo"],
      sizes: [
        { label: "Pack of 6 Chilled Bottles", price: 22 },
        { label: "Party Carton of 12 Bottles", price: 40 },
        { label: "Event Crate of 24 Bottles", price: 76 }
      ],
      startingPrice: 22,
      image: "images/bellaz_zobo.jpg",
      alt: "Six chilled bottles of Bellaz Foods 100% Organic Fruity Zobo Drink on marble counter",
      badge: "100% Organic",
      shortDesc: "Chilled, naturally brewed hibiscus infused with fresh pineapple, watermelon, ginger, and aromatic spices.",
      fullDesc: "Refreshing, vibrant, and crafted with 100% natural fruit infusions and zero artificial sweeteners or preservatives—the perfect chilled pairing for pastries and small chops.",
      allergens: "Naturally dairy-free, vegan & gluten-free.",
      leadTime: "Same-day / 24 hours recommended"
    }
  ],

  // Custom Cake Builder Options
  builder: {
    occasions: [
      { id: "Birthday", label: "Birthday Celebration", price: 0 },
      { id: "Wedding", label: "Wedding / Reception", price: 35 },
      { id: "Anniversary", label: "Anniversary", price: 0 },
      { id: "Baby Shower", label: "Baby Shower / Gender Reveal", price: 0 },
      { id: "Graduation", label: "Graduation", price: 0 },
      { id: "Corporate Event", label: "Corporate / Brand Gala", price: 25 }
    ],
    sizes: [
      { id: "6-inch", label: "6-inch (12–16 guests)", basePrice: 120 },
      { id: "8-inch", label: "8-inch (20–28 guests)", basePrice: 165 },
      { id: "10-inch", label: "10-inch (32–42 guests)", basePrice: 225 }
    ],
    tiers: [
      { id: "1", label: "1 Tier", multiplier: 1, extraHeightPx: 0 },
      { id: "2", label: "2 Tiers", multiplier: 1.85, extraHeightPx: 1 },
      { id: "3", label: "3 Tiers", multiplier: 2.85, extraHeightPx: 2 },
      { id: "4", label: "4 Tiers (Grand)", multiplier: 3.9, extraHeightPx: 3 }
    ],
    flavors: [
      { id: "Madagascar Vanilla Bean", label: "Madagascar Vanilla Bean", price: 0 },
      { id: "70% Belgian Dark Chocolate", label: "70% Belgian Dark Chocolate", price: 10 },
      { id: "Crimson Red Velvet", label: "Crimson Red Velvet", price: 10 },
      { id: "Meyer Lemon & Lavender", label: "Meyer Lemon & Lavender", price: 15 },
      { id: "Champagne & Wild Strawberry", label: "Champagne & Wild Strawberry", price: 25 },
      { id: "Salted Caramel Praline", label: "Salted Caramel Praline", price: 18 }
    ],
    fillings: [
      { id: "Vanilla Bean Buttercream", label: "Vanilla Bean Buttercream", price: 0 },
      { id: "Wild Raspberry Compote", label: "Wild Raspberry Compote", price: 18 },
      { id: "Whipped Chocolate Ganache", label: "Whipped Chocolate Ganache", price: 20 },
      { id: "Passionfruit Curd", label: "Tropical Passionfruit Curd", price: 22 },
      { id: "Sea Salt Caramel Cream", label: "Sea Salt Caramel Cream", price: 18 },
      { id: "Mascarpone Berry Mousse", label: "Mascarpone Berry Mousse", price: 24 }
    ],
    frostings: [
      { id: "Swiss Meringue Buttercream", label: "Swiss Meringue Buttercream", price: 0 },
      { id: "Whipped Cream Cheese Silk", label: "Whipped Cream Cheese Silk", price: 12 },
      { id: "Dark Chocolate Velvet Ganache", label: "Dark Chocolate Velvet Ganache", price: 20 },
      { id: "Satin Smooth Fondant", label: "Satin Smooth Fondant", price: 35 }
    ],
    colors: [
      { id: "Ivory Cream", hex: "#F8F3E9", rim: "#E5D8C0" },
      { id: "Soft Blush", hex: "#F2D7D5", rim: "#DDAFA9" },
      { id: "Champagne Gold", hex: "#EADBC0", rim: "#C59B51" },
      { id: "Dusty Lavender", hex: "#DFD5E8", rim: "#B5A2C9" },
      { id: "Sage Whisper", hex: "#DDE5DC", rim: "#9FB39D" },
      { id: "Cocoa Noir", hex: "#433027", rim: "#2A1E17" },
      { id: "Sky Pastel", hex: "#DAE7F0", rim: "#9EBBD1" }
    ],
    decorations: [
      { id: "Minimalist Textured", label: "Modern Textured Finish", price: 0 },
      { id: "Lambeth Piping", label: "Royal Lambeth Ruffle Piping", price: 45 },
      { id: "Fresh Organic Florals", label: "Fresh Organic Florals & Greenery", price: 55 },
      { id: "24K Gold Leaf & Sails", label: "24K Gold Leaf & Wafer Sails", price: 48 },
      { id: "Ganache Drip & Berries", label: "Mirror Ganache Drip & Fresh Berries", price: 38 },
      { id: "Sugar Flowers & Macarons", label: "Handcrafted Sugar Florals & Macarons", price: 75 }
    ],
    toppers: [
      { id: "None", label: "No Topper (Clean Finish)", price: 0 },
      { id: "Gold Acrylic Script", label: "Gold Mirror Acrylic Script", price: 18 },
      { id: "Floral Crown", label: "Botanical Floral Crown", price: 28 },
      { id: "Edible Pearl Halo", label: "Delicate Pearl & Macaron Crown", price: 25 },
      { id: "Custom Monogram", label: "Bespoke Gold Monogram Crest", price: 32 }
    ]
  },

  // Special Offers (Honest, Zero Fake Scarcity)
  offers: [
    {
      tag: "Wedding Consultation",
      title: "Luxury Cake Tasting Flight",
      desc: "Sampling 5 signature sponge & filling pairings in an embossed keepsake box before finalizing your wedding tiers.",
      highlight: "Complimentary tasting credit applied when booking a 3+ tier wedding cake.",
      ctaLabel: "Book Tasting Box",
      presetProduct: "regal-botanical-wedding"
    },
    {
      tag: "Birthday Suite",
      title: "The Celebration Duo Bundle",
      desc: "Pair any 8-inch signature birthday cake with a matching dozen of floral cupcakes in your coordinated color theme.",
      highlight: "Save 12% compared to ordering separately.",
      ctaLabel: "Explore Birthday Suite",
      presetProduct: "pastel-lambeth-birthday"
    },
    {
      tag: "Corporate & Gifting",
      title: "Executive & Event Dessert Boxes",
      desc: "Curated Parisian macaron & artisan cupcake boxes featuring custom ribbon colors and optional branded gift notes.",
      highlight: "Preferred pricing available on orders of 10+ boxes.",
      ctaLabel: "Inquire for Events",
      presetProduct: "parisian-cupcake-box"
    }
  ],

  // Gallery Items (8 Real Bellaz Photos + 4 Signature Cake Styles)
  gallery: [
    { src: "images/baker_portrait.jpg", category: "bts", caption: "Chef Bellaz Hand-Crumb Coating a Celebration Cake in Our Studio", alt: "Chef Bellaz crumb-coating a cream cake on a turntable" },
    { src: "images/bellaz_pastry_box.jpg", category: "treats", caption: "Bellaz Golden Pastry Box: Doughnuts, Meat Pies & Sausage Rolls", alt: "Golden doughnuts, meat pies, and sausage rolls in bakery box" },
    { src: "images/bellaz_small_chops.jpg", category: "treats", caption: "Small Chops Party Box: Crispy Spring Rolls, Samosas & Puff-Puff", alt: "Party platter of spring rolls, samosas, and puff-puff" },
    { src: "images/bellaz_parfait.jpg", category: "treats", caption: "Fresh Berry & Granola Greek Yogurt Parfait Cups with Honey Drizzle", alt: "Berry and granola Greek yogurt parfait cups" },
    { src: "images/bellaz_zobo.jpg", category: "treats", caption: "Bellaz Foods 100% Organic Chilled Fruity Zobo Drink Bottles", alt: "Chilled bottles of Bellaz Foods Fruity Zobo Drink" },
    { src: "images/bellaz_greek_yogurt.jpg", category: "treats", caption: "Bellaz Foods Sweetened Creamy Greek Yogurt (Zero Preservatives)", alt: "Bellaz Foods Sweetened Creamy Greek Yogurt tub" },
    { src: "images/bellaz_sandwiches.jpg", category: "treats", caption: "Freshly Prepared & Wrapped Gourmet Club Sandwiches Box", alt: "Individually wrapped gourmet club sandwiches box" },
    { src: "images/bellaz_meat_pies.jpg", category: "treats", caption: "Golden Hand-Crimped Flaky Meat Pies Fresh Out of the Oven", alt: "Flaky golden meat pies on parchment" },
    { src: "images/hero_wedding_cake.jpg", category: "wedding", caption: "4-Tier Ivory Botanical Wedding Centerpiece with 24K Gold Foil", alt: "Four-tier luxury botanical wedding cake" },
    { src: "images/birthday_luxury_cake.jpg", category: "birthday", caption: "Lavender & Blush Vintage Lambeth Birthday Cake with Macarons", alt: "Pastel Lambeth piped birthday cake" },
    { src: "images/chocolate_drip_cake.jpg", category: "luxury", caption: "Midnight Noir 70% Valrhona Dark Chocolate Drip & Fresh Figs", alt: "Dark chocolate ganache drip cake with blackberries and figs" },
    { src: "images/cupcake_deluxe_box.jpg", category: "cupcakes", caption: "Couture Gift Box: Floral Cupcakes & Parisian Almond Macarons", alt: "Luxury gift box of cupcakes and macarons" }
  ],

  // Client Testimonials (Customizable with real client feedback)
  testimonials: [
    {
      id: 1,
      name: "Victoria & Alexander M.",
      initials: "VM",
      occasion: "Wedding Cake • 3-Tier Botanical",
      rating: 5,
      quote: "Bellaz created the visual centerpiece of our entire reception. Our guests could not stop talking about the champagne strawberry sponge—it tasted light, fresh, and completely unforgettable."
    },
    {
      id: 2,
      name: "Elena R.",
      initials: "ER",
      occasion: "30th Birthday • Pastel Lambeth",
      rating: 5,
      quote: "Ordering through the custom builder was effortless, and the final cake exceeded every expectation. The delicate ruffle piping and fresh macarons made the whole evening feel magical."
    },
    {
      id: 3,
      name: "Marcus V.",
      initials: "MV",
      occasion: "Corporate Dinner • Midnight Noir",
      rating: 5,
      quote: "Flawless presentation, punctual chilled delivery, and deeply rich Belgian chocolate without being overly sweet. Every executive at our table asked for the bakery's card."
    },
    {
      id: 4,
      name: "Amara K.",
      initials: "AK",
      occasion: "Baby Shower • Cloud & Starlight",
      rating: 5,
      quote: "Warm, patient communication from start to finish. She matched the exact sage and cream hues from our invitation suite, and every last crumb disappeared."
    }
  ],

  // Delivery & Ordering Policies
  deliveryInfo: [
    {
      icon: "📍",
      title: "Delivery Zones & White-Glove Setup",
      text: "Hand-delivered in climate-controlled vehicles across Manhattan, Brooklyn, Queens, and surrounding Tri-State venues within 30 miles. Multi-tier cakes include on-site setup."
    },
    {
      icon: "🚗",
      title: "Transparent Delivery Fees",
      text: "Local studio delivery starts at $25 within 10 miles. Extended venue delivery and on-site floral styling are quoted clearly by distance before you confirm."
    },
    {
      icon: "🏡",
      title: "Complimentary Studio Pickup",
      text: "Collect your chilled, travel-boxed cake directly from our Design District studio during scheduled pickup windows with easy curbside loading."
    },
    {
      icon: "🗓️",
      title: "Order Lead Times & Availability",
      text: "Signature cakes & boxes require 3–7 days notice; custom sculpted cakes 2–3 weeks; tiered weddings 4–8 weeks. Limited ready-to-celebrate boxes may be available upon WhatsApp inquiry."
    }
  ]
};

if (typeof window !== "undefined") {
  window.BAKERY_CONFIG = BAKERY_CONFIG;
}
