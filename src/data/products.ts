export type CategorySlug = "fruits" | "vegetables" | "dairy";
export type CategoryLabel = "Fruits" | "Vegetables" | "Dairy";

export type Category = {
  slug: CategorySlug;
  label: CategoryLabel;
  eyebrow: string;
  headline: string;
  description: string;
  image: string;
  count: string;
};

export type Product = {
  id: string;
  name: string;
  detail: string;
  category: CategoryLabel;
  price: number;
  unit: string;
  tag?: string;
  image: string;
  tone: string;
};

export const categories: Category[] = [
  {
    slug: "fruits",
    label: "Fruits",
    eyebrow: "SUNSHINE, IN SEASON",
    headline: "Fruit worth\nlooking forward to.",
    description: "Bright, juicy everyday favourites and seasonal finds, chosen for the good bits inside.",
    image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=1400&q=88&auto=format&fit=crop",
    count: "08 picks",
  },
  {
    slug: "vegetables",
    label: "Vegetables",
    eyebrow: "GREEN THINGS, GOOD THINGS",
    headline: "A fresher kind\nof everyday.",
    description: "Crisp greens, colourful roots and kitchen staples that make eating well feel easy.",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=1400&q=88&auto=format&fit=crop",
    count: "08 picks",
  },
  {
    slug: "dairy",
    label: "Dairy",
    eyebrow: "THE EVERYDAY ESSENTIALS",
    headline: "Good things\nfrom the fridge.",
    description: "Simple, comforting staples for breakfast tables, little recipes and everything between.",
    image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=1400&q=88&auto=format&fit=crop",
    count: "08 picks",
  },
];

export const products: Product[] = [
  // Fruits
  {
    id: "strawberries",
    name: "Ruby strawberries",
    detail: "Sweet, bright and picked at their best.",
    category: "Fruits",
    price: 169,
    unit: "250 g",
    tag: "In season",
    image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=900&q=85&auto=format&fit=crop",
    tone: "#f6e3df",
  },
  {
    id: "avocado",
    name: "Hass avocados",
    detail: "Creamy, ripe and ready for toast.",
    category: "Fruits",
    price: 129,
    unit: "2 pieces",
    tag: "Market favourite",
    image: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=900&q=85&auto=format&fit=crop",
    tone: "#e9eddb",
  },
  {
    id: "mango",
    name: "Alphonso mangoes",
    detail: "A fragrant little taste of summer.",
    category: "Fruits",
    price: 299,
    unit: "1 kg",
    tag: "Seasonal",
    image: "https://images.unsplash.com/photo-1553279768-865429fa0078?w=900&q=85&auto=format&fit=crop",
    tone: "#f5e7c9",
  },
  {
    id: "blueberries",
    name: "Blueberries",
    detail: "Little bursts of sweet-tart goodness.",
    category: "Fruits",
    price: 229,
    unit: "125 g",
    image: "https://images.unsplash.com/photo-1498557850523-fd3d118b962e?w=900&q=85&auto=format&fit=crop",
    tone: "#e5e6f1",
  },
  {
    id: "oranges",
    name: "Nagpur oranges",
    detail: "Sunny, citrusy and lovely by the glass.",
    category: "Fruits",
    price: 99,
    unit: "1 kg",
    image: "https://images.unsplash.com/photo-1547514701-42782101795e?w=900&q=85&auto=format&fit=crop",
    tone: "#f8ead8",
  },

  {
    id: "banana",
    name: "Golden bananas",
    detail: "Naturally sweet and ready for the breakfast bowl.",
    category: "Fruits",
    price: 59,
    unit: "6 pieces",
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=900&q=85&auto=format&fit=crop",
    tone: "#f5edc9",
  },
  {
    id: "green-grapes",
    name: "Seedless green grapes",
    detail: "Cool, crisp little bunches for easy snacking.",
    category: "Fruits",
    price: 139,
    unit: "500 g",
    image: "https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=900&q=85&auto=format&fit=crop",
    tone: "#e8edd8",
  },
  {
    id: "watermelon",
    name: "Sweet watermelon",
    detail: "A refreshing seasonal favourite for sharing.",
    category: "Fruits",
    price: 49,
    unit: "1 kg",
    image: "https://images.unsplash.com/photo-1563114773-84221bd62daa?w=900&q=85&auto=format&fit=crop",
    tone: "#f4e3df",
  },

  // Vegetables
  {
    id: "spinach",
    name: "Tender baby spinach",
    detail: "Washed, crisp leaves for everyday greens.",
    category: "Vegetables",
    price: 79,
    unit: "150 g",
    tag: "Fresh pick",
    image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=900&q=85&auto=format&fit=crop",
    tone: "#e3eadc",
  },
  {
    id: "tomatoes",
    name: "Vine tomatoes",
    detail: "Juicy, bright and full of flavour.",
    category: "Vegetables",
    price: 69,
    unit: "500 g",
    image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=900&q=85&auto=format&fit=crop",
    tone: "#f1dfd7",
  },
  {
    id: "broccoli",
    name: "Garden broccoli",
    detail: "Firm florets, ready for a quick roast.",
    category: "Vegetables",
    price: 89,
    unit: "300 g",
    image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=900&q=85&auto=format&fit=crop",
    tone: "#e0eadc",
  },
  {
    id: "carrots",
    name: "Sweet baby carrots",
    detail: "Naturally sweet with a lovely crunch.",
    category: "Vegetables",
    price: 59,
    unit: "500 g",
    image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=900&q=85&auto=format&fit=crop",
    tone: "#f4e4d6",
  },
  {
    id: "cucumber",
    name: "English cucumbers",
    detail: "Cool, crisp and wonderfully refreshing.",
    category: "Vegetables",
    price: 49,
    unit: "2 pieces",
    image: "https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=900&q=85&auto=format&fit=crop",
    tone: "#e0ebdb",
  },

  {
    id: "bell-peppers",
    name: "Colourful bell peppers",
    detail: "Sweet, crisp peppers for salads and quick sautés.",
    category: "Vegetables",
    price: 99,
    unit: "3 pieces",
    tag: "Colourful pick",
    image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=900&q=85&auto=format&fit=crop",
    tone: "#f1e3d9",
  },
  {
    id: "red-onions",
    name: "Red onions",
    detail: "A dependable kitchen staple with gentle sweetness.",
    category: "Vegetables",
    price: 45,
    unit: "500 g",
    image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=900&q=85&auto=format&fit=crop",
    tone: "#eee1df",
  },
  {
    id: "button-mushrooms",
    name: "Button mushrooms",
    detail: "Firm, delicate mushrooms for everyday cooking.",
    category: "Vegetables",
    price: 89,
    unit: "200 g",
    image: "https://images.unsplash.com/photo-1504545102780-26774c1bb073?w=900&q=85&auto=format&fit=crop",
    tone: "#ebe7df",
  },

  // Dairy
  {
    id: "milk",
    name: "Farm-style whole milk",
    detail: "Rich, creamy and gently pasteurised.",
    category: "Dairy",
    price: 89,
    unit: "1 litre",
    tag: "Daily essential",
    image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=900&q=85&auto=format&fit=crop",
    tone: "#e8edf1",
  },
  {
    id: "yogurt",
    name: "Greek-style yoghurt",
    detail: "Thick, tangy and naturally protein-rich.",
    category: "Dairy",
    price: 149,
    unit: "400 g",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=900&q=85&auto=format&fit=crop",
    tone: "#f1e9dd",
  },
  {
    id: "paneer",
    name: "Soft malai paneer",
    detail: "A fresh kitchen staple for favourite meals.",
    category: "Dairy",
    price: 119,
    unit: "200 g",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=900&q=85&auto=format&fit=crop",
    tone: "#eee9dc",
  },
  {
    id: "cheddar",
    name: "Mature cheddar",
    detail: "A mellow, savoury favourite for the fridge.",
    category: "Dairy",
    price: 219,
    unit: "200 g",
    image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=900&q=85&auto=format&fit=crop",
    tone: "#f3e5c9",
  },
  {
    id: "butter",
    name: "Cultured salted butter",
    detail: "Creamy, rich and lovely on warm toast.",
    category: "Dairy",
    price: 175,
    unit: "200 g",
    image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=900&q=85&auto=format&fit=crop",
    tone: "#f4edcf",
  },
  {
    id: "fresh-curd",
    name: "Homestyle fresh curd",
    detail: "Cool, mild and lovely alongside everyday meals.",
    category: "Dairy",
    price: 65,
    unit: "400 g",
    image: "https://images.unsplash.com/photo-1571212515416-fca6b6d6f4cb?w=900&q=85&auto=format&fit=crop",
    tone: "#f0ede4",
  },
  {
    id: "mozzarella",
    name: "Fresh mozzarella",
    detail: "Soft, milky cheese for salads and warm toast.",
    category: "Dairy",
    price: 189,
    unit: "200 g",
    image: "https://images.unsplash.com/photo-1559561853-08451507cbe7?w=900&q=85&auto=format&fit=crop",
    tone: "#f4f0e2",
  },
  {
    id: "fresh-cream",
    name: "Fresh cooking cream",
    detail: "A smooth finishing touch for sauces and desserts.",
    category: "Dairy",
    price: 115,
    unit: "250 ml",
    image: "https://images.unsplash.com/photo-1517093157656-b9eccef91cb1?w=900&q=85&auto=format&fit=crop",
    tone: "#f1ede2",
  },
];

export const getCategory = (slug: string) => categories.find((category) => category.slug === slug);
