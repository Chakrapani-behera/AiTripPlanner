const sanitizeSharedTrip = (trip, plan) => {
    const planObj = plan.toObject({ flattenMaps: true });
    return {
        title: trip.title,
        ...planObj.response,
        recommendations: planObj.recommendations
    };
};
export default sanitizeSharedTrip;