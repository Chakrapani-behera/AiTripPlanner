"use client"

import { downloadTripPdf } from "@/lib/api/trip"


export const useDownloadTripPdf = () => {
    const download = async (tripId: string, title: string) => {
        try {
            const blob = await downloadTripPdf(tripId);
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `${title}.pdf`;
            a.click();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error("Failed to download trip PDF:", error);
        }
    };
    return { download };
};