import fetchWithAuth from "./fetchWithAuth";

export const replanTrip = async (tripId: string, changes: Record<string, any>) => {
  return await fetchWithAuth(`/api/trips/${tripId}/replan`, { method: "POST", body: JSON.stringify(changes) });
};

export default replanTrip;
