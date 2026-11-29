export const getTravelStyleScore = (
  hotel,
  travelStyle
) => {
  const stars = hotel.stars ?? 0;

  switch (travelStyle) {
    case "budget":
      return stars <= 2 ? 30 : -10;

    case "mid_range":
      return stars >= 3 &&
        stars <= 4
        ? 30
        : -10;

    case "luxury":
      return stars >= 4 ? 40 : -20;

    default:
      return 0;
  }
};
export const getTravelGroupScore = (
  hotel,
  travelGroup
) => {
  const { type } = travelGroup;

  switch (type) {
    case "solo":
      return hotel.rooms >= 1
        ? 10
        : 0;

    case "couple":
      return hotel.stars >= 3
        ? 20
        : 0;

    case "friends":
      return hotel.rooms >= 10
        ? 20
        : 0;

    case "family":
      return hotel.rooms >= 20
        ? 30
        : 0;

    case "business":
      return hotel.internetAccess
        ? 30
        : -10;

    default:
      return 0;
  }
};
export const calculateHotelScore = ({
  hotel,
  distance,
  travelStyle,
  travelGroup,
}) => {
  let score = 0;

  score += hotel.stars * 20;

  score -= distance * 2;

  score += getTravelStyleScore(
    hotel,
    travelStyle
  );

  score += getTravelGroupScore(
    hotel,
    travelGroup
  );

  return score;
};