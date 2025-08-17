export type FoodItem = {
  id: number;
  name: string;
  image: string;
  price: number;
  category: string;
  description: string;
  dataAiHint?: string;
};

export const foodItems: FoodItem[] = [
  {
    id: 1,
    name: "Margherita Pizza",
    image: "https://placehold.co/600x400.png",
    price: 350,
    category: "Italian",
    description: "Classic delight with 100% real mozzarella cheese",
    dataAiHint: "margherita pizza"
  },
  {
    id: 2,
    name: "Chicken Burger",
    image: "https://placehold.co/600x400.png",
    price: 250,
    category: "American",
    description: "Crispy seasoned chicken breast, topped with melted cheese and piled onto a soft roll.",
    dataAiHint: "chicken burger"
  },
  {
    id: 3,
    name: "Veggie Noodles",
    image: "https://placehold.co/600x400.png",
    price: 200,
    category: "Asian",
    description: "A delicious and flavorful noodle dish loaded with fresh vegetables.",
    dataAiHint: "veggie noodles"
  },
  {
    id: 4,
    name: "Chocolate Brownie",
    image: "https://placehold.co/600x400.png",
    price: 150,
    category: "Dessert",
    description: "Fudgy and chocolaty brownie, a perfect end to any meal.",
    dataAiHint: "chocolate brownie"
  },
  {
    id: 5,
    name: "Paneer Butter Masala",
    image: "https://placehold.co/600x400.png",
    price: 450,
    category: "Indian",
    description: "A rich & creamy curry made with paneer, spices, onions, tomatoes, and butter.",
    dataAiHint: "paneer butter"
  },
  {
    id: 6,
    name: "Caesar Salad",
    image: "https://placehold.co/600x400.png",
    price: 280,
    category: "Healthy",
    description: "Fresh romaine lettuce and croutons dressed with lemon juice, olive oil, and Parmesan cheese.",
    dataAiHint: "caesar salad"
  },
];

export const deliveryPartners: string[] = [
  "Rohan Sharma",
  "Priya Singh",
  "Amit Patel",
  "Sneha Reddy",
  "Vikram Kumar",
  "Anjali Desai",
  "Arjun Mehta",
  "Neha Gupta",
];
