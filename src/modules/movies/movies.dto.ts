import { z } from "zod";

export const SearchMoviesViaVectorDto = z.object({
  vector: z
    .array(z.number())
    .min(1, "Vector cannot be empty")
    .max(1536, "Vector cannot exceed 1536 dimensions")
    .refine(
      (vector) =>
        vector.every(
          (number_) => !Number.isNaN(number_) && Number.isFinite(number_),
        ),
      "All vector elements must be valid finite numbers",
    ),
});

export type SearchMoviesViaVectorRequest = z.infer<
  typeof SearchMoviesViaVectorDto
>;
