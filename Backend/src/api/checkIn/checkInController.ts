import type { Request, RequestHandler, Response } from "express";

import { checkInService } from "./checkInService";

class CheckInController {
	public create: RequestHandler = async (req: Request, res: Response) => {
		const result = await checkInService.create(req.body.memberId);
		res.status(result.statusCode).send(result);
	};
}

export const checkInController = new CheckInController();
