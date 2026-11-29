import publicFetch from "./publicFetch";

export const getSharedTrip = async (token: string) => {
    return await publicFetch(`/api/public/share/${token}`);
};

export const sharedTrip = getSharedTrip;