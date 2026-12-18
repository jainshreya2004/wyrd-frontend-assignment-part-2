import { useState } from "react";
import { Search } from "lucide-react";
import { PROJECTS } from "../data/studioData.js";
import {
  Button,
  Card,
  EmptyState,
  Input,
  StatusTag,
  Table,
  TableRow,
  Tabs,
  WaitingTag,
} from "../components/ui/index.js";

export default function ProjectsPage({ onOpenCall }) {
  const [tab, setTab] = useState("all");
  const [query, setQuery] = useState("");

  const filtered = PROJECTS.filter((p) => {
    if (tab === "us" && p.waitingOn !== "us") return false;
    if (tab === "client" && p.waitingOn !== "client") return false;
    if (tab === "blocked" && p.status !== "Blocked") return false;
    if (tab === "done" && p.status !== "Done") return false;
    const q = query.trim().toLowerCase();
    if (q) {
      return `${p.id} ${p.title} ${p.clientName} ${p.owner}`.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>Projects</h1>
          <p className="page-sub">Active deliverables across all clients — clear on whose turn it is.</p>
        </div>
        <div style={{ width: 260, maxWidth: "100%" }}>
          <Input
            icon={Search}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects..."
            aria-label="Search projects"
          />
        </div>
      </div>

      <Tabs
        value={tab}
        onChange={setTab}
        items={[
          { value: "all", label: "All", count: PROJECTS.length },
          { value: "us", label: "Waiting on us", count: PROJECTS.filter((p) => p.waitingOn === "us").length },
          { value: "client", label: "Waiting on client", count: PROJECTS.filter((p) => p.waitingOn === "client").length },
          { value: "blocked", label: "Blocked", count: PROJECTS.filter((p) => p.status === "Blocked").length },
          { value: "done", label: "Done", count: PROJECTS.filter((p) => p.status === "Done").length },
        ]}
      />

      {filtered.length === 0 ? (
        <EmptyState
          title="No matching projects"
          description="Try another filter or clear your search box."
          action={<Button variant="secondary" onClick={() => { setTab("all"); setQuery(""); }}>Clear filters</Button>}
        />
      ) : (
        <Card>
          <Table columns={[{ label: "Project" }, { label: "Status" }, { label: "Waiting on" }, { label: "Due", align: "right" }]}>
            {filtered.map((p) => (
              <TableRow key={p.id} onClick={() => onOpenCall(p.clientId)}>
                <td>
                  <div className="row-title">{p.title}</div>
                  <div className="row-sub">
                    <span className="mono">{p.id}</span> · {p.clientName} · {p.owner}
                  </div>
                </td>
                <td>
                  <StatusTag tone={p.status === "Done" ? "success" : p.isLate || p.status === "Blocked" ? "danger" : "neutral"}>
                    {p.status}
                  </StatusTag>
                </td>
                <td>{p.waitingOn === "none" ? <StatusTag tone="success">Complete</StatusTag> : <WaitingTag who={p.waitingOn} />}</td>
                <td className="num" style={{ fontWeight: 700, color: p.isLate ? "var(--danger)" : "var(--text)" }}>
                  {p.due}
                </td>
              </TableRow>
            ))}
          </Table>
        </Card>
      )}
    </div>
  );
}
