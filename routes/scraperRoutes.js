// routes/scraperRoutes.js
const express = require('express');
const router = express.Router();
const scraperController = require('../controller/scraperController');

// GET /scrape?username=...&limit=...
router.get('/', scraperController.scrapeReels);

// Optional: support POST /scrape with JSON body { "username": "nike" }
router.post('/', scraperController.scrapeReels);

module.exports = router;
