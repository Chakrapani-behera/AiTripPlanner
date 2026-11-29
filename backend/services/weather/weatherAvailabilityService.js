export const canFetchWeather=(startDate)=>{
    const forecastLimit=new Date()
    forecastLimit.setDate(forecastLimit.getDate()+16)
    return startDate<=forecastLimit;
}
/*
Trip starts tomorrow → Fetch weather.
Trip starts in 10 days → Fetch weather.
Trip starts in 15 days and lasts 20 days → Fetch only the first part that's within the forecast window.
Trip starts next month → Don't fetch weather.
Trip starts next year → Don't fetch weather.
*/
export const getForecastEndDate = (
  endDate
) => {
  const forecastEndDate = new Date();

  forecastEndDate.setDate(
    forecastEndDate.getDate() + 16
  );

  return endDate < forecastEndDate
    ? endDate
    : forecastEndDate;
};
