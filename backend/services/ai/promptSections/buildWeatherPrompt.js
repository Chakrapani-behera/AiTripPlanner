const formatDate = (date) =>
    new Date(date)
        .toISOString()
        .split("T")[0];

const buildWeatherPrompt = (
    weather
) => {

    if (!weather?.available) {
        return `
WEATHER

Forecast unavailable.

Reason:
${weather?.reason ?? "Weather data is unavailable."}
`;
    }

    const sections = [];

    sections.push(`
WEATHER
`);

    if (weather.partialForecast) {
        sections.push(`
Only a partial forecast is available.

Forecast available until:
${formatDate(weather.forecastEndDate)}
`);
    }

    sections.push(`
WEATHER ADVICE
`);

    for (const group of weather.summary) {

        sections.push(`
${formatDate(group.startDate)}
to
${formatDate(group.endDate)}

${group.advice
    .map(
        advice => `• ${advice}`
    )
    .join("\n")}
`);
    }

    return sections.join("\n");
};
export default buildWeatherPrompt;  