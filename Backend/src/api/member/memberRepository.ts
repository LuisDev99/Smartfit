import { AppDataSource } from "@/database/dataSource";
import { Member } from "@/database/entities/Member";

type CreateMemberData = {
	name: string;
	email: string;
	phone?: string;
};

export class MemberRepository {
	private repo = AppDataSource.getRepository(Member);

	async create(data: CreateMemberData): Promise<Member> {
		const member = this.repo.create({
			name: data.name,
			email: data.email,
			phone: data.phone ?? null,
		});
		return this.repo.save(member);
	}

	async findAll(q?: string): Promise<Member[]> {
		const qb = this.repo.createQueryBuilder("member").orderBy("member.createdAt", "DESC");
		if (q) {
			qb.where("member.name ILIKE :q OR member.email ILIKE :q", { q: `%${q}%` });
		}
		return qb.getMany();
	}

	async findById(id: string): Promise<Member | null> {
		return this.repo.findOne({ where: { id } });
	}

	async findByIdWithSummary(id: string) {
		const rows = await AppDataSource.query(
			`SELECT m.id, m.name, m.email, m.phone, m.created_at, m.updated_at,
			        ms.id AS membership_id, ms.start_date, ms.end_date,
			        p.name AS plan_name,
			        (SELECT MAX(ci.checked_in_at) FROM check_ins ci WHERE ci.member_id = m.id) AS last_check_in,
			        (SELECT COUNT(*)::int FROM check_ins ci
			         WHERE ci.member_id = m.id AND ci.checked_in_at >= NOW() - INTERVAL '30 days') AS check_in_count
			 FROM members m
			 LEFT JOIN memberships ms ON ms.member_id = m.id AND ms.status = 'active'
			 LEFT JOIN plans p ON p.id = ms.plan_id
			 WHERE m.id = $1`,
			[id],
		);

		if (!rows.length) return null;

		const row = rows[0];
		return {
			id: row.id,
			name: row.name,
			email: row.email,
			phone: row.phone ?? null,
			createdAt: row.created_at,
			activeMembership: row.membership_id
				? {
						id: row.membership_id,
						planName: row.plan_name,
						startDate: row.start_date,
						endDate: row.end_date,
					}
				: null,
			lastCheckIn: row.last_check_in ?? null,
			checkInCount30Days: row.check_in_count ?? 0,
		};
	}
}
