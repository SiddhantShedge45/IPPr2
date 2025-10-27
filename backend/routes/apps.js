import express from "express";
const router = express.Router();
const Item = require('../models/Item');
const auth = require('../middleware/auth');


// Create an item for a named app
router.post('/:app/items', auth, async (req, res)=>{
const appName = req.params.app;
const { name, description, price } = req.body;
const it = new Item({ name, description, price, app: appName });
await it.save();
res.json(it);
});


// List non-deleted items for an app
router.get('/:app/items', auth, async (req, res)=>{
const list = await Item.find({ app: req.params.app, deleted: false }).sort('-createdAt');
res.json(list);
});


// Soft-delete
router.delete('/:app/items/:id', auth, async (req, res)=>{
await Item.findByIdAndUpdate(req.params.id, { deleted: true });
res.json({ ok: true });
});


module.exports = router;