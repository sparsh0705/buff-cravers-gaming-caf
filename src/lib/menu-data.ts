import bossBurger from "@/assets/food-boss-burger.jpg";
import chickenBurger from "@/assets/food-chicken-burger.jpg";
import paneerBurger from "@/assets/food-paneer-burger.jpg";
import pepperoni from "@/assets/food-pizza-pepperoni.jpg";
import paneerPizza from "@/assets/food-pizza-paneer.jpg";
import fries from "@/assets/food-loaded-fries.jpg";
import wings from "@/assets/food-wings.jpg";
import nachos from "@/assets/food-nachos.jpg";
import garlicBread from "@/assets/food-garlic-bread.jpg";
import manaShake from "@/assets/food-mana-shake.jpg";
import lemonade from "@/assets/food-blue-lemonade.jpg";
import peachTea from "@/assets/food-peach-tea.jpg";
import cappuccino from "@/assets/food-cappuccino.jpg";
import coldCoffee from "@/assets/food-cold-coffee.jpg";
import caramelLatte from "@/assets/food-caramel-latte.jpg";
import combo from "@/assets/food-combo.jpg";

export type MenuCategory = "burgers" | "pizza" | "sides" | "drinks" | "coffee" | "combos";
export type MenuFilter = "all" | MenuCategory;

export const MENU_FILTERS: { id: MenuFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "burgers", label: "Burgers" },
  { id: "pizza", label: "Pizza" },
  { id: "sides", label: "Sides" },
  { id: "drinks", label: "Drinks" },
  { id: "coffee", label: "Coffee" },
  { id: "combos", label: "Combos" },
];

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  image: string;
  imageAlt: string;
  veg: boolean;
  allergens?: string[];
  tag?: string;
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "boss-burger",
    name: "The Boss Burger",
    description: "Double patty, cheese, caramelised onions and house sauce on a toasted brioche bun.",
    price: 249,
    category: "burgers",
    image: bossBurger,
    imageAlt: "Double smash burger with melted cheddar and caramelised onions",
    veg: false,
    allergens: ["Gluten", "Dairy"],
    tag: "Signature",
  },
  {
    id: "hot-honey-chicken",
    name: "Hot Honey Chicken Burger",
    description: "Buttermilk fried chicken, chilli honey mayo, pickles and crunchy slaw.",
    price: 229,
    category: "burgers",
    image: chickenBurger,
    imageAlt: "Crispy fried chicken burger with pickles and slaw",
    veg: false,
    allergens: ["Gluten", "Dairy"],
  },
  {
    id: "smoked-paneer-burger",
    name: "Smoked Paneer Burger",
    description: "Char-grilled smoked paneer slab, red onion, lettuce and mint mayo.",
    price: 199,
    category: "burgers",
    image: paneerBurger,
    imageAlt: "Grilled paneer burger with lettuce and mint mayo on a sesame bun",
    veg: true,
    allergens: ["Gluten", "Dairy"],
  },
  {
    id: "pepperoni-pizza",
    name: "Chicken Pepperoni Pizza",
    description: "Stone-baked crust, San Marzano-style tomato, mozzarella and crisp chicken pepperoni.",
    price: 349,
    category: "pizza",
    image: pepperoni,
    imageAlt: "Pepperoni pizza with bubbling mozzarella on a wooden board",
    veg: false,
    allergens: ["Gluten", "Dairy"],
  },
  {
    id: "tandoori-paneer-pizza",
    name: "Tandoori Paneer Pizza",
    description: "Tandoori-spiced paneer, peppers, red onion, mozzarella and fresh coriander.",
    price: 329,
    category: "pizza",
    image: paneerPizza,
    imageAlt: "Pizza topped with tandoori paneer cubes, peppers and coriander",
    veg: true,
    allergens: ["Gluten", "Dairy"],
  },
  {
    id: "gg-loaded-fries",
    name: "GG Loaded Fries",
    description: "Crispy fries smothered in cheese sauce, jalapeños, spring onion and crunchy bits.",
    price: 169,
    category: "sides",
    image: fries,
    imageAlt: "Bowl of loaded fries with cheese sauce and jalapeños",
    veg: true,
    allergens: ["Dairy"],
    tag: "Fan favourite",
  },
  {
    id: "peri-peri-wings",
    name: "Peri-Peri Wings (6 pc)",
    description: "Glossy peri-peri glazed chicken wings with a cool garlic dip.",
    price: 249,
    category: "sides",
    image: wings,
    imageAlt: "Peri-peri chicken wings in a black bowl with dip",
    veg: false,
    allergens: ["Dairy"],
  },
  {
    id: "loaded-nachos",
    name: "Loaded Nachos",
    description: "Tortilla chips, melted cheese, salsa, sour cream and pickled jalapeños.",
    price: 189,
    category: "sides",
    image: nachos,
    imageAlt: "Nachos topped with cheese, salsa and sour cream",
    veg: true,
    allergens: ["Dairy"],
  },
  {
    id: "cheesy-garlic-bread",
    name: "Cheesy Garlic Bread",
    description: "Sourdough slices with garlic butter, mozzarella and herbs. Four pieces.",
    price: 149,
    category: "sides",
    image: garlicBread,
    imageAlt: "Cheesy garlic bread slices on a dark board",
    veg: true,
    allergens: ["Gluten", "Dairy"],
  },
  {
    id: "mana-shake",
    name: "Mana Shake",
    description: "Thick blueberry and blackcurrant shake topped with whipped cream.",
    price: 179,
    category: "drinks",
    image: manaShake,
    imageAlt: "Tall violet blueberry milkshake with whipped cream",
    veg: true,
    allergens: ["Dairy"],
    tag: "Signature",
  },
  {
    id: "electric-lemonade",
    name: "Electric Lemonade",
    description: "Blue curaçao syrup, fresh lemon, mint and soda. Alcohol-free.",
    price: 129,
    category: "drinks",
    image: lemonade,
    imageAlt: "Bright blue lemonade with ice, mint and a lemon slice",
    veg: true,
  },
  {
    id: "peach-iced-tea",
    name: "Peach Iced Tea",
    description: "House-brewed black tea shaken with peach and a squeeze of lime.",
    price: 119,
    category: "drinks",
    image: peachTea,
    imageAlt: "Peach iced tea with fresh peach slices",
    veg: true,
  },
  {
    id: "cappuccino",
    name: "Cappuccino",
    description: "Double espresso with velvety steamed milk. Ask for oat milk.",
    price: 139,
    category: "coffee",
    image: cappuccino,
    imageAlt: "Cappuccino with latte art in a black cup",
    veg: true,
    allergens: ["Dairy"],
  },
  {
    id: "cold-coffee",
    name: "Overtime Cold Coffee",
    description: "Slow-steeped cold brew over ice with fresh cream. Built for late sessions.",
    price: 159,
    category: "coffee",
    image: coldCoffee,
    imageAlt: "Iced coffee with cream swirling through it",
    veg: true,
    allergens: ["Dairy"],
  },
  {
    id: "caramel-latte",
    name: "Caramel Latte",
    description: "Espresso, steamed milk and house salted caramel.",
    price: 169,
    category: "coffee",
    image: caramelLatte,
    imageAlt: "Caramel latte in a glass mug with caramel drizzle",
    veg: true,
    allergens: ["Dairy"],
  },
  {
    id: "respawn-combo",
    name: "The Respawn Combo",
    description: "Burger + fries + drink + a 1-hour gaming session.",
    price: 399,
    category: "combos",
    image: combo,
    imageAlt: "Combo tray with cheeseburger, fries and a cold drink",
    veg: false,
    allergens: ["Gluten", "Dairy"],
    tag: "Best value",
  },
  {
    id: "squad-pizza-box",
    name: "Squad Pizza Box",
    description: "Any two pizzas, peri-peri wings and four Electric Lemonades. Feeds 4.",
    price: 999,
    category: "combos",
    image: pepperoni,
    imageAlt: "Pepperoni pizza, part of the Squad Pizza Box",
    veg: false,
    allergens: ["Gluten", "Dairy"],
  },
  {
    id: "duo-snack-pack",
    name: "Duo Snack Pack",
    description: "GG Loaded Fries, Loaded Nachos and two drinks of your choice.",
    price: 449,
    category: "combos",
    image: nachos,
    imageAlt: "Loaded nachos, part of the Duo Snack Pack",
    veg: true,
    allergens: ["Dairy"],
  },
];

export const FEATURED_IDS = ["boss-burger", "gg-loaded-fries", "mana-shake", "respawn-combo"];

export function getMenuItem(id: string): MenuItem | undefined {
  return MENU_ITEMS.find((item) => item.id === id);
}

export function filterMenu(filter: MenuFilter): MenuItem[] {
  return filter === "all" ? MENU_ITEMS : MENU_ITEMS.filter((item) => item.category === filter);
}

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}
