const express = require('express');
const router = express.Router();

// Simple accounts store
let accounts = [
  { id: 'a1', name: 'Siddhant', balance: 10000 }
];

router.get('/accounts', (req, res) => res.json(accounts));
router.post('/accounts', (req, res) => {
  const { name, balance = 0 } = req.body;
  const account = { id: 'a' + Date.now(), name, balance: Number(balance) };
  accounts.push(account);
  res.json(account);
});

// deposit/withdraw
router.post('/accounts/:id/txn', (req, res) => {
  const { id } = req.params;
  const { type, amount } = req.body; // type: 'deposit'|'withdraw'
  const acc = accounts.find(a => a.id === id);
  if (!acc) return res.status(404).json({ error: 'not found' });
  if (type === 'deposit') acc.balance += Number(amount);
  else if (type === 'withdraw') {
    if (acc.balance < amount) return res.status(400).json({ error: 'insufficient' });
    acc.balance -= Number(amount);
  }
  res.json(acc);
});

module.exports = router;
