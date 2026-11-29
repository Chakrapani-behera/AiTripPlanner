"use client";

import { useEffect, useState } from "react";

import { useShareTrip }
from "@/hooks/useShareTrip";

type Props = {

    tripId: string;

    onClose: () => void;

};

const ShareTripModal = ({
    tripId,
    onClose
}: Props) => {

    const [
        copied,
        setCopied
    ] = useState(false);

    const {

        shareUrl,

        create,

        revoke

    } = useShareTrip();

    useEffect(() => {

        create(tripId);

    }, [tripId]);

    const copy = async () => {

        await navigator.clipboard.writeText(
            shareUrl
        );

        setCopied(true);

        setTimeout(() => setCopied(false), 2000);

    };

    const nativeShare = async () => {

        if (
            navigator.share
        ) {

            await navigator.share({

                title: "My Trip",

                url: shareUrl

            });

        }

    };

    return (

        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">

            <div className="bg-white rounded-lg p-6 w-96 space-y-4">

                <h2 className="text-xl font-semibold">

                    Share Trip

                </h2>

                <input

                    readOnly

                    value={shareUrl}

                    className="w-full border rounded p-2"

                />

                <div className="flex gap-2">

                    <button
                        onClick={copy}
                        style={{
                            background: copied ? "#16a34a" : undefined,
                            color: copied ? "#fff" : undefined,
                            transition: "background 0.2s, color 0.2s"
                        }}
                    >
                        {copied ? "Copied ✓" : "Copy"}
                    </button>

                    <button
                        onClick={nativeShare}
                    >
                        Share
                    </button>

                    <button

                        onClick={() =>
                            revoke(tripId)
                        }

                    >
                        Stop Sharing
                    </button>

                </div>

                <button
                    onClick={onClose}
                >
                    Close
                </button>

            </div>

        </div>

    );

};

export default ShareTripModal;