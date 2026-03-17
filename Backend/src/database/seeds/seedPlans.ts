import "reflect-metadata";
import { AppDataSource } from "../dataSource";
import { Plan } from "../entities/Plan";

async function seed() {
	await AppDataSource.initialize();

	const repo = AppDataSource.getRepository(Plan);
	const existing = await repo.count();

	if (existing > 0) {
		console.log("plans already seeded, skipping");
		await AppDataSource.destroy();
		return;
	}

	await repo.insert([
		{ name: "Basic", description: "Access to main gym floor", price: "29.99", durationDays: 30 },
		{ name: "Standard", description: "Gym floor + group classes", price: "49.99", durationDays: 30 },
		{ name: "Premium", description: "Full access including personal training sessions", price: "89.99", durationDays: 30 },
	]);

	console.log("seeded 3 plans");
	await AppDataSource.destroy();
}

seed().catch((err) => {
	console.error(err);
	process.exit(1);
});
