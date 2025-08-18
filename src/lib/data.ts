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
    image: "https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    price: 350,
    category: "Italian",
    description: "Classic delight with 100% real mozzarella cheese",
    dataAiHint: "margherita pizza"
  },
  {
    id: 2,
    name: "Chicken Burger",
    image: "https://images.pexels.com/photos/1633578/pexels-photo-1633578.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    price: 250,
    category: "American",
    description: "Crispy seasoned chicken breast, topped with melted cheese and piled onto a soft roll.",
    dataAiHint: "chicken burger"
  },
  {
    id: 3,
    name: "Veggie Noodles",
    image: "https://images.pexels.com/photos/2456435/pexels-photo-2456435.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    price: 200,
    category: "Asian",
    description: "A delicious and flavorful noodle dish loaded with fresh vegetables.",
    dataAiHint: "veggie noodles"
  },
  {
    id: 4,
    name: "Chocolate Brownie",
    image: "https://images.pexels.com/photos/3026804/pexels-photo-3026804.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    price: 150,
    category: "Dessert",
    description: "Fudgy and chocolaty brownie, a perfect end to any meal.",
    dataAiHint: "chocolate brownie"
  },
  {
    id: 5,
    name: "Paneer Butter Masala",
    image: "https://images.pexels.com/photos/955137/pexels-photo-955137.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    price: 450,
    category: "Indian",
    description: "A rich & creamy curry made with paneer, spices, onions, tomatoes, and butter.",
    dataAiHint: "paneer butter"
  },
  {
    id: 6,
    name: "Caesar Salad",
    image: "https://images.pexels.com/photos/2097090/pexels-photo-2097090.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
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
