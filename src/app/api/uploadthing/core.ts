import { createUploadthing, type FileRouter } from "uploadthing/next";
import { z } from "zod";
import { db } from "@/lib/db";

const f = createUploadthing();

// FileRouter for your app, can contain multiple FileRoutes
export const ourFileRouter = {
    // Define as many FileRoutes as you like, each with a unique routeSlug
    imageUploader: f({ image: { maxFileSize: "4MB" } })
        .input(z.undefined())
        // Set permissions and file types for this FileRoute
        .middleware(async ({ req }) => {
            // This code runs on your server before upload
            // const user = await auth(req);

            // If you throw, the user will not be able to upload
            // if (!user) throw new Error("Unauthorized");

            // Whatever is returned here is accessible in onUploadComplete as `metadata`
            return { userId: "user.id" }; // Mock user ID for now
        })
        .onUploadComplete(async ({ metadata, file }) => {
            // This code RUNS ON YOUR SERVER after upload
            const configuration = await db.configuration.create({
                data: {
                    imageUrl: file.url,
                    height: 500, // These would ideally come from the image metadata or client
                    width: 500,
                },
            });

            return { configId: configuration.id };
        }),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;
