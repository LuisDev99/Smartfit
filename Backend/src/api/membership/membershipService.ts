import { StatusCodes } from "http-status-codes";

import { MembershipRepository } from "@/api/membership/membershipRepository";
import { ServiceResponse } from "@/common/models/serviceResponse";
import { AppDataSource } from "@/database/dataSource";
import { Plan } from "@/database/entities/Plan";
import { logger } from "@/server";

function addDays(dateStr: string, days: number): string {
	const d = new Date(`${dateStr}T00:00:00Z`);
	d.setUTCDate(d.getUTCDate() + days);
	return d.toISOString().split("T")[0];
}

export class MembershipService {
	private repo: MembershipRepository;

	constructor(repo: MembershipRepository = new MembershipRepository()) {
		this.repo = repo;
	}

	async assign(memberId: string, planId: string, startDate: string) {
		try {
			const plan = await AppDataSource.getRepository(Plan).findOneBy({ id: planId });
			if (!plan) {
				return ServiceResponse.failure("Plan not found", null, StatusCodes.NOT_FOUND);
			}

			const endDate = addDays(startDate, plan.durationDays);

			const membership = await AppDataSource.transaction((manager) =>
				this.repo.assignWithLock(memberId, planId, startDate, endDate, manager),
			);

			return ServiceResponse.success("Membership assigned", membership, StatusCodes.CREATED);
		} catch (err: any) {
			if (err?.type === "not_found") {
				return ServiceResponse.failure("Member not found", null, StatusCodes.NOT_FOUND);
			}
			if (err?.type === "conflict") {
				return ServiceResponse.failure("Member already has an active membership", null, StatusCodes.CONFLICT);
			}
			logger.error(err);
			return ServiceResponse.failure("Failed to assign membership", null, StatusCodes.INTERNAL_SERVER_ERROR);
		}
	}

	async cancel(id: string) {
		try {
			const membership = await this.repo.findById(id);
			if (!membership) {
				return ServiceResponse.failure("Membership not found", null, StatusCodes.NOT_FOUND);
			}
			if (membership.status !== "active") {
				return ServiceResponse.failure("Membership is not active", null, StatusCodes.BAD_REQUEST);
			}
			await this.repo.cancel(id);
			return ServiceResponse.success("Membership cancelled", null);
		} catch (err) {
			logger.error(err);
			return ServiceResponse.failure("Failed to cancel membership", null, StatusCodes.INTERNAL_SERVER_ERROR);
		}
	}
}

export const membershipService = new MembershipService();
