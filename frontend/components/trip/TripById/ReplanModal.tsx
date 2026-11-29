"use client";

import { useEffect } from "react";

import ReplanForm from "./ReplanForm";
import { useState } from "react";
import { replanTrip } from "@/lib/api/replan";

import { ReplanFormData } from "@/lib/types/replan.types";

type Props = {

    open: boolean;

    tripId: string;

    initialValues: ReplanFormData;

    onClose: () => void;

    onReplanStart?: () => void;

};

const ReplanModal = ({
    open,
    tripId,
    initialValues,
    onClose,
    onReplanStart
}: Props) => {

    const [loading, setLoading] = useState(false);

    useEffect(() => {

        if (!open) return;

        const handleKeyDown = (
            event: KeyboardEvent
        ) => {

            if (event.key === "Escape") {

                onClose();

            }

        };

        window.addEventListener(
            "keydown",
            handleKeyDown
        );

        return () => {

            window.removeEventListener(
                "keydown",
                handleKeyDown
            );

        };

    }, [open, onClose]);

    if (!open) {

        return null;

    }

    return (

        <div
            className="
                fixed
                inset-0
                z-50
                flex
                items-center
                justify-center
                bg-black/50
                p-4
            "
            onClick={onClose}
        >

            <div
                className="
                    w-full
                    max-w-2xl
                    rounded-xl
                    bg-white
                    p-6
                    shadow-xl
                "
                onClick={(e) =>
                    e.stopPropagation()
                }
            >

                <h2 className="mb-6 text-2xl font-bold">

                    Replan Trip

                </h2>

                <ReplanForm
                    tripId={tripId}
                    initialValues={initialValues}
                    loading={false}
                    onSubmit={async (changes: Partial<ReplanFormData>) => {
                        try {
                            setLoading(true);
                            // Open SSE and show progress UI FIRST so we
                            // don't miss early progress events from the job.
                            onReplanStart?.();
                            onClose();
                            await replanTrip(tripId, changes);
                        } catch (err) {
                            console.error("Replan failed:", err);
                        } finally {
                            setLoading(false);
                        }
                    }}
                    onClose={onClose}
                />

            </div>

        </div>

    );

};

export default ReplanModal;