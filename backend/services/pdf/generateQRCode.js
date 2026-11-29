import QRCode from "qrcode";

const generateQRCode = async (tripId) => {

    const url = `${process.env.FRONTEND_URL}/trips/${tripId}`;

    // toDataURL returns a "data:image/png;base64,..." string.
    // PDFKit needs a raw Buffer, so strip the prefix and decode.
    const dataUri = await QRCode.toDataURL(url, {
        margin: 2,
        width: 300,
        color: { dark: "#1e3a5f", light: "#ffffff" }
    });

    const base64 = dataUri.replace(/^data:image\/png;base64,/, "");
    return Buffer.from(base64, "base64");

};

export default generateQRCode;