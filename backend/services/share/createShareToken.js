import { randomToken } from "../../utils/randomToken.js";
import Trip from "../../models/trip.js";

const createSharedToken = async (trip) => {
    if (trip.share?.token) {
        return trip.share.token;
    }
    const token = randomToken();
    const shareData = {
        token,
        createdAt: new Date()
    };
    await Trip.findByIdAndUpdate(trip._id, { share: shareData });
    trip.share = shareData;
    return token;
};
export default createSharedToken;