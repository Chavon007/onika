import z from "zod";
import { imageFileSchema, videoFileSchema } from "./mediaRules";
export const postJobSchema = z.object({
  category: z
    .string()
    .min(1, "Category you need must be more than 1 character"),
  description: z
    .string()
    .min(10, "Please describe the job in at least 10 characters")
    .max(600, "Too long"),
  priority: z.enum(["ASAP", "Today", "This week", "Flexible"]),
  images: z
    .array(imageFileSchema)
    .min(3, "Please upload at least 3 images of he job")
    .max(6, "You can upload a maximum of 6 images of the job"),
  video: videoFileSchema.optional(),
  state: z.string().min(1, "Please enter right state"),
  city: z.string().min(1, "City can't be less than 1 character"),
  lga: z.string().min(1, "Please put your Local Government area"),
  price: z.number().min(1),
  landmark: z.string().min(1, "landmark can't be less than 1 character"),
  address: z.string().min(1, "address  can't be less than 1 character"),
});

export const privateJobBookingSchema = z.object({
  artisanId: z.string().min(1, "Artisan is required"),
  description: z
    .string()
    .min(10, "Please describe the job in at least 10 characters")
    .max(600, "Too long"),
  date: z
    .string()
    .min(1, "Please pick a date")
    .refine((v) => {
      const picked = new Date(`${v}T00:00:00`);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return picked >= today;
    }, "Date can't be in the past"),
  address: z.string().min(3, "Adress must be at least 3 characters long"),
  images: z
    .array(imageFileSchema)
    .min(3, "Please upload at least 3 images of he job")
    .max(6, "You can upload a maximum of 6 images of the job"),
  price: z.number().min(1),
  video: videoFileSchema.optional(),
});

export type postJobDTO = z.infer<typeof postJobSchema>;
export type PrivetJobBookingDTO = z.infer<typeof privateJobBookingSchema>;
