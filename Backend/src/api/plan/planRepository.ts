import { AppDataSource } from "@/database/dataSource";
import { Plan } from "@/database/entities/Plan";

export class PlanRepository {
	private repo = AppDataSource.getRepository(Plan);

	async findAll(): Promise<Plan[]> {
		return this.repo.find({ order: { name: "ASC" } });
	}

	async findById(id: string): Promise<Plan | null> {
		return this.repo.findOneBy({ id });
	}
}
