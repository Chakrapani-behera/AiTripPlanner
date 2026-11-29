import { TripInput } from "@/lib/types/trip.types";

type Props = {
  tripInput: TripInput;
};

const TripInputCard = ({ tripInput }: Props) => {
  const {
    source,
    destinations,
    startDate,
    endDate,
    budgetLimit,
    travelStyle,
    travelGroup,
  } = tripInput;
    const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-IN");

  return (
    <div className="border rounded-lg p-4 space-y-2">
      <h2 className="font-semibold">Trip Inputs</h2>
      <p>
        <strong>Source:</strong>{" "}
        {source?.placeName ?? "Not selected"}
      </p>

      <DestinationCard destinations={destinations} />

      <p>Start Date: {formatDate(startDate)}</p>
        <p>End Date: {formatDate(endDate)}</p>

      <p>
        <strong>Budget Limit:</strong> ₹{budgetLimit}
      </p>

      <p>
        <strong>Travel Style:</strong> {travelStyle}
      </p>

      <p>
        <strong>Travel Group:</strong>{" "}
        {travelGroup.type} ({travelGroup.count})
      </p>
    </div>
  );
};

export default TripInputCard;

type DestinationCardProps = {
  destinations: TripInput["destinations"];
};

const DestinationCard = ({
  destinations,
}: DestinationCardProps) => {
  return (
    <div>
      <strong>Destinations:</strong>

      {destinations.length === 0 ? (
        <p>None selected</p>
      ) : (
        <ul className="list-disc ml-5">
          {destinations.map((destination) => (
            <li key={destination.id}>
              {destination.placeName}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};