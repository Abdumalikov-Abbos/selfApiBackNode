const express = require('express');
const router = express.Router();
const pc = require('../controllers/productController'); // Mahsulotlar controllerini ulaymiz

// http://localhost:5000/api/products/seed
router.get('/seed', pc.seedProducts);

// http://localhost:5000/api/products
router.get('/', pc.getProducts);
router.post('/', pc.createProduct);

// http://localhost:5000/api/products/:id
router.put('/:id', pc.updateProduct);
router.delete('/:id', pc.deleteProduct);

module.exports = router;