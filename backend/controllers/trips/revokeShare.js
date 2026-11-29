const revokeShare = async (
    req,
    res
) => {

    req.trip.share = {

        token: null,

        createdAt: null

    };

    await req.trip.save();

    res.json({

        success: true

    });

};

export default revokeShare;