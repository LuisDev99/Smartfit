import type { Request, RequestHandler, Response } from "express";
import { memberService } from "@/api/member/memberService";

class MemberController {
	public create: RequestHandler = async (req: Request, res: Response) => {
		const { name, email, phone } = req.body;
		const result = await memberService.create({ name, email, phone });
		res.status(result.statusCode).send(result);
	};

	public list: RequestHandler = async (req: Request, res: Response) => {
		const q = req.query.q as string | undefined;
		const result = await memberService.findAll(q);
		res.status(result.statusCode).send(result);
	};

	public get: RequestHandler = async (req: Request, res: Response) => {
		const result = await memberService.findById(req.params.id as string);
		res.status(result.statusCode).send(result);
	};
}

export const memberController = new MemberController();
