"use client";

import { useState } from "react";

import ShareTripModal from "./shareTripModal"

type Props = {

    tripId: string;

};

const ShareTripButton = ({
    tripId
}: Props) => {

    const [open, setOpen] =
        useState(false);

    return (
        <>

            <button

                onClick={() => setOpen(true)}

                className="px-4 py-2 rounded bg-blue-600 text-white"

            >

                Share Trip

            </button>

            {

                open && (

                    <ShareTripModal

                        tripId={tripId}

                        onClose={() =>
                            setOpen(false)
                        }

                    />

                )

            }

        </>

    );

};

export default ShareTripButton;