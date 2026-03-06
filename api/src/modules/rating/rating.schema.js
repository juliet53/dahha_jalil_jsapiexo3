import { z } from "zod";

export const ratingSchema = z
  .object({
    note: z
      .number()
      .min(1, "La note doit être ≥ 1")
      .max(5, "La note doit être ≤ 5"),
    user_id: z.number().positive("Le user_id doit être positif"),
    product_id: z.number().positive("Le product_id doit être positif"),
  })
  .strict();
