import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";
import { z } from "zod";

extendZodWithOpenApi(z);

export type Plan = z.infer<typeof PlanSchema>;
export const PlanSchema = z.object({
	id: z.string().uuid(),
	name: z.string(),
	description: z.string().nullable(),
	price: z.string(),
	durationDays: z.number(),
	createdAt: z.coerce.date(),
});
