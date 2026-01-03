const express = require('express');
const app = express();

app.set('view engine', 'ejs');

const RESTAURANT = {
  name: 'The Green Byte Bistro',
  isOpen: true,
  address: '742 Evergreen Rd, Mapleview, OS 45502',
  phone: '555-321-9876',
  menu: [
    { id: 1, name: 'Quantum Quinoa Mushroom Burger', price: 13.00, rating: 4, category: 'mains', details: 'A vegetarian burger made with a quinoa and mushroom patty, it will take you to another realm.' },
    { id: 2, name: 'Binary Berry Cheesecake', price: 10.11, rating: 3, category: 'desserts', details: 'A creamy cheesecake bursting with flavor. A mix of berries in every byte.' },
    { id: 3, name: 'Recursive Rigatoni', price: 17.00, rating: 5, category: 'mains', details: 'A classic rigatoni pasta dish, layered with rich tomato sauce and herbs. You\'ll keep coming back for more.' },
    { id: 4, name: 'Pumpkin Pi Squared', price: 3.14, rating: 5, category: 'desserts', details: 'A delightful pumpkin dessert, squared and spiced to perfection.' },
    { id: 5, name: 'Fibonacci String Bean Fries', price: 11.23, rating: 5, category: 'sides', details: 'Crispy and lightly seasoned string bean fries, served in a pattern for a fun twist.' }
  ]
};
app.get('/', (req, res) => {
  res.render('home', { RESTAURANT });
});


// ✅ Homepage route
app.get('/homepage', (req, res) => {
  res.render('home.ejs'); // looks for views/home.ejs
});

// Middleware: attach RESTAURANT globally
app.use((req, res, next) => {
  res.locals.RESTAURANT = RESTAURANT;
  next();
});

// Homepage route
app.get('/', (req, res) => {
  res.render('home'); // home.ejs can now access RESTAURANT
});
//  Full menu route
app.get('/menu', (req, res) => {
  res.render('menu', { menuItems: RESTAURANT.menu });
});

//  Dynamic category route
app.get('/menu/:category', (req, res) => {
  const category = req.params.category; // e.g. "mains"
  
  // Filter menu items by category
  const menuItems = RESTAURANT.menu.filter(item => item.category === category);

  // Capitalize category name for UI
  const categoryName = category.charAt(0).toUpperCase() + category.slice(1);

  // Pass filtered data + category name to view
  res.render('category', { categoryName, menuItems });
});


app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
