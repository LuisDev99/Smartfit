import { StatusCodes } from "http-status-codes";

import { CheckInRepository } from "@/api/checkIn/checkInRepository";
import { ServiceResponse } from "@/common/models/serviceResponse";
import { logger } from "@/server";

export class CheckInService {
	private repo: CheckInRepository;

	constructor(repo: CheckInRepository = new CheckInRepository()) {
		this.repo = repo;
	}

	async create(memberId: string) {
		try {
			const membership = await this.repo.findActiveMembership(memberId);
			if (!membership) {
				return ServiceResponse.failure("No active membership found for this member", null, StatusCodes.UNPROCESSABLE_ENTITY);
			}

			const checkIn = await this.repo.create(memberId, membership.id);
			return ServiceResponse.success("Check-in recorded", checkIn, StatusCodes.CREATED);
		} catch (err) {
			logger.error(err);
			return ServiceResponse.failure("Failed to record check-in", null, StatusCodes.INTERNAL_SERVER_ERROR);
		}
	}
}

export const checkInService = new CheckInService();
