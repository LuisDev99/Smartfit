import { type FormEvent, useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { type Member, api } from "../api";

export default function MembersPage() {
  const [members, setMembers] = useState<Member[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState("");

  const loadMembers = async (q?: string) => {
    setLoading(true);
    setError("");
    try {
      setMembers(await api.members.list(q));
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to load members");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMembers();
  }, []);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    loadMembers(search.trim() || undefined);
  };

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    setCreating(true);
    setCreateError("");
    try {
      await api.members.create({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim() || undefined,
      });
      setName("");
      setEmail("");
      setPhone("");
      loadMembers(search.trim() || undefined);
    } catch (e: unknown) {
      setCreateError(e instanceof Error ? e.message : "Failed to create member");
    } finally {
      setCreating(false);
    }
  };

  return (
    <div>
      <h1>Members</h1>

      <form className="search-row" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="submit">Search</button>
        {search && (
          <button
            type="button"
            onClick={() => {
              setSearch("");
              loadMembers();
            }}
          >
            Clear
          </button>
        )}
      </form>

      {error && <p className="error">{error}</p>}

      {loading ? (
        <p>Loading...</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Joined</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {members.length === 0 ? (
              <tr>
                <td colSpan={5} className="muted">
                  No members found.
                </td>
              </tr>
            ) : (
              members.map((m) => (
                <tr key={m.id}>
                  <td>{m.name}</td>
                  <td>{m.email}</td>
                  <td>{m.phone ?? "—"}</td>
                  <td>{new Date(m.createdAt).toLocaleDateString()}</td>
                  <td>
                    <Link to={`/members/${m.id}`}>View</Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}

      <hr />

      <h2>Add Member</h2>
      <div className="form-section">
        <form onSubmit={handleCreate}>
          <div className="field">
            <label>Name</label>
            <input required value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="field">
            <label>Email</label>
            <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="field">
            <label>Phone (optional)</label>
            <input value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>
          {createError && <p className="error">{createError}</p>}
          <button type="submit" disabled={creating}>
            {creating ? "Saving..." : "Create Member"}
          </button>
        </form>
      </div>
    </div>
  );
}
