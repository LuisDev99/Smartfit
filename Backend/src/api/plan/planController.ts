import type { Request, RequestHandler, Response } from "express";

import { planService } from "./planService";

class PlanController {
	public list: RequestHandler = async (_req: Request, res: Response) => {
		const result = await planService.findAll();
		res.status(result.statusCode).send(result);
	};
}

export const planController = new PlanController();
