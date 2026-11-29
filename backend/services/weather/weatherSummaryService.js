export const generateWeatherSummary = (forecasts) => {
    if (!forecasts.length) return [];
    const groups = [];
    let currentGroup = {
        startDate: forecasts[0].date,
        endDate: forecasts[0].date,
        advice: forecasts[0].advice
    };
    let currentKey = generateAdviceKey(forecasts[0].advice);

    for (let i = 1; i < forecasts.length; i++) {
        const forecast = forecasts[i];
        const forecastKey = generateAdviceKey(forecast.advice);

        if (forecastKey === currentKey) {
            currentGroup.endDate = forecast.date;
            continue;
        }

        groups.push(currentGroup);

        currentGroup = {
            startDate: forecast.date,
            endDate: forecast.date,
            advice: forecast.advice
        };

        currentKey = forecastKey;
    }

    groups.push(currentGroup);

    return groups;
};
// Array.sort() modifies the original array.
// Here,

// [...advice]

// creates a copy of the array.
const generateAdviceKey=(advice)=>{
    return [...advice].sort().join("|")
}