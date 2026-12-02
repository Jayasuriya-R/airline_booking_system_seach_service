const {client} = require('./redisClient');


async function getOrSetCache(key,ttlExpires,cb){
    try{
        const cache = await client.get(key);
        if(cache) return JSON.parse(cache);
    }
    catch(err){
        console.error('Error occurred while fetching from cache:', err);
    }

    try{
        const freshData = await cb();
        await client.setEx(key,ttlExpires,JSON.stringify(freshData));
        return freshData;
    }
    catch(err){
        console.error('Error occurred while setting cache:', err);
    }
}
const SEARCH_PARAMS = ['trips', 'price', 'travellers', 'tripDate', 'sort'];

function buildSearchKey(query) {
    const normalized = SEARCH_PARAMS
        .filter(p => query[p] !== undefined && query[p] !== '')
        .map(p => `${p}=${String(query[p]).trim()}`)
        .join('&');
    return `search:flights:list:${normalized || 'all'}`;
}

module.exports = {getOrSetCache,buildSearchKey};