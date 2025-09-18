import { z } from "zod";

const environmentSchema = z.object({
  MONGODB_URI: z.string().min(1, "MONGODB_URI is required"),
  PORT: z
    .string()
    .optional()
    .transform((value) => (value ? Number.parseInt(value, 10) : 3000))
    .refine(
      (value) => !Number.isNaN(value) && value > 0,
      "PORT must be a positive number",
    ),
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .optional()
    .default("development"),
});

/**
 * Validated environment configuration
 * Throws error if validation fails
 */
export const environment = environmentSchema.parse(process.env);

/**
 * Type for environment variables
 */
export type Environment = z.infer<typeof environmentSchema>;

// Extend global namespace with environment types
declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace NodeJS {
    // eslint-disable-next-line @typescript-eslint/no-empty-object-type
    interface ProcessEnvironment extends Environment {}
  }
}
