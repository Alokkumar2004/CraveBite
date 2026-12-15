// server/utils/seedDatabase.js
const Food = require('../models/Food');

const sampleFoods = [
  // ==========================================
  // 1. VEG (15 items)
  // ==========================================
  { name: 'Paneer Butter Masala', category: 'veg', price: 299, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500', rating: 4.8, description: 'Rich and creamy Indian cottage cheese curry.' },
  { name: 'Dal Makhani', category: 'veg', price: 249, image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=500', rating: 4.6, description: 'Slow-cooked black lentils with butter and cream.' },
  { name: 'Veg Hakka Noodles', category: 'veg', price: 199, image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=500', rating: 4.4, description: 'Stir-fried noodles tossed with crisp vegetables.' },
  { name: 'Aloo Tikki Burger', category: 'veg', price: 149, image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=500', rating: 4.3, description: 'Crispy potato patty with tangy sauces.' },
  { name: 'Malai Kofta', category: 'veg', price: 319, image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500', rating: 4.7, description: 'Deep-fried potato and paneer dumplings in gravy.' },
  { name: 'Chole Bhature', category: 'veg', price: 179, image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=500', rating: 4.9, description: 'Spicy chickpea curry served with fluffy fried bread.' },
  { name: 'Veg Fried Rice', category: 'veg', price: 189, image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500', rating: 4.2, description: 'Wok-tossed rice with fresh garden vegetables.' },
  { name: 'Palak Paneer', category: 'veg', price: 289, image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500', rating: 4.5, description: 'Soft paneer cubes in a smooth spinach sauce.' },
  { name: 'Mix Veg Curry', category: 'veg', price: 219, image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500', rating: 4.1, description: 'Seasoned vegetables cooked in onion-tomato masala.' },
  { name: 'Stuffed Garlic Bread', category: 'veg', price: 199, image: 'https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=500', rating: 4.6, description: 'Oven-baked bread loaded with garlic butter and cheese.' },
  { name: 'Rajma Chawal', category: 'veg', price: 159, image: 'https://images.unsplash.com/photo-1546833998-877b37c2e5c4?w=500', rating: 4.8, description: 'Comforting red kidney bean curry with steamed rice.' },
  { name: 'Baingan Bharta', category: 'veg', price: 189, image: 'https://images.unsplash.com/photo-1626508035298-ddba4898dbbc?w=500', rating: 4.4, description: 'Smoky roasted eggplant mashed with Indian spices.' },
  { name: 'Aloo Gobi', category: 'veg', price: 179, image: 'https://images.unsplash.com/photo-1551881192-002d027b6117?w=500', rating: 4.3, description: 'Classic dry curry made with potatoes and cauliflower.' },
  { name: 'Mushroom Masala', category: 'veg', price: 259, image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=500', rating: 4.6, description: 'Button mushrooms cooked in a rich onion-tomato gravy.' },
  { name: 'Veg Korma', category: 'veg', price: 229, image: 'https://images.unsplash.com/photo-1582576163090-09d3b6f8a969?w=500', rating: 4.5, description: 'Mixed vegetables in a creamy cashew and coconut sauce.' },

  // ==========================================
  // 2. NON-VEG (15 items)
  // ==========================================
  { name: 'Butter Chicken', category: 'non-veg', price: 349, image: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=500', rating: 4.9, description: 'Tender chicken pieces in a buttery tomato sauce.' },
  { name: 'Chicken Biryani', category: 'non-veg', price: 299, image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500', rating: 4.9, description: 'Fragrant basmati rice layered with spiced chicken.' },
  { name: 'Chicken Tikka Masala', category: 'non-veg', price: 329, image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500', rating: 4.7, description: 'Grilled chicken chunks in a spiced curry sauce.' },
  { name: 'Mutton Rogan Josh', category: 'non-veg', price: 449, image: 'https://images.unsplash.com/photo-1545247389-dc3aafdcea4f?w=500', rating: 4.8, description: 'Slow-cooked tender mutton in aromatic Kashmiri spices.' },
  { name: 'Chicken Fried Rice', category: 'non-veg', price: 219, image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500', rating: 4.4, description: 'Wok-tossed rice with shredded chicken and eggs.' },
  { name: 'Chicken Wings (6 pcs)', category: 'non-veg', price: 279, image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=500', rating: 4.6, description: 'Crispy fried wings tossed in spicy buffalo sauce.' },
  { name: 'Fish Curry', category: 'non-veg', price: 359, image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500', rating: 4.5, description: 'Fresh fish simmered in a tangy coconut gravy.' },
  { name: 'Chicken Hakka Noodles', category: 'non-veg', price: 229, image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=500', rating: 4.3, description: 'Noodles tossed with chicken strips and vegetables.' },
  { name: 'Egg Curry', category: 'non-veg', price: 199, image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=500', rating: 4.2, description: 'Boiled eggs cooked in a flavorful onion-tomato gravy.' },
  { name: 'Tandoori Chicken', category: 'non-veg', price: 349, image: 'https://images.unsplash.com/photo-1610057099431-d7a8e9d3ab4fb?w=500', rating: 4.7, description: 'Smoky clay-oven roasted chicken marinated in yogurt.' },
  { name: 'Chicken 65', category: 'non-veg', price: 259, image: 'https://images.unsplash.com/photo-1626200926718-2e0691ab1a12?w=500', rating: 4.8, description: 'Spicy, deep-fried chicken chunks tossed in curry leaves.' },
  { name: 'Mutton Korma', category: 'non-veg', price: 429, image: 'https://images.unsplash.com/photo-1545247389-dc3aafdcea4f?w=500', rating: 4.6, description: 'Mutton braised in a yogurt and cream sauce.' },
  { name: 'Prawn Masala', category: 'non-veg', price: 499, image: 'https://images.unsplash.com/photo-1559742811-822873691fc8?w=500', rating: 4.7, description: 'Juicy tiger prawns cooked in a spicy masala base.' },
  { name: 'Keema Pav', category: 'non-veg', price: 289, image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=500', rating: 4.5, description: 'Spiced minced meat served with soft buttered bread rolls.' },
  { name: 'Fish Tikka', category: 'non-veg', price: 379, image: 'https://images.unsplash.com/photo-1599487405270-87728ce83333?w=500', rating: 4.6, description: 'Boneless fish chunks marinated in spices and grilled.' },

  // ==========================================
  // 3. PIZZA (15 items)
  // ==========================================
  { name: 'Margherita Pizza', category: 'pizza', price: 249, image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=500', rating: 4.7, description: 'Classic cheese and fresh tomato sauce pizza.' },
  { name: 'Pepperoni Pizza', category: 'pizza', price: 399, image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500', rating: 4.9, description: 'Loaded with spicy Italian pepperoni and mozzarella.' },
  { name: 'Farmhouse Veg Pizza', category: 'pizza', price: 319, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500', rating: 4.6, description: 'Topped with mushrooms, capsicum, onions, and tomatoes.' },
  { name: 'BBQ Chicken Pizza', category: 'pizza', price: 379, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500', rating: 4.8, description: 'Smoky BBQ chicken, red onions, and cilantro.' },
  { name: 'Paneer Tikka Pizza', category: 'pizza', price: 349, image: 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?w=500', rating: 4.7, description: 'Fusion pizza with spicy marinated paneer cubes.' },
  { name: 'Four Cheese Pizza', category: 'pizza', price: 419, image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500', rating: 4.9, description: 'Mozzarella, cheddar, parmesan, and gouda cheese blend.' },
  { name: 'Peri Peri Chicken Pizza', category: 'pizza', price: 389, image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?w=500', rating: 4.6, description: 'Spicy peri peri chicken with bell peppers.' },
  { name: 'Mushroom Corn Pizza', category: 'pizza', price: 299, image: 'https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?w=500', rating: 4.4, description: 'Sautéed mushrooms and sweet corn with extra cheese.' },
  { name: 'Mexican Green Wave', category: 'pizza', price: 329, image: 'https://images.unsplash.com/photo-1595731117621-3677869fb1f2?w=500', rating: 4.5, description: 'Jalapenos, onions, tomatoes, and Mexican herbs.' },
  { name: 'Double Cheese Margherita', category: 'pizza', price: 299, image: 'https://images.unsplash.com/photo-1548369937-47519962c11a?w=500', rating: 4.8, description: 'Extra layer of melted gooey mozzarella cheese.' },
  { name: 'Meat Lovers Pizza', category: 'pizza', price: 499, image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=500', rating: 4.9, description: 'Pepperoni, sausage, bacon, and ham packed together.' },
  { name: 'Hawaiian Pizza', category: 'pizza', price: 359, image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=500', rating: 4.2, description: 'Sweet pineapple chunks paired with savory ham.' },
  { name: 'Veggie Supreme Pizza', category: 'pizza', price: 379, image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=500', rating: 4.5, description: 'Black olives, bell peppers, onions, and mushrooms.' },
  { name: 'Buffalo Chicken Pizza', category: 'pizza', price: 389, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500', rating: 4.6, description: 'Spicy buffalo sauce with chicken and ranch drizzle.' },
  { name: 'Tandoori Chicken Pizza', category: 'pizza', price: 399, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500', rating: 4.7, description: 'Topped with tender tandoori chicken and mint mayo.' },

  // ==========================================
  // 4. BURGER (15 items)
  // ==========================================
  { name: 'Classic Chicken Burger', category: 'burger', price: 199, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500', rating: 4.7, description: 'Juicy grilled chicken patty with lettuce and mayo.' },
  { name: 'Cheeseburger Deluxe', category: 'burger', price: 229, image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=500', rating: 4.8, description: 'Beef/chicken patty with melted cheddar slice.' },
  { name: 'Crispy Veggie Burger', category: 'burger', price: 159, image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=500', rating: 4.4, description: 'Crunchy vegetable patty with fresh coleslaw.' },
  { name: 'Spicy Zinger Burger', category: 'burger', price: 249, image: 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?w=500', rating: 4.9, description: 'Extra crispy fried chicken breast with spicy sauce.' },
  { name: 'Double Patty Bacon Burger', category: 'burger', price: 349, image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=500', rating: 4.9, description: 'Two succulent patties loaded with crispy bacon.' },
  { name: 'Mushroom Swiss Burger', category: 'burger', price: 279, image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=500', rating: 4.6, description: 'Sautéed mushrooms and melted swiss cheese.' },
  { name: 'Paneer Crunch Burger', category: 'burger', price: 219, image: 'https://images.unsplash.com/photo-1521305916504-4a1121188589?w=500', rating: 4.5, description: 'Crispy fried paneer patty with spicy chipotle mayo.' },
  { name: 'BBQ Smokehouse Burger', category: 'burger', price: 299, image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=500', rating: 4.7, description: 'Smoky BBQ glaze with onion rings and cheddar.' },
  { name: 'Aloo Crunch Burger', category: 'burger', price: 129, image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=500', rating: 4.2, description: 'Pocket-friendly golden potato patty burger.' },
  { name: 'Monster Tower Burger', category: 'burger', price: 399, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500', rating: 4.9, description: 'Triple stacked patties with cheese, lettuce, and bacon.' },
  { name: 'Fish Filet Burger', category: 'burger', price: 259, image: 'https://images.unsplash.com/photo-1603064752734-4c48eff53d05?w=500', rating: 4.6, description: 'Crumb-fried fish filet with tartar sauce and lettuce.' },
  { name: 'Jalapeno Popper Burger', category: 'burger', price: 289, image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=500', rating: 4.7, description: 'Spicy patty topped with cream cheese and fried jalapenos.' },
  { name: 'Black Bean Burger', category: 'burger', price: 189, image: 'https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?w=500', rating: 4.4, description: 'Healthy black bean patty with avocado and salsa.' },
  { name: 'Turkey Burger', category: 'burger', price: 279, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500', rating: 4.3, description: 'Lean ground turkey patty with cranberry mayo.' },
  { name: 'Truffle Burger', category: 'burger', price: 449, image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=500', rating: 4.9, description: 'Premium patty with truffle aioli and caramelized onions.' },

  // ==========================================
  // 5. DESSERTS (15 items)
  // ==========================================
  { name: 'Chocolate Lava Cake', category: 'desserts', price: 199, image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=500', rating: 4.8, description: 'Warm chocolate cake with a gooey center.' },
  { name: 'New York Cheesecake', category: 'desserts', price: 249, image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500', rating: 4.7, description: 'Classic creamy cheesecake with graham cracker crust.' },
  { name: 'Tiramisu', category: 'desserts', price: 299, image: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=500', rating: 4.9, description: 'Coffee-flavored Italian dessert.' },
  { name: 'Strawberry Waffles', category: 'desserts', price: 179, image: 'https://images.unsplash.com/photo-1562376552-0d160a2f1437?w=500', rating: 4.6, description: 'Belgian waffles topped with fresh strawberries.' },
  { name: 'Fudge Brownie', category: 'desserts', price: 149, image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500', rating: 4.5, description: 'Rich, dense, and super chocolatey brownie.' },
  { name: 'Gulab Jamun', category: 'desserts', price: 99, image: 'https://images.unsplash.com/photo-1589114471223-fa182092576c?w=500', rating: 4.9, description: 'Soft milk dumplings soaked in rose-flavored sugar syrup.' },
  { name: 'Rasmalai', category: 'desserts', price: 129, image: 'https://images.unsplash.com/photo-1627885741634-118bd4d75294?w=500', rating: 4.8, description: 'Cottage cheese discs soaked in sweetened saffron milk.' },
  { name: 'Ice Cream Sundae', category: 'desserts', price: 219, image: 'https://images.unsplash.com/photo-1563805042-7684c8a9e1cb?w=500', rating: 4.7, description: 'Vanilla ice cream loaded with chocolate syrup and nuts.' },
  { name: 'Apple Pie', category: 'desserts', price: 259, image: 'https://images.unsplash.com/photo-1568571780765-9276ac8b75a2?w=500', rating: 4.6, description: 'Warm baked apple pie with a flaky crust.' },
  { name: 'Red Velvet Cake', category: 'desserts', price: 239, image: 'https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?w=500', rating: 4.8, description: 'Slice of red velvet cake layered with cream cheese frosting.' },
  { name: 'Churros with Chocolate', category: 'desserts', price: 189, image: 'https://images.unsplash.com/photo-1624354271874-a6962f3a61f5?w=500', rating: 4.7, description: 'Crispy fried dough dusted with cinnamon sugar.' },
  { name: 'Macarons (Box of 5)', category: 'desserts', price: 349, image: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=500', rating: 4.5, description: 'Assorted delicate French almond meringue cookies.' },
  { name: 'Panna Cotta', category: 'desserts', price: 279, image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500', rating: 4.6, description: 'Silky Italian cream dessert topped with berry compote.' },
  { name: 'Baklava', category: 'desserts', price: 299, image: 'https://images.unsplash.com/photo-1599487405270-87728ce83333?w=500', rating: 4.7, description: 'Layered phyllo pastry filled with nuts and honey.' },
  { name: 'Chocolate Chip Cookies', category: 'desserts', price: 129, image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500', rating: 4.4, description: 'Three freshly baked, gooey chocolate chip cookies.' },

  // ==========================================
  // 6. BEVERAGES (15 items)
  // ==========================================
  { name: 'Iced Caramel Macchiato', category: 'beverages', price: 189, image: 'https://images.unsplash.com/photo-1499557408795-af07b82afec9?w=500', rating: 4.7, description: 'Chilled espresso mixed with vanilla and caramel.' },
  { name: 'Mango Smoothie', category: 'beverages', price: 159, image: 'https://images.unsplash.com/photo-1623065422900-05828dd46b2b?w=500', rating: 4.5, description: 'Freshly blended thick mango shake.' },
  { name: 'Virgin Mojito', category: 'beverages', price: 129, image: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=500', rating: 4.4, description: 'Refreshing mint and lime mocktail.' },
  { name: 'Hot Chocolate', category: 'beverages', price: 169, image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=500', rating: 4.8, description: 'Rich melted chocolate blended with steamed milk.' },
  { name: 'Cold Brew Coffee', category: 'beverages', price: 199, image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=500', rating: 4.6, description: 'Smooth, 12-hour steeped cold coffee.' },
  { name: 'Sweet Lassi', category: 'beverages', price: 99, image: 'https://images.unsplash.com/photo-1589114471223-fa182092576c?w=500', rating: 4.9, description: 'Traditional creamy, sweet yogurt drink.' },
  { name: 'Masala Chai', category: 'beverages', price: 79, image: 'https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?w=500', rating: 4.8, description: 'Hot Indian tea brewed with aromatic spices.' },
  { name: 'Lemon Iced Tea', category: 'beverages', price: 119, image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500', rating: 4.3, description: 'Chilled black tea with fresh lemon slices.' },
  { name: 'Strawberry Milkshake', category: 'beverages', price: 149, image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500', rating: 4.5, description: 'Thick shake made with real strawberries and ice cream.' },
  { name: 'Cappuccino', category: 'beverages', price: 159, image: 'https://images.unsplash.com/photo-1534440618073-67c69eb96531?w=500', rating: 4.7, description: 'Espresso topped with deep layer of foamed milk.' },
  { name: 'Fresh Orange Juice', category: 'beverages', price: 139, image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500', rating: 4.6, description: '100% freshly squeezed orange juice.' },
  { name: 'Piña Colada Mocktail', category: 'beverages', price: 179, image: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=500', rating: 4.4, description: 'Pineapple and coconut cream blended with ice.' },
  { name: 'Peach Iced Tea', category: 'beverages', price: 129, image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500', rating: 4.5, description: 'Iced tea infused with sweet peach flavor.' },
  { name: 'Matcha Latte', category: 'beverages', price: 219, image: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=500', rating: 4.6, description: 'Premium green tea powder whisked with steamed milk.' },
  { name: 'Espresso Shot', category: 'beverages', price: 119, image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=500', rating: 4.7, description: 'Strong and bold single shot of espresso.' },

  // ==========================================
  // 7. PASTA (15 items)
  // ==========================================
  { name: 'Penne Arrabbiata', category: 'pasta', price: 249, image: 'https://images.unsplash.com/photo-1608897013039-887f214b985c?w=500', rating: 4.5, description: 'Spicy tomato and garlic sauce tossed with penne.' },
  { name: 'Fettuccine Alfredo', category: 'pasta', price: 289, image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=500', rating: 4.7, description: 'Rich and creamy parmesan and butter sauce.' },
  { name: 'Spaghetti Bolognese', category: 'pasta', price: 329, image: 'https://images.unsplash.com/photo-1622973536968-3ead9e780960?w=500', rating: 4.8, description: 'Traditional Italian meat sauce over spaghetti.' },
  { name: 'Macaroni and Cheese', category: 'pasta', price: 219, image: 'https://images.unsplash.com/photo-1543339494-b4cd4f7ba686?w=500', rating: 4.6, description: 'Ultimate comfort food with a blend of three cheeses.' },
  { name: 'Pesto Fusilli', category: 'pasta', price: 279, image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=500', rating: 4.4, description: 'Fusilli pasta in a fresh basil and pine nut pesto.' },
  { name: 'Cheese Ravioli', category: 'pasta', price: 319, image: 'https://images.unsplash.com/photo-1588013273468-315fd88ea34c?w=500', rating: 4.7, description: 'Pasta pillows filled with ricotta, in marinara sauce.' },
  { name: 'Beef Lasagna', category: 'pasta', price: 359, image: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=500', rating: 4.9, description: 'Layered pasta with ground beef, ricotta, and mozzarella.' },
  { name: 'Spaghetti Carbonara', category: 'pasta', price: 339, image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=500', rating: 4.8, description: 'Creamy egg and parmesan sauce with crispy pancetta.' },
  { name: 'Garlic Parmesan Linguine', category: 'pasta', price: 259, image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=500', rating: 4.5, description: 'Linguine tossed in roasted garlic and parmesan.' },
  { name: 'Seafood Marinara', category: 'pasta', price: 429, image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=500', rating: 4.7, description: 'Mixed seafood tossed in a rich tomato and herb sauce.' },
  { name: 'Mushroom Risotto', category: 'pasta', price: 349, image: 'https://images.unsplash.com/photo-1473093226795-af9932fe5856?w=500', rating: 4.6, description: 'Creamy Arborio rice with earthy wild mushrooms.' },
  { name: 'Baked Ziti', category: 'pasta', price: 299, image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=500', rating: 4.7, description: 'Oven-baked pasta covered in gooey cheese and marinara.' },
  { name: 'Spinach & Ricotta Cannelloni', category: 'pasta', price: 319, image: 'https://images.unsplash.com/photo-1588013273468-315fd88ea34c?w=500', rating: 4.5, description: 'Pasta tubes stuffed with spinach and ricotta baked in sauce.' },
  { name: 'Chicken Primavera', category: 'pasta', price: 329, image: 'https://images.unsplash.com/photo-1608897013039-887f214b985c?w=500', rating: 4.6, description: 'Pasta tossed with grilled chicken and spring vegetables.' },
  { name: 'Tomato Basil Penne', category: 'pasta', price: 229, image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=500', rating: 4.4, description: 'Simple, fresh cherry tomatoes, basil, and olive oil over penne.' }
];

const seedDatabase = async () => {
  try {
    // Seed only a new, empty database; never erase production menu data at startup.
    const existingFoods = await Food.countDocuments();
    if (existingFoods > 0) {
      console.log(`Database already has ${existingFoods} food items; skipping seed.`);
      return;
    }

    await Food.insertMany(sampleFoods);
    
    console.log(`Database re-seeded successfully with ${sampleFoods.length} food items!`);
  } catch (error) {
    console.error('Error seeding database:', error);
  }
};

module.exports = seedDatabase;
