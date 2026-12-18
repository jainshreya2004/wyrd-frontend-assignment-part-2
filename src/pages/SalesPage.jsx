import { useState } from "react";
import { DEALS, formatMoney } from "../data/studioData.js";
import {
  Card,
  CardBody,
  StatusTag,
  Table,
  TableRow,
  Tabs,
  WaitingTag,
} from "../components/ui/index.js";

export default function SalesPage({ onOpenCall }) {
  const [tab, setTab] = useState("all");

  const openPipeline = DEALS.filter((d) => d.waitingOn !== "none").reduce((s, d) => s + d.value, 0);
  const wonTotal = DEALS.filter((d) => d.waitingOn === "none").reduce((s, d) => s + d.value, 0);

  const filtered = DEALS.filter((d) => {
    if (tab === "us") return d.waitingOn === "us";
    if (tab === "client") return d.waitingOn === "client";
    if (tab === "won") return d.waitingOn === "none";
    return true;
  });

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>Sales</h1>
          <p className="page-sub">Renewals and new scope quotes tied directly to each client brief.</p>
        </div>
      </div>

      <div className="grid-3">
        <Card>
          <CardBody tight>
            <p className="stat-label">Open pipeline</p>
            <p className="stat-value">{formatMoney(openPipeline)}</p>
            <p className="stat-meta">{DEALS.filter((d) => d.waitingOn !== "none").length} active opportunities</p>
          </CardBody>
        </Card>
        <Card tone="us">
          <CardBody tight>
            <p className="stat-label">Waiting on our quote</p>
            <p className="stat-value is-us">{DEALS.filter((d) => d.waitingOn === "us").length}</p>
            <p className="stat-meta">Includes Sunrise quote before 10:10 am</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody tight>
            <p className="stat-label">Closed won</p>
            <p className="stat-value is-success">{formatMoney(wonTotal)}</p>
            <p className="stat-meta">Q4 signed scope</p>
          </CardBody>
        </Card>
      </div>

      <Tabs
        value={tab}
        onChange={setTab}
        items={[
          { value: "all", label: "All", count: DEALS.length },
          { value: "us", label: "Waiting on us", count: DEALS.filter((d) => d.waitingOn === "us").length },
          { value: "client", label: "Waiting on client", count: DEALS.filter((d) => d.waitingOn === "client").length },
          { value: "won", label: "Closed won", count: DEALS.filter((d) => d.waitingOn === "none").length },
        ]}
      />

      <Card>
        <Table columns={[{ label: "Deal" }, { label: "Stage" }, { label: "Waiting on" }, { label: "Value", align: "right" }]}>
          {filtered.map((d) => (
            <TableRow key={d.id} onClick={() => onOpenCall(d.clientId)}>
              <td>
                <div className="row-title">{d.title}</div>
                <div className="row-sub">
                  <span className="mono">{d.id}</span> · {d.due} · {d.note}
                </div>
              </td>
              <td><StatusTag tone={d.stage === "Closed won" ? "success" : "brand"}>{d.stage}</StatusTag></td>
              <td>{d.waitingOn === "none" ? <StatusTag tone="success">Won</StatusTag> : <WaitingTag who={d.waitingOn} />}</td>
              <td className="num" style={{ fontWeight: 700 }}>{formatMoney(d.value)}</td>
            </TableRow>
          ))}
        </Table>
      </Card>
    </div>
  );
}
