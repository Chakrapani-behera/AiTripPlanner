import { attachWeatherAdvice } from "./weatherAdviceService.js";
import { canFetchWeather, getForecastEndDate } from "./weatherAvailabilityService.js"
import { generateWeatherSummary } from "./weatherSummaryService.js";
import { getOrSetCache } from "../../cache/cacheService.js";
import { WEATHER_CODES } from "./weatherCodeMapper.js";

export const getWeatherForecast = async ({
  destination,
  startDate,
  endDate
}) => {

  const { lat, lon } = destination.coordinates;

  const start = startDate.toISOString().split("T")[0];
  const end = endDate.toISOString().split("T")[0];

  return getOrSetCache({

    key: `weather:${lat}:${lon}:${start}:${end}`,

    ttl: 60 * 60 * 6,

    fetcher: async () => {

      const url =
        `https://api.open-meteo.com/v1/forecast` +
        `?latitude=${lat}` +
        `&longitude=${lon}` +
        `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,uv_index_max,wind_speed_10m_max` +
        `&start_date=${start}` +
        `&end_date=${end}` +
        `&timezone=auto`;

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(
          "Failed to fetch weather forecast"
        );
      }

      const data = await response.json();

      return data.daily.time.map((date, index) => ({
        date,

        condition:
          WEATHER_CODES[data.daily.weather_code[index]] ??
          "Unknown",

        weatherCode:
          data.daily.weather_code[index],

        maxTemperature:
          data.daily.temperature_2m_max[index],

        minTemperature:
          data.daily.temperature_2m_min[index],

        rainChance:
          data.daily.precipitation_probability_max[index],

        windSpeed:
          data.daily.wind_speed_10m_max[index],

        uvIndex:
          data.daily.uv_index_max[index]
      }));
    }

  });
};


export const fetchWeather = async (tripInput) => {
    const {
        startDate,
        endDate,
        destinations
    } = tripInput;

    const recommendations = {};

    const weatherAvailable =
        canFetchWeather(startDate);

    const forecastEndDate =
        getForecastEndDate(endDate);

    await Promise.all(

        destinations.map(async (destination) => {

            if (!weatherAvailable) {

                recommendations[destination.id] = {

                    available: false,

                    reason:
                        "Weather forecast is only available within the next 16 days.",

                    forecasts: []

                };
                return;
            }

            let forecasts;
            try {
                forecasts =
                    await getWeatherForecast({

                        destination,

                        startDate,

                        endDate: forecastEndDate

                    });
            } catch (error) {
                console.error(`Weather fetch failed for ${destination.name}:`, error.message);
                recommendations[destination.id] = {
                    available: false,
                    reason: "Weather forecast service is temporarily unavailable.",
                    forecasts: [],
                    summary: []
                };
                return;
            }

            if (!forecasts) {
                recommendations[destination.id] = {
                    available: false,
                    reason: "Weather forecast service is temporarily unavailable.",
                    forecasts: [],
                    summary: []
                };
                return;
            }

            const forecastsWithAdvice =
                attachWeatherAdvice(
                    forecasts
                );

            recommendations[destination.id] = {

                available: true,

                partialForecast:
                    forecastEndDate.getTime() !==
                    endDate.getTime(),

                forecastEndDate,

                forecasts:
                    forecastsWithAdvice,
                summary: generateWeatherSummary(forecastsWithAdvice)
            };

        })

    );

    return recommendations;
};
