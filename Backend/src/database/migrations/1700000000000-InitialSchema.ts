import type { MigrationInterface, QueryRunner } from "typeorm";

export class InitialSchema1700000000000 implements MigrationInterface {
	async up(queryRunner: QueryRunner): Promise<void> {
		await queryRunner.query(`
			CREATE TABLE members (
				id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
				name VARCHAR(255) NOT NULL,
				email VARCHAR(255) NOT NULL UNIQUE,
				phone VARCHAR(50),
				created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
				updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
			)
		`);

		await queryRunner.query(`
			CREATE TABLE plans (
				id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
				name VARCHAR(100) NOT NULL,
				description TEXT,
				price NUMERIC(10, 2) NOT NULL,
				duration_days INT NOT NULL,
				created_at TIMESTAMPTZ NOT NULL DEFAULT now()
			)
		`);

		await queryRunner.query(`
			CREATE TABLE memberships (
				id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
				member_id UUID NOT NULL REFERENCES members(id),
				plan_id UUID NOT NULL REFERENCES plans(id),
				start_date DATE NOT NULL,
				end_date DATE NOT NULL,
				status VARCHAR(20) NOT NULL DEFAULT 'active',
				cancelled_at TIMESTAMPTZ,
				created_at TIMESTAMPTZ NOT NULL DEFAULT now()
			)
		`);

		await queryRunner.query(`
			CREATE UNIQUE INDEX memberships_one_active_per_member
				ON memberships (member_id)
				WHERE status = 'active'
		`);

		await queryRunner.query(`
			CREATE TABLE check_ins (
				id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
				member_id UUID NOT NULL REFERENCES members(id),
				membership_id UUID NOT NULL REFERENCES memberships(id),
				checked_in_at TIMESTAMPTZ NOT NULL DEFAULT now()
			)
		`);

		await queryRunner.query(`
			CREATE INDEX check_ins_member_time_idx ON check_ins (member_id, checked_in_at)
		`);
	}

	async down(queryRunner: QueryRunner): Promise<void> {
		await queryRunner.query("DROP TABLE IF EXISTS check_ins");
		await queryRunner.query("DROP TABLE IF EXISTS memberships");
		await queryRunner.query("DROP TABLE IF EXISTS plans");
		await queryRunner.query("DROP TABLE IF EXISTS members");
	}
}
