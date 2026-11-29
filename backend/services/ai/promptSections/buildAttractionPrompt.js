const buildAttractionPrompt = (attractions = []) => {

    if (!Array.isArray(attractions) || attractions.length === 0) {
        return `\nATTRACTION OPTIONS\n\nNo recommended attractions were found.\n`;
    }

    const attractionList = attractions
        .map((attr, index) => {
            // Two supported shapes:
            // 1) Full attraction: { location: { id, placeName, address, coordinates }, tourism, historic, artworkType, categories }
            // 2) Pruned AI attraction: { id, name, score, distanceMeters, categories, imageUrl }

            if (attr && attr.location) {
                const {
                    location,
                    tourism,
                    historic,
                    artworkType,
                    categories
                } = attr;

                return `\n${index + 1}.\n\nAttraction ID: ${location.id}\n\nName:\n${location.placeName}\n\nAddress:\n${location.address ?? "Unknown"}\n\nTourism:\n${tourism ?? "Unknown"}\n\nHistoric:\n${historic ?? "Unknown"}\n\nArtwork Type:\n${artworkType ?? "Unknown"}\n\nCategories:\n${(categories && categories.length) ? categories.join(", ") : "Unknown"}\n`;
            }

            // Pruned shape
            const id = attr?.id ?? "unknown";
            const name = attr?.name ?? "Unknown";
            const score = attr?.score != null ? attr.score : "Unknown";
            const distance = attr?.distanceMeters != null ? `${attr.distanceMeters}m` : "Unknown";
            const categories = (attr?.categories && attr.categories.length) ? attr.categories.join(", ") : "Unknown";

            return `\n${index + 1}.\n\nAttraction ID: ${id}\n\nName:\n${name}\n\nScore:\n${score}\n\nDistance:\n${distance}\n\nCategories:\n${categories}\n`;
        })
        .join("\n");

    return `\nATTRACTION OPTIONS\n\nUse these attractions whenever appropriate.\n\n${attractionList}\n`;
};

export default buildAttractionPrompt;