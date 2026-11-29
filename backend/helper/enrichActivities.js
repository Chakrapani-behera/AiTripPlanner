const normalize = (text) =>
  text.toLowerCase().trim().replace(/\s+/g, " ");

const createAttractionMap = (attractions) => {
  return new Map(
    attractions.map((attraction) => [
      normalize(attraction.location.placeName),
      {
        id: attraction.location.id,
        distance: attraction.distance,
        imageUrl: attraction.imageUrl,
      },
    ])
  );
};

const enrichActivities = (days, attractions) => {
  const attractionMap = createAttractionMap(attractions);

  return days.map((day) => ({
    ...day,

    activities: day.activities.map((activity) => {
      const attraction = attractionMap.get(
        normalize(activity.place)
      );

      if (!attraction) {
        return activity;
      }

      return {
        ...activity,
        attractionId: attraction.id,
        distance: attraction.distance,
        imageUrl: attraction.imageUrl,
      };
    }),
  }));
};

export { enrichActivities };