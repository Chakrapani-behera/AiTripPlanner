import { attractionImageServices } from "./unsplashImageService.js";

export const attachImageToAttractions = async (ranked) => {

    const attractionsWithImages =
        await Promise.all(

            ranked.map(async (attraction) => {

                const imageUrl =
                    await attractionImageServices(attraction);

                return {
                    ...attraction,
                    imageUrl: imageUrl ?? null
                };

            })

        );

    return attractionsWithImages;
};