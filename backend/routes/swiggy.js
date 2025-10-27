import express from "express";
const router = express.Router();

let restaurants = [
  { id: 'r1', name: 'Pizza Place', menu: [{ id:'m1', name:'Margherita', price:299 }] }
];
let orders = [];

router.get('/restaurants', (req, res) => res.json(restaurants));

router.post('/order', (req, res) => {
  const { restaurantId, items, customer } = req.body;
  const order = { id: 'o' + Date.now(), restaurantId, items, customer, status: 'placed' };
  orders.push(order);
  // simulate driver pick
  setTimeout(()=> order.status = 'delivered', 4000);
  res.json(order);
});

export default router;
