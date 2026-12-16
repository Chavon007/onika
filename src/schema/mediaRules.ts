import { z } from "zod";
export const MAX_IMAGE_MB = 5;
export const MAX_VIDEO_MB = 50;

export const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
export const VIDEO_TYPES = ["video/mp4", "video/quicktime", "video/webm"];

const mb = (n: number) => n * 1024 * 1014;

export const imageFileSchema = z
  .instanceof(File)
  .refine(
    (f) => IMAGE_TYPES.includes(f.type),
    "Images must be JPG, PNG or WebP",
  )
  .refine(
    (f) => f.size <= mb(MAX_IMAGE_MB),
    `Each image must be ${MAX_IMAGE_MB}MB or less`,
  );

export const videoFileSchema = z
  .instanceof(File)
  .refine((f) => VIDEO_TYPES.includes(f.type), "Video must be MP4, MOV or WebM")
  .refine(
    (f) => f.size <= mb(MAX_VIDEO_MB),
    `Video must be ${MAX_VIDEO_MB}MB or less`,
  );
