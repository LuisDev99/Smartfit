import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";
import { z } from "zod";

extendZodWithOpenApi(z);

export type CheckIn = z.infer<typeof CheckInSchema>;
export const CheckInSchema = z.object({
	id: z.string().uuid(),
	memberId: z.string().uuid(),
	membershipId: z.string().uuid(),
	checkedInAt: z.coerce.date(),
});

export const CreateCheckInSchema = z.object({
	body: z.object({
		memberId: z.string().uuid(),
	}),
});
