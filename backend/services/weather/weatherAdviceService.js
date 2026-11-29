import {weatherRules} from "./weatherRules.js"
export const attachWeatherAdvice = (forecasts) => {
    if (!forecasts || !Array.isArray(forecasts)) return [];
    return forecasts.map(day => {

        const advice = weatherRules
            .filter(rule => rule.check(day))
            .map(rule => rule.advice);

        return {
            ...day,
            advice
        };

    });

};
