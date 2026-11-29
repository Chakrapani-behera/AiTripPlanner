export const getTravelGroupScore = (
  attraction,
  travelGroup
) => {
  const { type } = travelGroup;

  switch (type) {
    case "family":
      return attraction.categories.some(
        (c) =>
          c.includes("entertainment")
      )
        ? 30
        : 0;

    case "couple":
      return attraction.historic
        ? 20
        : 0;

    case "friends":
      return attraction.categories.some(
        (c) =>
          c.includes("entertainment")
      )
        ? 25
        : 0;

    case "solo":
      return attraction.historic
        ? 20
        : 10;

    case "business":
      return attraction.historic
        ? 10
        : 5;

    default:
      return 0;
  }
};
/* const str = "hello world";
const arr = ["hello world"];

String:

str.includes("hello")

→ true (substring exists)

Array:

arr.includes("hello")

→ false (no element exactly equal to "hello")*/
export const calculateAttractionScore =
  ({
    attraction,
    distance,
    travelGroup,
  }) => {
    let score = 100;

    score -= distance * 2;

    if (
      attraction.historic === "yes"
    ) {
      score += 20;
    }

    if (
      attraction.artworkType ===
      "statue"
    ) {
      score += 5;
    }

    score += getTravelGroupScore(
      attraction,
      travelGroup
    );

    return score;
  };