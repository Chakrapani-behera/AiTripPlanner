import { WeatherSummary } from "@/lib/types/trip.types";
const WeatherCard = ({ weather }: { weather: WeatherSummary}) => {
    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toISOString().split('T')[0]; // Returns date in YYYY-MM-DD format
    }
    const {available,reason,partialForecast,forecastEndDate,summary}=weather

    if(!available) return <div>
        <p>Weather information is not available at the moment.</p>
        <p>Reason: {reason}</p>
    </div>
   return (
    <div className="bg-white shadow-md rounded-lg p-4">
      <h2 className="text-xl font-semibold mb-2">Weather Summary</h2>
        {
            partialForecast ? (
                <p>Weather information is partially available. Forecast is available until {formatDate(forecastEndDate as string)}.</p>
            ) : (
                summary.map(({startDate,endDate,advice}, index) => (
                    <div key={index} className="border rounded-lg p-4 mb-2">
                        {startDate === endDate ? (
                            <p className="font-semibold">Date: {formatDate(startDate)}</p>
                        ) : (
                            <p className="font-semibold">From: {formatDate(startDate)} To: {formatDate(endDate)}</p>
                        )}
                        <ul className="list-disc list-inside">
                            {advice.map((item, idx) => (
                                <li key={idx}>{item}</li>
                            ))}
                        </ul>   
                    </div>
                ))  
            )
        }
    </div>
  );
}
export default WeatherCard; 