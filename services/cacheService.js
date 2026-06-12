/*const LRUCache = require('../utils/lruCache');

// 🔥 GLOBAL cache (sirf ek baar banega)
let cache = new LRUCache(3);

const get = (key) => {
    console.log("CACHE CONTENT:", cache);
    return cache.get(key);
};
const set = (key, value) => {
    cache.set(key, value, 10000); // 10 sec TTL
};

module.exports = { get, set };*/


const LRUCache = require('../utils/lruCache');

let cache = new LRUCache(3);

// 🔥 Stats
let stats = {
    hits: 0,
    misses: 0
};

const get = (key) => {
    const data = cache.get(key);

    if (data) {
        stats.hits++;
    } else {
        stats.misses++;
    }

    return data;
};

const set = (key, value) => {
    cache.set(key, value, 10000);
};

const getStats = () => {
    return stats;
};

const getCacheState = () => {
    return cache.getAll();
};
const invalidate = (key) => {
    cache.delete(key);
};
module.exports = { get, set, getStats,getCacheState ,invalidate};