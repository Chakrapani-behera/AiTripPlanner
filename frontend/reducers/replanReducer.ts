import { ReplanAction, ReplanState } from "@/lib/types/replan.types";

export const replanReducer = (
    state: ReplanState,
    action: ReplanAction
): ReplanState => {

    switch (action.type) {

        case "SET_FIELD":

            return {

                ...state,

                form: {

                    ...state.form,

                    [action.payload.name]:
                        action.payload.value

                }

            };
        default:

            return state;

    }

};