export const weatherRules = [
  {
    check: (day) => day.rainChance >= 70,
    advice: "Carry an umbrella and prioritize indoor attractions."
  },

  {
    check: (day) => day.maxTemperature >= 35,
    advice: "Avoid outdoor sightseeing between 12 PM and 3 PM."
  },

  {
    check: (day) => day.minTemperature <= 10,
    advice: "Carry warm clothes."
  },

  {
    check: (day) => day.windSpeed >= 30,
    advice: "Avoid boating and outdoor adventure activities."
  },

  {
    check: (day) => day.uvIndex >= 8,
    advice: "Use sunscreen and stay hydrated."
  }
];