"use client";

import { useDownloadTripPdf } from "@/hooks/useDownloadTripPdf"

type Props = {

    tripId: string;

    title: string;

};

const DownloadPdfButton = ({
    tripId,
    title
}: Props) => {

    const { download } =
        useDownloadTripPdf();

    return (

        <button

            onClick={() =>
                download(
                    tripId,
                    title
                )
            }

            className="px-4 py-2 rounded bg-red-600 text-white"

        >

            Download PDF

        </button>

    );

};

export default DownloadPdfButton;