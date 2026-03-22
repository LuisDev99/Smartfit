import type { EntityManager } from "typeorm";

import { AppDataSource } from "@/database/dataSource";
import { Member } from "@/database/entities/Member";
import { Membership } from "@/database/entities/Membership";

export class MembershipRepository {
	private repo = AppDataSource.getRepository(Membership);

	async findById(id: string): Promise<Membership | null> {
		return this.repo.findOne({ where: { id }, relations: ["plan"] });
	}

	async cancel(id: string): Promise<void> {
		await this.repo.update(id, { status: "cancelled", cancelledAt: new Date() });
	}

	// Runs inside a caller-provided transaction. Locks the member row to serialize
	// concurrent assign attempts for the same member.
	async assignWithLock(memberId: string, planId: string, startDate: string, endDate: string, manager: EntityManager) {
		const member = await manager.findOne(Member, {
			where: { id: memberId },
			lock: { mode: "pessimistic_write" },
		});
		if (!member) throw { type: "not_found", entity: "member" };

		const existing = await manager.findOne(Membership, { where: { memberId, status: "active" } });
		if (existing) throw { type: "conflict" };

		const ms = manager.create(Membership, { memberId, planId, startDate, endDate, status: "active" });
		return manager.save(ms);
	}
}
