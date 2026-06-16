const express = require('express');
const aiRouter = express.Router();
const ac = require('../controllers/aiController'); // AI controllerini ulaymiz

// http://localhost:5000/api/ai/generate-review/:id
aiRouter.post('/generate-review/:id', ac.generateReview);

module.exports = aiRouter;