const Product = require('../models/Product');
const axios = require('axios');

// JSONPlaceholder-dan test ma'lumotlar yuklash (Seed)
exports.seedProducts = async (req, res) => {
    try {
        const response = await axios.get('https://jsonplaceholder.typicode.com/posts?_limit=10'); 
        const formatted = response.data.map((item, i) => ({
            title: item.title,
            price: Math.floor(Math.random() * 100) + 15,
            description: item.body,
            category: "Elektronika",
            image: `https://picsum.photos/id/${i + 20}/400/400`
        }));
        await Product.deleteMany({});
        const data = await Product.insertMany(formatted);
        res.status(201).json({ message: "Baza to'ldirildi", data });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getProducts = async (req, res) => {
    try {
        const products = await Product.find({}).sort({ createdAt: -1 });
        res.json(products); 
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.createProduct = async (req, res) => {
    try {
        const newProduct = new Product(req.body);
        const saved = await newProduct.save();
        res.status(201).json(saved);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.updateProduct = async (req, res) => {
    try {
        const updated = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updated); 
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.deleteProduct = async (req, res) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        res.json({ message: "Muvaffaqiyatli o'chirildi" }); 
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};