// model/scraper.js
const playwright = require('playwright');

/**
 * Scrapes public Instagram Reels from a given username.
 * @param {string} username The Instagram username to scrape.
 * @param {number} limit The maximum number of reels to scrape.
 * @returns {Promise<Array<Object>>} A promise that resolves to an array of reel data objects.
 */
async function scrape(username, limit) {
  let browser;
  try {
    // Launch Chromium headless
    browser = await playwright.chromium.launch({ headless: true, args: ['--no-sandbox', '--disable-setuid-sandbox'] });
    const context = await browser.newContext();
    const page = await context.newPage();

    console.log(`Navigating to https://www.instagram.com/${username}/reels/`);
    await page.goto(`https://www.instagram.com/${username}/reels/`, { waitUntil: 'domcontentloaded', timeout: 30000 });

    // quick checks - selectors used here are simple text checks; if IG changes, this may need tweaks
    const privateAccountSelector = 'text="This Account is Private"';
    if (await page.locator(privateAccountSelector).count() > 0) {
      console.error('Private account detected. Skipping.');
      return [];
    }

    const notFoundSelector = 'text="Sorry, this page isn\'t available."';
    if (await page.locator(notFoundSelector).count() > 0) {
      console.error('User not found. Skipping.');
      return [];
    }

    const reels = [];
    const seenIds = new Set();
    const maxScrolls = 10; // safety

    for (let i = 0; i < maxScrolls && reels.length < limit; i++) {
      // give time for lazy-loaded content
      await page.waitForTimeout(1000);

      // select anchors that look like reels (may need updating over time)
      const reelElements = await page.$$('a[href^="/reel/"]');

      for (const reelElement of reelElements) {
        const reelUrl = await reelElement.getAttribute('href');
        if (!reelUrl) continue;
        const id = reelUrl.replace(/^\/reel\/|\/$/g, '');
        if (seenIds.has(id)) continue;

        // try to find thumbnail
        let thumbnailUrl = null;
        try {
          const img = await reelElement.$('img');
          if (img) thumbnailUrl = await img.getAttribute('src');
        } catch (e) {
          // ignore thumbnail read errors
        }

        reels.push({
          id,
          reel_url: `https://www.instagram.com${reelUrl}`,
          video_url: null,      // left null for speed; can be fetched later
          thumbnail_url: thumbnailUrl,
          caption: null,
          posted_at: null,
          views: null,
          likes: null,
          comments: null
        });
        seenIds.add(id);

        if (reels.length >= limit) break;
      }

      // if we don't have enough, scroll down and loop
      if (reels.length < limit) {
        await page.evaluate(() => window.scrollBy(0, window.innerHeight));
      }
    }

    console.log(`Scrape completed. Found ${reels.length} reels.`);
    return reels.slice(0, limit);
  } catch (error) {
    console.error('An error occurred during scraping:', error);
    throw error;
  } finally {
    if (browser) await browser.close();
  }
}

module.exports = { scrape };
