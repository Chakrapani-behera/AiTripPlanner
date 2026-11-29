"use client";
import { TripPlan } from "@/lib/types/trip.types";
import { useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import { getTripById } from "@/lib/api/trip";
import { safeApiCall } from "@/lib/utils/safeApiCall";
import TripPlanView from "@/components/trip/TripById/TripPlanView";
import { ErrorMessage } from "@/components/ui/ErrorMessage";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

const TripById = () => {
    const [error, setError] = useState<string>("");
    const [tripData, setTripData] = useState<TripPlan | null>(null);
    const [status, setStatus] = useState<string>("loading");
    const [progress, setProgress] = useState<number>(0);
    const [stage, setStage] = useState<string>("");
    const { tripId } = useParams();
    const openSSERef = useRef<(() => void) | null>(null);

    useEffect(() => {
        if (!tripId) return;

        let eventSource: EventSource | null = null;
        let receivedTerminalEvent = false;
        let completedAt: number | null = null;
        let pollingInterval: NodeJS.Timeout | null = null;

        const openSSE = () => {
            eventSource = new EventSource(
                `${BACKEND_URL}/api/sse/trip-status/${tripId}`,
                { withCredentials: true }
            );

            eventSource.onopen = () => {
                console.log("✅ Connected to SSE");
            };

            eventSource.onmessage = (event) => {
                const payload = JSON.parse(event.data);
                console.log("Received:", payload);

                setProgress(payload.progress);
                setStage(payload.stage);
                setStatus(payload.status);

                if (payload.status === "completed") {
                    receivedTerminalEvent = true;
                    completedAt = Date.now();
                    eventSource?.close();

                    // Use a plain async IIFE to avoid making onmessage async
                    (async () => {
                        try {
                            let data = null;
                            let retries = 0;
                            const maxRetries = 10;
                            
                            // Retry fetching the trip data with a small delay to ensure AIResponse is saved
                            while (!data && retries < maxRetries) {
                                data = await safeApiCall(
                                    () => getTripById(tripId as string),
                                    { setError }
                                );
                                
                                // If we got data but it doesn't have the full trip plan yet, wait and retry
                                if (data && !data.days) {
                                    console.log(`Trip data incomplete, retrying... (attempt ${retries + 1}/${maxRetries})`);
                                    await new Promise(resolve => setTimeout(resolve, 500));
                                    data = null;
                                    retries++;
                                } else {
                                    break;
                                }
                            }
                            
                            if (data?.days) {
                                const fullData = {
                                    ...data,
                                    recommendations: data.recommendations
                                };
                                setTripData(fullData);
                                setStatus("completed");
                            } else if (data?.status === "completed") {
                                // Trip marked as completed but AIResponse not yet available
                                setError("Trip data is being processed. Please refresh the page in a moment.");
                                setStatus("processing");
                            }
                        } catch {
                            setStatus("failed");
                        }
                    })();
                }

                if (payload.status === "failed") {
                    receivedTerminalEvent = true;
                    eventSource?.close();
                    setStatus("failed");
                    setError("Trip generation failed.");
                }
            };

            eventSource.onerror = (e) => {
                console.log("SSE Error", e);
                // EventSource auto-reconnects — only set failed if a
                // terminal event already told us the trip is done.
                if (receivedTerminalEvent) {
                    eventSource?.close();
                }
                // Do NOT set status to "failed" here; let the backend
                // status (completed/failed) drive the UI transition.
            };
        };

        // Expose openSSE so onReplanStart can connect SSE directly
        // without going through init() (which would see the old completed trip)
        openSSERef.current = openSSE;

        // Always check trip status via REST first
        const init = async () => {
            const data = await safeApiCall(
                () => getTripById(tripId as string),
                { setError }
            );

            if (!data) {
                setStatus("failed");
                setError("Trip not found or access denied.");
                return;
            }

            // Trip is already complete with full data — show it immediately
            if (data.status === "completed" && data.days) {
                const fullData = {
                    ...data,
                    recommendations: data.recommendations   // already Record<string, T> — pass through as-is
                };
                setTripData(fullData);
                setStatus("completed");
                return;
            }

            // Trip has already failed
            if (data.status === "failed") {
                setStatus("failed");
                setError("Trip generation failed.");
                return;
            }

            // Trip is pending/processing — subscribe via SSE and start polling
            setStatus("processing");
            setProgress(0);
            setStage("Initializing...");
            openSSE();

            // Also start a polling fallback in case SSE fails
            pollingInterval = setInterval(async () => {
                const latestData = await safeApiCall(
                    () => getTripById(tripId as string),
                    { setError }
                );

                if (latestData?.status === "completed" && latestData?.days) {
                    clearInterval(pollingInterval!);
                    eventSource?.close();
                    const fullData = {
                        ...latestData,
                        recommendations: latestData.recommendations
                    };
                    setTripData(fullData);
                    setStatus("completed");
                    setProgress(100);
                } else if (latestData?.status === "failed") {
                    clearInterval(pollingInterval!);
                    eventSource?.close();
                    setStatus("failed");
                    setError("Trip generation failed.");
                }
            }, 3000); // Poll every 3 seconds
        };

        init();

        // Cleanup
        return () => {
            if (eventSource) {
                eventSource.close();
            }
            if (pollingInterval) {
                clearInterval(pollingInterval);
            }
        };
    }, [tripId]);

    // Separate effect for stuck check to avoid infinite loops
    useEffect(() => {
        if (status === "processing" && progress === 100 && !tripData) {
            const stuckCheckTimeout = setTimeout(async () => {
                console.log("Stuck at 100%, attempting to fetch trip data...");
                try {
                    const data = await safeApiCall(
                        () => getTripById(tripId as string),
                        { setError }
                    );
                    if (data?.days) {
                        const fullData = {
                            ...data,
                            recommendations: data.recommendations
                        };
                        setTripData(fullData);
                        setStatus("completed");
                    }
                } catch (err) {
                    console.log("Failed to fetch trip data:", err);
                }
            }, 10000);

            return () => clearTimeout(stuckCheckTimeout);
        }
    }, [status, progress, tripData, tripId]);

    if (
        status === "loading" ||
        status === "processing"
    ) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] px-6">

                <h1 className="text-3xl font-bold mb-8">
                    Crafting Your AI Itinerary
                </h1>

                <div className="w-full max-w-xl">

                    {/* Progress Bar */}
                    <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">

                        <div
                            className="h-full bg-blue-600 transition-all duration-500"
                            style={{
                                width: `${progress}%`
                            }}
                        />

                    </div>

                    {/* Progress Percentage */}
                    <p className="mt-4 text-center text-xl font-semibold">
                        {progress}%
                    </p>

                    {/* Current Stage */}
                    <p className="mt-2 text-center text-gray-600">
                        {stage}
                    </p>

                </div>

            </div>
        );
    }

    if (status === "failed") {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] px-6">

                <h1 className="text-3xl font-bold text-red-600 mb-3">
                    Trip Generation Failed
                </h1>

                <p className="text-gray-600 mb-4">
                    We couldn't generate your itinerary.
                    Please try again later.
                </p>

                {error && (
                    <ErrorMessage message={error} />
                )}

            </div>
        );
    }

    if (status === "completed" && tripData) {
        return (
            <TripPlanView
                TripPlanData={tripData}
                tripId={tripId as string}
                tripInput={(tripData as any).tripInput}
                notice={(tripData as any).notice}
                onReplanStart={() => {
                    // Immediately show progress UI and connect SSE.
                    // Do NOT reset to "loading" — that re-runs init() which
                    // sees the old completed trip in the DB and renders the old plan.
                    setStatus("processing");
                    setProgress(0);
                    setStage("Queuing replan...");
                    setTripData(null);
                    setError("");
                    // Open SSE right away so we don't miss early progress events
                    openSSERef.current?.();
                }}
            />
        );
    }

    return null;
};
export default TripById;
