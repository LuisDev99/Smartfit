import "reflect-metadata";
import { DataSource } from "typeorm";
import { env } from "@/common/utils/envConfig";
import { CheckIn } from "./entities/CheckIn";
import { Member } from "./entities/Member";
import { Membership } from "./entities/Membership";
import { Plan } from "./entities/Plan";

export const AppDataSource = new DataSource({
	type: "postgres",
	host: env.DB_HOST,
	port: env.DB_PORT,
	username: env.DB_USER,
	password: env.DB_PASSWORD,
	database: env.DB_NAME,
	synchronize: false,
	migrationsRun: false,
	logging: env.isDevelopment,
	entities: [Member, Plan, Membership, CheckIn],
	migrations: ["src/database/migrations/*.ts"],
});
