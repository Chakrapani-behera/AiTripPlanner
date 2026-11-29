import { TravelStyle } from "./trip.types";



export type ReplanFormData = {

    budget: number;

    travelStyle: TravelStyle;

    instructions: string;
};
export type EditableReplanField =
    Exclude<
        keyof ReplanFormData,
        "interests"
    >;

export type ReplanState = {

    form: ReplanFormData;

};
export type ReplanAction =

    | {

        type: "SET_FIELD";

        payload: {

            name: EditableReplanField;

            value:
                ReplanFormData[EditableReplanField];

        };

    };