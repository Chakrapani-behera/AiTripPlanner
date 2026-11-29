import { redisClient } from "../../redis/client.js";
export const attractionImageServices = async (attraction) => {
    // attraction.location.id contains the ID
    const attractionId = attraction?.location?.id || 'unknown';
    const cacheKey = `attractionImage:${attractionId}`;
    
    const cachedData = await redisClient.get(cacheKey);
    if (cachedData) {
        return JSON.parse(cachedData);
    }

    // attraction.location.placeName contains the name
    const query = attraction?.location?.placeName || "attraction";
    const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=1`;

    try {
        const response = await fetch(url, {
            headers: {
                authorization: `Client-ID ${process.env.UNSPLASH_ACCESS_KEY}`
            }
        });
        
        if (!response.ok) throw new Error("failed to fetch images");
        
        const data = await response.json();
        const imageUrl = data.results?.[0]?.urls?.regular ?? null;

        await redisClient.set(
            cacheKey,
            JSON.stringify(imageUrl),
            {
                EX: 60 * 60 * 24 * 30, // 30 days
            }
        );
        return imageUrl;
    } catch (error) {
        console.log(error);
        return null;
    }
};