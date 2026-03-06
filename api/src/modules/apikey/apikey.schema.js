import { z } from "zod";

export const apikeySchema = z
  .object({
    clientName: z
      .string()
      .min(3, "Le nom doit faire au moins 3 caractères")
      .trim(),
  })
  .strict();
