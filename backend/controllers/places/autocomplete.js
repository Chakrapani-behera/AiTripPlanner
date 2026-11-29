import { getOrSetCache } from "../../cache/cacheService.js";

export const searchPlaces = async (req, res) => {
    const { input } = req.query;
    if (!input) return res.status(400).json({ error: "input required" });
    const GEOAPIFY_API_KEY = process.env.GEOAPIFY_API_KEY;
    
    try {
        const cacheKey = `autocomplete:${input.toLowerCase().trim()}`;
        
        const features = await getOrSetCache({
            key: cacheKey,
            // 7 Days Cache: autocomplete results change rarely and are heavy on rate limits
            ttl: 60 * 60 * 24 * 7, 
            fetcher: async () => {
                const response = await fetch(`https://api.geoapify.com/v1/geocode/autocomplete?text=${encodeURIComponent(input)}&apiKey=${GEOAPIFY_API_KEY}`);
                const data = await response.json();
                return data.features;
            }
        });

        // getOrSetCache returns null if the fetch fails
        if (!features) {
            return res.status(500).json({ error: "Failed to fetch place data" });
        }
        
        return res.status(200).json(features);
    } catch (error) {
        console.error("Autocomplete Error:", error);
        res.status(500).json({ error: "Internal server error" });
    }
}