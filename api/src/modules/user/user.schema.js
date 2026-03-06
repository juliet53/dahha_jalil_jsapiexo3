import { z } from "zod";

export const userSchema = z
  .object({
    email: z
      .string()
      .min(5, "L'email doit faire au moins 5 caractères")
      .email("L'email doit être valide")
      .trim(),
    password: z
      .string()
      .min(3, "Le nom doit faire au moins 3 caractères")
      .trim(),
  })
  .strict();
