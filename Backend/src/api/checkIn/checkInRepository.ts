import { AppDataSource } from "@/database/dataSource";
import { CheckIn } from "@/database/entities/CheckIn";
import { Membership } from "@/database/entities/Membership";

export class CheckInRepository {
	private repo = AppDataSource.getRepository(CheckIn);

	async create(memberId: string, membershipId: string): Promise<CheckIn> {
		const checkIn = this.repo.create({ memberId, membershipId });
		return this.repo.save(checkIn);
	}

	async findActiveMembership(memberId: string): Promise<Membership | null> {
		return AppDataSource.getRepository(Membership).findOne({
			where: { memberId, status: "active" },
			relations: ["plan"],
		});
	}
}
