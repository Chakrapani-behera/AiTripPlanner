"use client";

import { useState } from "react";
import { TripPlan } from "@/lib/types/trip.types";
import TripHeader from "./TripHeader";
import TripSummary from "./TripSummary";
import CostBreakdownCard from "./CostBreakdownCard";
import Warning from "./Warning";
import DayCard from "./DayCard";
import RecommendationCard from "./RecommendationCard";
import ReplanButton from "./ReplanButton";
import DownloadPdfButton from "./DownloadPdfButton";
import ShareTripButton from "./shareTripButton";

const TripPlanView = ({
    TripPlanData,
    tripId,
    tripInput,
    notice,
    onReplanStart
}: {
    TripPlanData: TripPlan;
    tripId?: string;
    tripInput?: any;
    notice?: string | null;
    onReplanStart?: () => void;
}) => {
    const { title, days, warnings, summary, costBreakdown, recommendations } = TripPlanData;
    const [showNotice, setShowNotice] = useState(true);

    return (
        <div className="space-y-8">
            {notice && showNotice && (
                <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r shadow-sm flex justify-between items-start">
                    <div className="flex items-center gap-3">
                        <svg className="w-6 h-6 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                        <div>
                            <h4 className="font-semibold text-amber-800">Replan Notice</h4>
                            <p className="text-amber-700 text-sm">{notice}</p>
                        </div>
                    </div>
                    <button
                        onClick={() => setShowNotice(false)}
                        className="text-amber-600 hover:text-amber-800 font-bold px-2 py-1"
                        aria-label="Dismiss notice"
                    >
                        ✕
                    </button>
                </div>
            )}
            <TripHeader title={title} />
            <TripSummary summary={summary} />
            <CostBreakdownCard costBreakdown={costBreakdown} />
            {warnings && <Warning warnings={warnings} />}
            <div className="space-y-4">
                {days.map((day, index) => (
                    <DayCard key={index} dayDetails={day} />
                ))}
            </div>
            <div className="space-y-4">
                {recommendations && <RecommendationCard recommendations={recommendations} />}
            </div>
            {tripId && tripInput && (
                <div className="flex gap-3">
                    <ReplanButton
                        tripId={tripId}
                        initialValues={{
                            budget: tripInput.budgetLimit ?? 0,
                            travelStyle: tripInput.travelStyle ?? "mid_range",
                            instructions: ""
                        }}
                        onReplanStart={onReplanStart}
                    />
                    <DownloadPdfButton
                        tripId={tripId}
                        title={title}
                    />
                    <ShareTripButton
                        tripId={tripId}
                    />
                </div>
            )}
        </div>
    );
};

export default TripPlanView;