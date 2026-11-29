import { Input } from "@/components/ui/Input";
import { inputChangeEvent } from "@/lib/types/events.types";
import {
  Action,
  EditableTripField,
  State,
} from "@/lib/types/trip.types";

type Props = {
  state: State;
  dispatch: React.Dispatch<Action>;
};

const tripFields: {
  type: string;
  name: EditableTripField;
}[] = [
  { type: "date", name: "startDate" },
  { type: "date", name: "endDate" },
  { type: "number", name: "budgetLimit" },
];

const TripFields = ({ state, dispatch }: Props) => {
  const tripInput = state.tripInput;

  const handleChange = (e: inputChangeEvent) => {
    const { name, value } = e.target;

    dispatch({
      type: "SET_FIELD",
      payload: {
        name: name as EditableTripField,
        value:
          name === "budgetLimit"
            ? Number(value)
            : value,
      },
    });
  };

  return (
    <>
      {tripFields.map(({ name, type }) => (
        <Input
          key={name}
          name={name}
          type={type}
          value={String(tripInput[name])}
          onChange={handleChange}
        />
      ))}
    </>
  );
};

export default TripFields;