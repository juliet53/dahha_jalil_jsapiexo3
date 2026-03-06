import { z } from "zod";

export const orderSchema = z
  .object({
    user_id: z.number().positive("Le user_id doit être positif"),
    product_id: z.number().positive("Le product_id doit être positif"),
  })
  .strict();
