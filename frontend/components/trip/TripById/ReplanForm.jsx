"use client";

import { useMemo, useReducer } from "react";

import { Button } from "@/components/ui/Button";
import {formSubmitEvent} from "@/lib/types/events.types"

import { replanReducer } from "@/reducers/replanReducer";

const ReplanForm = ({
    tripId,
    initialValues,
    loading,
    onSubmit,
    onClose
}) => {

    const [state, dispatch] = useReducer(
        replanReducer,
        {
            form: initialValues
        }
    );

    const changes = useMemo(() => {

        const changed = {};

        Object.keys(state.form).forEach((key) => {

            const field = key;

            if (
                JSON.stringify(state.form[field]) !==
                JSON.stringify(initialValues[field])
            ) {

                changed[field] = state.form[field];

            }

        });

        return changed;

    }, [state.form, initialValues]);

    const handleSubmit = (e) => {

        e.preventDefault();

        if (
            Object.keys(changes).length === 0
        ) {

            return;

        }

        onSubmit(changes);

    };

    return (

        <form
            onSubmit={handleSubmit}
            className="space-y-6"
        >

            <div>

                <label>
                    Budget
                </label>

                <input
                    type="number"
                    className="w-full border rounded p-2"
                    value={state.form.budget}
                    onChange={(e) =>
                        dispatch({

                            type: "SET_FIELD",

                            payload: {

                                name: "budget",

                                value: Number(
                                    e.target.value
                                )

                            }

                        })
                    }
                />

            </div>

            <div>

                <label>
                    Travel Style
                </label>

                <select
                    className="w-full border rounded p-2"
                    value={state.form.travelStyle}
                    onChange={(e) =>
                        dispatch({

                            type: "SET_FIELD",

                            payload: {

                                name: "travelStyle",

                                value: e.target.value

                            }

                        })
                    }
                >

                    <option value="budget">
                        Budget
                    </option>

                    <option value="balanced">
                        Balanced
                    </option>

                    <option value="luxury">
                        Luxury
                    </option>

                </select>

            </div>

            

            <div>

                <label>
                    Additional Instructions
                </label>

                <textarea
                    rows={4}
                    className="w-full border rounded p-2"
                    value={
                        state.form.instructions
                    }
                    onChange={(e) =>
                        dispatch({

                            type: "SET_FIELD",

                            payload: {

                                name: "instructions",

                                value: e.target.value

                            }

                        })
                    }
                />

            </div>

            <div className="flex justify-end gap-3">

                <Button
                    type="button"
                    onClick={onClose}
                >
                    Cancel
                </Button>

                <Button
                    type="submit"
                    disabled={
                        loading ||
                        Object.keys(changes).length === 0
                    }
                >
                    {
                        loading
                            ? "Replanning..."
                            : "Replan Trip"
                    }
                </Button>

            </div>

        </form>

    );

};

export default ReplanForm;