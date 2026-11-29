"use client";

import { useState } from "react";

import {
    createShareLink,
    revokeShareLink
} from "@/lib/api/trip";

export const useShareTrip = () => {
    const [shareUrl, setShareUrl] =
        useState("");

    const create = async (tripId: string) => {
        try {
            const data = await createShareLink(tripId);
            setShareUrl(data.url);
        } catch (error) {
            console.error("Failed to create share link:", error);
        }
    };

    const revoke = async (tripId: string) => {
        try {
            await revokeShareLink(tripId);
            setShareUrl("");
        } catch (error) {
            console.error("Failed to revoke share link:", error);
        }
    };

    return {

        shareUrl,

        create,

        revoke

    };

};