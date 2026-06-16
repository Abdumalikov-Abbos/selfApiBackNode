const { GoogleGenAI } = require('@google/genai'); 
const Product = require('../models/Product');

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY }); 

exports.generateReview = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id); 
        if (!product) return res.status(404).json({ message: "Mahsulot topilmadi" });

        const prompt = `Siz professional marketologsiz. Quyidagi mahsulot uchun jozibador va qisqa o'zbekcha reklama sharhi yozib bering. Nomi: ${product.title}, Tavsifi: ${product.description}`; 

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });

        product.aiReview = response.text;
        await product.save();

        res.json({ aiReview: response.text }); 
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};