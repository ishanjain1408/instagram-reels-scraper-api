// utils/cache.js
const cache = new Map();
const DEFAULT_TTL = 5 * 60 * 1000; // 5 minutes

function set(key, value, ttl = DEFAULT_TTL) {
  const expires = Date.now() + ttl;
  cache.set(key, { value, expires });
}

function get(key) {
  const entry = cache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expires) {
    cache.delete(key);
    return null;
  }
  return entry.value;
}

function clear() {
  cache.clear();
}

module.exports = { set, get, clear };
