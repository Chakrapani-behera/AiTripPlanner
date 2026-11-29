const buildShareResponse = (token) => {
    const baseUrl = process.env.FRONTEND_URL || "http://localhost:3000";
    return {
        url: `${baseUrl}/share/${token}`
    };
};

export default buildShareResponse;