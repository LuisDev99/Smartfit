import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Member } from "./Member";
import { Membership } from "./Membership";

@Entity("check_ins")
export class CheckIn {
	@PrimaryGeneratedColumn("uuid")
	id: string;

	@ManyToOne(() => Member, (m) => m.checkIns)
	@JoinColumn({ name: "member_id" })
	member: Member;

	@Column({ name: "member_id", type: "uuid" })
	memberId: string;

	@ManyToOne(() => Membership)
	@JoinColumn({ name: "membership_id" })
	membership: Membership;

	@Column({ name: "membership_id", type: "uuid" })
	membershipId: string;

	@Column({ name: "checked_in_at", type: "timestamptz", default: () => "now()" })
	checkedInAt: Date;
}
