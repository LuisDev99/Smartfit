import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Membership } from "./Membership";

@Entity("plans")
export class Plan {
	@PrimaryGeneratedColumn("uuid")
	id: string;

	@Column({ name: "name", type: "varchar", length: 100 })
	name: string;

	@Column({ name: "description", type: "text", nullable: true })
	description: string | null;

	@Column({ name: "price", type: "numeric", precision: 10, scale: 2 })
	price: string;

	@Column({ name: "duration_days", type: "int" })
	durationDays: number;

	@CreateDateColumn({ name: "created_at" })
	createdAt: Date;

	@OneToMany(() => Membership, (m) => m.plan)
	memberships: Membership[];
}
