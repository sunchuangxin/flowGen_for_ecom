import { z } from "zod";

export const workflowRequestSchema = z.object({
  prompt: z.string().min(1, "Prompt is required."),
});

export const assetUploadSchema = z.object({
  label: z.string().min(1),
  kind: z.string().min(1),
  url: z.string().url(),
  projectId: z.string().min(1).default("default-project"),
});
