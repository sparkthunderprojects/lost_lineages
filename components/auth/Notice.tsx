export function Notice({ kind = "info", children }: { kind?: "info" | "error" | "success"; children: React.ReactNode }) {
  const cls = { info: "border-sky-400/40 bg-sky-400/10 text-sky-100", error: "border-red-400/50 bg-red-500/10 text-red-100", success: "border-emerald-400/40 bg-emerald-400/10 text-emerald-100" }[kind];
  return <p role={kind === "error" ? "alert" : "status"} className={`border px-3 py-2 text-sm ${cls}`}>{children}</p>;
}
