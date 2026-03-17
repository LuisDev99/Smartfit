import { StatusCodes } from "http-status-codes";
import { MemberRepository } from "@/api/member/memberRepository";
import { ServiceResponse } from "@/common/models/serviceResponse";
import { logger } from "@/server";

export class MemberService {
	private repo: MemberRepository;

	constructor(repo: MemberRepository = new MemberRepository()) {
		this.repo = repo;
	}

	async create(data: { name: string; email: string; phone?: string }) {
		try {
			const member = await this.repo.create(data);
			return ServiceResponse.success("Member created", member, StatusCodes.CREATED);
		} catch (err: any) {
			if (err?.code === "23505") {
				return ServiceResponse.failure("Email already in use", null, StatusCodes.CONFLICT);
			}
			logger.error(err);
			return ServiceResponse.failure("Failed to create member", null, StatusCodes.INTERNAL_SERVER_ERROR);
		}
	}

	async findAll(q?: string) {
		try {
			const members = await this.repo.findAll(q);
			return ServiceResponse.success("Members retrieved", members);
		} catch (err) {
			logger.error(err);
			return ServiceResponse.failure("Failed to retrieve members", null, StatusCodes.INTERNAL_SERVER_ERROR);
		}
	}

	async findById(id: string) {
		try {
			const member = await this.repo.findByIdWithSummary(id);
			if (!member) {
				return ServiceResponse.failure("Member not found", null, StatusCodes.NOT_FOUND);
			}
			return ServiceResponse.success("Member found", member);
		} catch (err) {
			logger.error(err);
			return ServiceResponse.failure("Failed to retrieve member", null, StatusCodes.INTERNAL_SERVER_ERROR);
		}
	}
}

export const memberService = new MemberService();
