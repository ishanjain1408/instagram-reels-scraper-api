FROM node:20-slim

WORKDIR /usr/src/app

# Install system dependencies for Playwright
RUN apt-get update && apt-get install -y \
  libnss3 \
  libatk1.0-0 \
  libatk-bridge2.0-0 \
  libcups2 \
  libxss1 \
  libasound2 \
  libx11-xcb1 \
  libxcomposite1 \
  libxrandr2 \
  libgbm1 \
  wget \
  && rm -rf /var/lib/apt/lists/*

# Copy package files
COPY package.json package-lock.json* ./

RUN npm install

# Copy app source
COPY . .

# Install Playwright browsers
RUN npx playwright install --with-deps chromium

EXPOSE 3000

CMD ["node", "app.js"]
