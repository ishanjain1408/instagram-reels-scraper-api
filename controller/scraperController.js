// controller/scraperController.js
const { scrape } = require('../model/scraper');
const cache = require('../utils/cache');
const logger = require('../utils/logger');
/**
 * Helper: build sample reels for testing / fallback
 */
function buildSampleReels(username, limit) {
  const sample = [];
  for (let i = 1; i <= limit; i++) {
    sample.push({
      id: `sample_${username}_${i}`,
      reel_url: `https://www.instagram.com/reel/sample_${username}_${i}/`,
      video_url: `https://cdn.example.com/${username}/video_${i}.mp4`,
      thumbnail_url: `https://cdn.example.com/${username}/thumb_${i}.jpg`,
      caption: `Sample caption ${i} for ${username}`,
      posted_at: new Date(Date.now() - i * 3600 * 1000).toISOString(), // i hours ago
      views: 1000 + i * 10,
      likes: 100 + i,
      comments: 5 + i
    });
  }
  return sample;
}

/**
 * Controller function to handle the scraping request.
 * It validates the input and calls the scraper model.
 */
exports.scrapeReels = async (req, res, next) => {
  try {
    const username = (req.query.username || req.body?.username || '').trim();
    const limit = parseInt(req.query.limit || req.body?.limit || '20', 10);

    if (!username) {
      return res.status(400).json({ success: false, message: 'Username is required.' });
    }

    // ✅ Check cache first
    const cacheKey = `${username}_${limit}`;
    const cached = cache.get(cacheKey);
    if (cached) {
      logger.info(`Cache hit for ${cacheKey}`);
      return res.status(200).json({ success: true, username, reels_count: cached.length, reels: cached, cached: true });
    }

    logger.info(`Cache miss, scraping: ${username} (limit: ${limit})`);
    const reels = await scrape(username, limit);

    if (!reels || reels.length === 0) {
      logger.warn(`No reels found for ${username}, returning sample fallback.`);
      const sample = buildSampleReels(username, Math.min(limit, 10));
      cache.set(cacheKey, sample); // store sample in cache
      return res.status(200).json({ success: true, username, reels_count: sample.length, reels: sample, note: 'Sample fallback' });
    }

    // ✅ Save to cache
    cache.set(cacheKey, reels);
    logger.info(`Scrape success: ${username} (${reels.length} reels)`);

    res.status(200).json({ success: true, username, reels_count: reels.length, reels });
  } catch (error) {
    logger.error(`Scrape error: ${error.message}`);
    next(error);
  }
};