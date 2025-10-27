const mongoose = require('mongoose');


const ItemSchema = new mongoose.Schema({
name: String,
description: String,
price: Number,
app: String, // inventory, railway, ecommerce, erp, aijo, swiggy
deleted: { type: Boolean, default: false }
}, { timestamps: true });


module.exports = mongoose.model('Item', ItemSchema);