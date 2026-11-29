"use client";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { TripPlan } from "@/lib/types/trip.types";
import { safeApiCall } from "@/lib/utils/safeApiCall";
import { getSharedTrip } from "@/lib/api/sharedTrip";
import { ErrorMessage } from "@/components/ui/ErrorMessage";
import TripPlanView from "@/components/trip/TripById/TripPlanView";

const SharedTripPage = () => {
    const params = useParams();
    const token = params?.token as string;
    const [tripData, setTripData] = useState<TripPlan | null>(null);
    const [error, setError] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(true);
    useEffect(() => {
        if (!token) return;
        const fetchSharedTrip = async () => {
            const data = await safeApiCall(
                () => getSharedTrip(token),
                { setError, setLoading }
            );
            if (data) setTripData(data);
        };
        fetchSharedTrip();
    }, [token]);

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-[60vh]">
                <p className="text-lg font-medium text-gray-600">Loading shared trip...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex flex-col justify-center items-center min-h-[60vh] px-4">
                <ErrorMessage message={error} />
            </div>
        );
    }

    if (tripData) {
        return <TripPlanView TripPlanData={tripData} />;
    }

    return null;
};

export default SharedTripPage;
