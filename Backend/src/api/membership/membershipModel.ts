import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";
import { z } from "zod";

import { commonValidations } from "@/common/utils/commonValidation";

extendZodWithOpenApi(z);

export type Membership = z.infer<typeof MembershipSchema>;
export const MembershipSchema = z.object({
	id: z.string().uuid(),
	memberId: z.string().uuid(),
	planId: z.string().uuid(),
	startDate: z.string(),
	endDate: z.string(),
	status: z.string(),
	cancelledAt: z.coerce.date().nullable(),
	createdAt: z.coerce.date(),
});

export const AssignMembershipSchema = z.object({
	body: z.object({
		memberId: z.string().uuid(),
		planId: z.string().uuid(),
		startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "startDate must be YYYY-MM-DD"),
	}),
});

export const CancelMembershipSchema = z.object({
	params: z.object({ id: commonValidations.uuid }),
});
