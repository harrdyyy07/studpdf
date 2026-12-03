import { generateReactHelpers } from "@uploadthing/react";
import type { OurFileRouter } from "@/worker/uploadthingCore";

// Generate typed React hook helper functions
export const { useUploadThing, uploadFiles } = generateReactHelpers<OurFileRouter>();
