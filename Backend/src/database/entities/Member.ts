import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { CheckIn } from "./CheckIn";
import { Membership } from "./Membership";

@Entity("members")
export class Member {
	@PrimaryGeneratedColumn("uuid")
	id: string;

	@Column({ name: "name", type: "varchar", length: 255 })
	name: string;

	@Column({ name: "email", type: "varchar", length: 255, unique: true })
	email: string;

	@Column({ name: "phone", type: "varchar", length: 50, nullable: true })
	phone: string | null;

	@CreateDateColumn({ name: "created_at" })
	createdAt: Date;

	@UpdateDateColumn({ name: "updated_at" })
	updatedAt: Date;

	@OneToMany(() => Membership, (m) => m.member)
	memberships: Membership[];

	@OneToMany(() => CheckIn, (c) => c.member)
	checkIns: CheckIn[];
}
