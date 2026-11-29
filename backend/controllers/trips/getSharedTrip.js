import Trip from "../../models/trip.js";
import AIResponse from "../../models/AIResponse.js";

import sanitizeSharedTrip
from "../../services/share/sanitizeSharedTrip.js";

const getSharedTrip = async (
    req,
    res
) => {

    const { token } = req.params;

    const trip =
        await Trip.findOne({

            "share.token": token,

        });

    if (!trip) {

        return res
            .status(404)
            .json({

                error:
                    "Shared trip not found"

            });

    }

    const plan =
        await AIResponse.findOne({

            trip: trip._id,

            version:
                trip.latestVersion

        });

    if (!plan) {

        return res
            .status(404)
            .json({

                error:
                    "Trip plan not found"

            });

    }

    res.json(

        sanitizeSharedTrip(
            trip,
            plan
        )

    );

};

export default getSharedTrip;