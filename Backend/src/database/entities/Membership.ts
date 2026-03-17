import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Member } from "./Member";
import { Plan } from "./Plan";

@Entity("memberships")
export class Membership {
	@PrimaryGeneratedColumn("uuid")
	id: string;

	@ManyToOne(() => Member, (m) => m.memberships)
	@JoinColumn({ name: "member_id" })
	member: Member;

	@Column({ name: "member_id", type: "uuid" })
	memberId: string;

	@ManyToOne(() => Plan, (p) => p.memberships)
	@JoinColumn({ name: "plan_id" })
	plan: Plan;

	@Column({ name: "plan_id", type: "uuid" })
	planId: string;

	@Column({ name: "start_date", type: "date" })
	startDate: string;

	@Column({ name: "end_date", type: "date" })
	endDate: string;

	@Column({ name: "status", type: "varchar", length: 20, default: "active" })
	status: string;

	@Column({ name: "cancelled_at", type: "timestamptz", nullable: true })
	cancelledAt: Date | null;

	@CreateDateColumn({ name: "created_at" })
	createdAt: Date;
}
