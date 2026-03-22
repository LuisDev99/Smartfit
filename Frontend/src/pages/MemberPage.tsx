import { type FormEvent, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { type MemberSummary, type Plan, api } from "../api";

export default function MemberPage() {
  const { id } = useParams<{ id: string }>();

  const [member, setMember] = useState<MemberSummary | null>(null);
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [planId, setPlanId] = useState("");
  const [startDate, setStartDate] = useState(new Date().toISOString().split("T")[0]);
  const [assigning, setAssigning] = useState(false);
  const [assignError, setAssignError] = useState("");

  const [checkingIn, setCheckingIn] = useState(false);
  const [checkInMsg, setCheckInMsg] = useState("");

  const loadMember = async () => {
    try {
      setMember(await api.members.get(id!));
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to load member");
    }
  };

  useEffect(() => {
    const init = async () => {
      setLoading(true);
      try {
        const [memberData, planData] = await Promise.all([api.members.get(id!), api.plans.list()]);
        setMember(memberData);
        setPlans(planData);
        if (planData.length > 0) setPlanId(planData[0].id);
      } catch (e: unknown) {
        setError(e instanceof Error ? e.message : "Failed to load data");
      } finally {
        setLoading(false);
      }
    };
    init();
  }, [id]);

  const handleAssign = async (e: FormEvent) => {
    e.preventDefault();
    if (!planId) return;
    setAssigning(true);
    setAssignError("");
    try {
      await api.memberships.assign({ memberId: id!, planId, startDate });
      await loadMember();
    } catch (e: unknown) {
      setAssignError(e instanceof Error ? e.message : "Failed to assign membership");
    } finally {
      setAssigning(false);
    }
  };

  const handleCancel = async () => {
    if (!member?.activeMembership) return;
    if (!confirm("Cancel this membership?")) return;
    try {
      await api.memberships.cancel(member.activeMembership.id);
      await loadMember();
    } catch (e: unknown) {
      alert(e instanceof Error ? e.message : "Failed to cancel membership");
    }
  };

  const handleCheckIn = async () => {
    setCheckingIn(true);
    setCheckInMsg("");
    try {
      await api.checkIns.create(id!);
      setCheckInMsg("Checked in successfully.");
      await loadMember();
    } catch (e: unknown) {
      setCheckInMsg(e instanceof Error ? e.message : "Check-in failed");
    } finally {
      setCheckingIn(false);
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="error">{error}</p>;
  if (!member) return null;

  return (
    <div>
      <p style={{ marginBottom: 16 }}>
        <Link to="/">← Members</Link>
      </p>

      <h1>{member.name}</h1>
      <p>
        {member.email}
        {member.phone ? ` · ${member.phone}` : ""}
      </p>
      <p className="muted" style={{ marginTop: 4 }}>
        Member since {new Date(member.createdAt).toLocaleDateString()}
      </p>

      <h2>Membership</h2>
      {member.activeMembership ? (
        <div className="card">
          <p>
            <strong>{member.activeMembership.planName}</strong>
          </p>
          <p className="muted">
            {member.activeMembership.startDate} → {member.activeMembership.endDate}
          </p>
          <button className="secondary" onClick={handleCancel} style={{ marginTop: 8 }}>
            Cancel Membership
          </button>
        </div>
      ) : (
        <div className="form-section">
          <p className="muted" style={{ marginBottom: 12 }}>
            No active membership.
          </p>
          <form onSubmit={handleAssign}>
            <div className="field">
              <label>Plan</label>
              <select value={planId} onChange={(e) => setPlanId(e.target.value)} required>
                {plans.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} · {p.durationDays} days · ${p.price}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label>Start Date</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                required
              />
            </div>
            {assignError && <p className="error">{assignError}</p>}
            <button type="submit" disabled={assigning || plans.length === 0}>
              {assigning ? "Assigning..." : "Assign Membership"}
            </button>
          </form>
        </div>
      )}

      <h2>Check-ins</h2>
      <p>Last: {member.lastCheckIn ? new Date(member.lastCheckIn).toLocaleString() : "Never"}</p>
      <p style={{ margin: "4px 0 12px" }}>
        Last 30 days: <strong>{member.checkInCount30Days}</strong>
      </p>
      <button onClick={handleCheckIn} disabled={checkingIn || !member.activeMembership}>
        {checkingIn ? "Recording..." : "Record Check-in"}
      </button>
      {checkInMsg && (
        <p className={checkInMsg.includes("successfully") ? "success" : "error"}>{checkInMsg}</p>
      )}
    </div>
  );
}
