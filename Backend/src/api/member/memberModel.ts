import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";
import { z } from "zod";
import { commonValidations } from "@/common/utils/commonValidation";

extendZodWithOpenApi(z);

export type Member = z.infer<typeof MemberSchema>;
export const MemberSchema = z.object({
	id: z.string().uuid(),
	name: z.string(),
	email: z.string().email(),
	phone: z.string().nullable(),
	createdAt: z.date(),
	updatedAt: z.date(),
});

export const MemberSummarySchema = z.object({
	id: z.string().uuid(),
	name: z.string(),
	email: z.string().email(),
	phone: z.string().nullable(),
	createdAt: z.coerce.date(),
	activeMembership: z
		.object({
			id: z.string().uuid(),
			planName: z.string(),
			startDate: z.string(),
			endDate: z.string(),
		})
		.nullable(),
	lastCheckIn: z.string().nullable(),
	checkInCount30Days: z.number(),
});

export const CreateMemberSchema = z.object({
	body: z.object({
		name: z.string().min(1).max(255),
		email: z.string().email(),
		phone: z.string().max(50).optional(),
	}),
});

export const GetMemberSchema = z.object({
	params: z.object({ id: commonValidations.uuid }),
});
