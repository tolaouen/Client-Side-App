export const bytesToImageSrc = (bytes: number[]): string => {
    const uint8 = new Uint8Array(bytes);
    const binary = uint8.reduce(
        (acc, byte) => acc + String.fromCharCode(byte),
        "",
    );
    const base64 = btoa(binary);

    // Detect image type from magic bytes
    let mimeType = "image/jpeg"; // default
    if (uint8[0] === 0x89 && uint8[1] === 0x50) mimeType = "image/png";
    else if (uint8[0] === 0x47 && uint8[1] === 0x49) mimeType = "image/gif";
    else if (uint8[0] === 0x52 && uint8[1] === 0x49) mimeType = "image/webp";

    return `data:${mimeType};base64,${base64}`;
};

export const getImageSrc = (image: any): string => {
    if (!image) return "/placeholder.png";
    if (typeof image === "string") return image; // already a URL or base64
    if (Array.isArray(image) && image[0] instanceof File)
        return URL.createObjectURL(image[0]);
    return bytesToImageSrc(image); // byte array
};
