const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');


router.post('/register', async (req, res)=>{
const { username, password } = req.body;
try{
const user = new User({ username, password });
await user.save();
res.json({ message: 'created' });
}catch(e){ res.status(400).json({ error: e.message }); }
});


router.post('/login', async (req, res)=>{
const { username, password } = req.body;
const user = await User.findOne({ username });
if (!user) return res.status(400).json({ message: 'no user' });
const ok = await user.compare(password);
if (!ok) return res.status(400).json({ message: 'bad creds' });


const token = jwt.sign({ id: user._id, username }, process.env.JWT_SECRET || 'jwtsecret', { expiresIn: '1d' });


// attach session value too
req.session.userId = user._id;


res.json({ token });
});


router.get('/me', (req, res)=>{
if (!req.session.userId) return res.json({ loggedIn: false });
res.json({ loggedIn: true, userId: req.session.userId });
});


module.exports = router;