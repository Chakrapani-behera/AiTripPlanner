"use client";

import { useState } from "react";

import ReplanModal from "./ReplanModal";

import { ReplanFormData } from "@/lib/types/replan.types";

type Props = {

    tripId: string;

    initialValues: ReplanFormData;

    onReplanStart?: () => void;

};

const ReplanButton = ({
    tripId,
    initialValues,
    onReplanStart
}: Props) => {

    const [open, setOpen] =
        useState(false);

    return (
        <>

            <button
                onClick={() => setOpen(true)}
                className="
                    rounded-lg
                    bg-blue-600
                    px-4
                    py-2
                    text-white
                    hover:bg-blue-700
                "
            >
                Replan Trip
            </button>

            <ReplanModal
                open={open}
                tripId={tripId}
                initialValues={initialValues}
                onClose={() => setOpen(false)}
                onReplanStart={onReplanStart}
            />

        </>
    );

};

export default ReplanButton;