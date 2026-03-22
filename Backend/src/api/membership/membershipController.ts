import type { Request, RequestHandler, Response } from "express";

import { membershipService } from "./membershipService";

class MembershipController {
	public assign: RequestHandler = async (req: Request, res: Response) => {
		const { memberId, planId, startDate } = req.body;
		const result = await membershipService.assign(memberId, planId, startDate);
		res.status(result.statusCode).send(result);
	};

	public cancel: RequestHandler = async (req: Request, res: Response) => {
		const result = await membershipService.cancel(req.params.id as string);
		res.status(result.statusCode).send(result);
	};
}

export const membershipController = new MembershipController();
