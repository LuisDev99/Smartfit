import { StatusCodes } from "http-status-codes";

import { PlanRepository } from "@/api/plan/planRepository";
import { ServiceResponse } from "@/common/models/serviceResponse";
import { logger } from "@/server";

export class PlanService {
	private repo: PlanRepository;

	constructor(repo: PlanRepository = new PlanRepository()) {
		this.repo = repo;
	}

	async findAll() {
		try {
			const plans = await this.repo.findAll();
			return ServiceResponse.success("Plans retrieved", plans);
		} catch (err) {
			logger.error(err);
			return ServiceResponse.failure("Failed to retrieve plans", null, StatusCodes.INTERNAL_SERVER_ERROR);
		}
	}
}

export const planService = new PlanService();
