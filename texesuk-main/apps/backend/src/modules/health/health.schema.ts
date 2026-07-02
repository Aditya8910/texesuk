import { z } from "zod";

export const healthQuerySchema = z.object({
  detailed: z.coerce.boolean().optional().default(false),
});

export type HealthQueryInput = z.infer<typeof healthQuerySchema>;
