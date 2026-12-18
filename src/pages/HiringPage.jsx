import { useState } from "react";
import { HIRING } from "../data/studioData.js";
import {
  Card,
  CardBody,
  StatusTag,
  Table,
  TableRow,
  Tabs,
  WaitingTag,
} from "../components/ui/index.js";

export default function HiringPage({ onOpenCall }) {
  const [tab, setTab] = useState("all");

  const filtered = HIRING.filter((h) => {
    if (tab === "us") return h.waitingOn === "us";
    if (tab === "client") return h.waitingOn === "client";
    if (tab === "hired") return h.waitingOn === "none";
    return true;
  });

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>Hiring</h1>
          <p className="page-sub">Roles and freelancers linked to the client accounts they support.</p>
        </div>
      </div>

      <div className="grid-3">
        <Card tone="us">
          <CardBody tight>
            <p className="stat-label">Waiting on our feedback</p>
            <p className="stat-value is-us">{HIRING.filter((h) => h.waitingOn === "us").length}</p>
            <p className="stat-meta">Portfolio reviews & interview notes</p>
          </CardBody>
        </Card>
        <Card tone="client">
          <CardBody tight>
            <p className="stat-label">Waiting on candidate</p>
            <p className="stat-value is-client">{HIRING.filter((h) => h.waitingOn === "client").length}</p>
            <p className="stat-meta">Rate card or availability reply</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody tight>
            <p className="stat-label">Offers accepted</p>
            <p className="stat-value is-success">{HIRING.filter((h) => h.waitingOn === "none").length}</p>
            <p className="stat-meta">Starting soon</p>
          </CardBody>
        </Card>
      </div>

      <Tabs
        value={tab}
        onChange={setTab}
        items={[
          { value: "all", label: "All", count: HIRING.length },
          { value: "us", label: "Waiting on us", count: HIRING.filter((h) => h.waitingOn === "us").length },
          { value: "client", label: "Waiting on candidate", count: HIRING.filter((h) => h.waitingOn === "client").length },
          { value: "hired", label: "Hired", count: HIRING.filter((h) => h.waitingOn === "none").length },
        ]}
      />

      <Card>
        <Table columns={[{ label: "Role & candidate" }, { label: "Stage" }, { label: "Waiting on" }, { label: "Due", align: "right" }]}>
          {filtered.map((h) => (
            <TableRow key={h.id} onClick={() => onOpenCall(h.clientId)}>
              <td>
                <div className="row-title">{h.role} — {h.candidate}</div>
                <div className="row-sub">
                  <span className="mono">{h.id}</span> · Supports {h.clientName} · {h.note}
                </div>
              </td>
              <td><StatusTag tone={h.waitingOn === "none" ? "success" : "neutral"}>{h.stage}</StatusTag></td>
              <td>
                {h.waitingOn === "none" ? (
                  <StatusTag tone="success">Hired</StatusTag>
                ) : h.waitingOn === "client" ? (
                  <StatusTag tone="client">Waiting on candidate</StatusTag>
                ) : (
                  <WaitingTag who="us" />
                )}
              </td>
              <td className="num" style={{ fontWeight: 700, color: h.isLate ? "var(--danger)" : "var(--text)" }}>
                {h.due}
              </td>
            </TableRow>
          ))}
        </Table>
      </Card>
    </div>
  );
}
