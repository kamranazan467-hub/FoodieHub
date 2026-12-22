
const foods = [
  {
    id: 1,
    name: "Classic Beef Burger",
    category: "Burgers",
    price: 850,
    description: "Juicy beef patty with fresh lettuce, cheese and special sauce.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
    rating: 4.8,
    time: "20 min",
    popular: true
  },
  {
    id: 2,
    name: "Margherita Pizza",
    category: "Pizza",
    price: 1200,
    description: "Italian pizza with mozzarella, tomato and fresh basil.",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600",
    rating: 4.7,
    time: "25 min",
    popular: true
  },
  {
    id: 3,
    name: "Chicken Zinger Burger",
    category: "Burgers",
    price: 750,
    description: "Crispy chicken fillet with vegetables and creamy mayo.",
    image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=600",
    rating: 4.6,
    time: "15 min",
    popular: false
  },
  {
    id: 4,
    name: "Pepperoni Pizza",
    category: "Pizza",
    price: 1500,
    description: "Loaded with pepperoni, mozzarella and rich pizza sauce.",
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600",
    rating: 4.9,
    time: "30 min",
    popular: true
  },
  {
    id: 5,
    name: "French Fries",
    category: "Fast Food",
    price: 350,
    description: "Golden crispy fries seasoned with special spices.",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600",
    rating: 4.5,
    time: "10 min",
    popular: false
  },
  {
    id: 6,
    name: "Club Sandwich",
    category: "Fast Food",
    price: 650,
    description: "Triple-layer sandwich with chicken and fresh vegetables.",
   image: "https://images.unsplash.com/photo-1567234669003-dce7a7a88821?auto=format&fit=crop&w=600&q=80",
    rating: 4.6,
    time: "15 min",
    popular: false
  },
  {
    id: 7,
    name: "Chocolate Cake",
    category: "Desserts",
    price: 550,
    description: "Rich chocolate cake with creamy chocolate frosting.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600",
    rating: 4.9,
    time: "10 min",
    popular: true
  },
  {
    id: 8,
    name: "Fresh Orange Juice",
    category: "Drinks",
    price: 300,
    description: "Freshly squeezed orange juice.",
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600",
    rating: 4.5,
    time: "5 min",
    popular: false
  },
  {
    id: 9,
    name: "Chicken Shawarma",
    category: "Fast Food",
    price: 450,
    description: "Tender chicken wrap with vegetables and garlic sauce.",
    image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=600",
    rating: 4.7,
    time: "12 min",
    popular: true
  },
  {
    id: 10,
    name: "Chocolate Milkshake",
    category: "Drinks",
    price: 400,
    description: "Creamy chocolate milkshake topped with whipped cream.",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600",
    rating: 4.8,
    time: "8 min",
    popular: false
  },
  {
    id: 11,
    name: "Cheese Pasta",
    category: "Fast Food",
    price: 900,
    description: "Creamy pasta prepared with cheese and Italian herbs.",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600",
    rating: 4.6,
    time: "20 min",
    popular: false
  },
  {
    id: 12,
    name: "Chocolate Donuts",
    category: "Desserts",
    price: 250,
    description: "Soft donuts covered with delicious chocolate glaze.",
    image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600",
    rating: 4.7,
    time: "8 min",
    popular: false
  },
  {
    id: 13,
    name: "BBQ Chicken Pizza",
    category: "Pizza",
    price: 1650,
    description: "Smoky BBQ chicken with cheese, onions and special sauce.",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600",
    rating: 4.9,
    time: "30 min",
    popular: true
  },
  {
    id: 14,
    name: "Double Cheese Burger",
    category: "Burgers",
    price: 1100,
    description: "Double beef patty with extra cheese and signature sauce.",
  image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80",
    rating: 4.8,
    time: "20 min",
    popular: true
  },
  {
    id: 15,
    name: "Chicken Nuggets",
    category: "Fast Food",
    price: 600,
    description: "Crispy golden chicken nuggets served with dipping sauce.",
    image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=600",
    rating: 4.6,
    time: "12 min",
    popular: false
  },
  {
    id: 16,
    name: "Strawberry Ice Cream",
    category: "Desserts",
    price: 450,
    description: "Smooth and creamy strawberry ice cream.",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600",
    rating: 4.8,
    time: "5 min",
    popular: true
  },
  {
    id: 17,
    name: "Cold Coffee",
    category: "Drinks",
    price: 500,
    description: "Chilled creamy coffee with a rich coffee flavor.",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600",
    rating: 4.7,
    time: "7 min",
    popular: false
  },
  {
    id: 18,
    name: "Chicken Alfredo Pasta",
    category: "Fast Food",
    price: 1050,
    description: "Creamy Alfredo pasta with grilled chicken and herbs.",
    image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=600",
    rating: 4.9,
    time: "25 min",
    popular: true
  }
];

export default foods;
