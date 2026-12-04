import { v2 as cloudinary } from "cloudinary";

export interface ImageUploadResult {
    url: string;
    publicId: string;
}

function initCloudinary() {
    const cloudName = process.env.CLOUDINARY_CLOUD_NAME?.trim();
    const apiKey = process.env.CLOUDINARY_API_KEY?.trim();
    const apiSecret = process.env.CLOUDINARY_API_SECRET?.trim();

    if (!cloudName || !apiKey || !apiSecret) {
        throw new Error("Missing CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, or CLOUDINARY_API_SECRET");
    }

    cloudinary.config({
        cloud_name: cloudName,
        api_key: apiKey,
        api_secret: apiSecret,
        secure: true,
    });
}

export async function uploadImageBuffer(
    buffer: Buffer,
    folder = "lms-mvp/images"
): Promise<ImageUploadResult> {
    initCloudinary();

    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            {
                folder,
                resource_type: "image",
            },
            (error, result) => {
                if (error || !result) {
                    reject(error || new Error("Cloudinary image upload failed"));
                    return;
                }
                resolve({
                    url: result.secure_url,
                    publicId: result.public_id,
                });
            }
        );

        stream.end(buffer);
    });
}

export async function deleteImageByPublicId(publicId: string): Promise<void> {
    initCloudinary();
    await cloudinary.uploader.destroy(publicId, { resource_type: "image" });
}