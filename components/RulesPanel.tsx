"use client";
import { useMemo, useState } from "react";
import { RULES } from "@/lib/rules";

export function RulesPanel() {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const shown = useMemo(() => {
    const t = q.trim().toLowerCase();
    return t ? RULES.filter((r) => (r.title + " " + r.body.join(" ")).toLowerCase().includes(t)) : RULES;
  }, [q]);
  return (
    <div>
      <input className="tfield search" placeholder="Search rules" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search rules" />
      {shown.length === 0 && <p style={{ color: "var(--dim)" }}>No rules match.</p>}
      {shown.map((r) => {
        const isOpen = open === r.id || (q.trim() !== "" && shown.length <= 3);
        return (
          <div className="acc" key={r.id}>
            <button onClick={() => setOpen(open === r.id ? null : r.id)} aria-expanded={isOpen}>{r.title}<span>{isOpen ? "–" : "+"}</span></button>
            {isOpen && <div className="body">{r.body.map((p, i) => <p key={i}>{p}</p>)}</div>}
          </div>
        );
      })}
    </div>
  );
}
