## 📸 Instagram Reels Scraper API

A fast Node.js REST API that scrapes public Instagram Reels for a given username and returns structured JSON data.
Built with Express + Playwright, includes caching, logging, and Docker support.

## ✨ Features

🔎 GET /scrape?username=nike&limit=10 – fetch reels for a given username

📩 POST /scrape with body { "username": "nike" }

⚡ Limit query param for number of reels

🗄 Caching with TTL (avoid re-scraping too often)

🐳 Dockerized for easy deployment

## 📜 Structured JSON response with:

id

reel_url

video_url (optional, may be null for speed)

thumbnail_url

caption

posted_at (UTC)

views, likes, comments (if available)

📝 Logging with log levels (info, warn, error, debug)

## 🚀 Installation

### Clone the repo:

git clone https://github.com/your-username/instagram-reels-scraper.git
cd instagram-reels-scraper


### Install dependencies:

npm install


### Install Playwright browsers:

npx playwright install --with-deps chromium


### Create an .env file:

PORT=3000

## ▶️ Usage

Start the server:

node app.js

###33 Example Requests
GET with query params
curl "http://localhost:3000/scrape?username=nike&limit=5"

POST with JSON body
curl -X POST http://localhost:3000/scrape \
  -H "Content-Type: application/json" \
  -d '{"username":"nike","limit":5}'

## 🐳 Docker

Build the Docker image:

docker build -t insta-scraper .


## Run the container:

docker run -p 3000:3000 insta-scraper


## Now visit:
👉 http://localhost:3000/scrape?username=nike&limit=10

📂 Project Structure
├── app.js                 # Express server setup
├── routes/
│   └── scraperRoutes.js    # API routes
├── controller/
│   └── scraperController.js # Handles requests, caching, logging
├── model/
│   └── scraper.js          # Playwright scraper logic
├── utils/
│   ├── cache.js            # Simple TTL cache
│   └── logger.js           # Logging utility
├── Dockerfile              # Docker setup
├── .gitignore
└── README.md

## 📦 API Response (example)
{
  "success": true,
  "username": "nike",
  "reels_count": 2,
  "reels": [
    {
      "id": "Cn123XYZ",
      "reel_url": "https://www.instagram.com/reel/Cn123XYZ/",
      "video_url": null,
      "thumbnail_url": "https://example.com/thumb.jpg",
      "caption": null,
      "posted_at": null,
      "views": null,
      "likes": null,
      "comments": null
    }
  ]
}

## ⚠️ Notes

Works only on public Instagram accounts (private accounts are skipped).

Instagram frequently changes its frontend; scraping selectors may need updating.

Avoid overloading Instagram with frequent requests to prevent rate-limiting.

## 🛠 Tech Stack

Node.js

Express

Playwright

Docker

## 📜 License

MIT License © 2025 Ishan Jain [LinkedIn](https://www.linkedin.com/in/ishanjain1408/)