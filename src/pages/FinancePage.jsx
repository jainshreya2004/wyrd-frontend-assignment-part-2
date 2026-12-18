import { useState } from "react";
import { INVOICES, formatMoney } from "../data/studioData.js";
import {
  Card,
  CardBody,
  StatusTag,
  Table,
  TableRow,
  Tabs,
  WaitingTag,
} from "../components/ui/index.js";

export default function FinancePage({ onOpenCall }) {
  const [tab, setTab] = useState("all");

  const overdueTotal = INVOICES.filter((i) => i.status === "Overdue").reduce((s, i) => s + i.amount, 0);
  const outstandingTotal = INVOICES.filter((i) => i.status !== "Paid").reduce((s, i) => s + i.amount, 0);
  const paidTotal = INVOICES.filter((i) => i.status === "Paid").reduce((s, i) => s + i.amount, 0);

  const filtered = INVOICES.filter((inv) => {
    if (tab === "overdue") return inv.status === "Overdue";
    if (tab === "client") return inv.waitingOn === "client";
    if (tab === "us") return inv.waitingOn === "us";
    if (tab === "paid") return inv.status === "Paid";
    return true;
  });

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>Finance</h1>
          <p className="page-sub">Invoices, drafts waiting on us, and overdue payments waiting on clients.</p>
        </div>
      </div>

      <div className="grid-3">
        <Card tone="danger">
          <CardBody tight>
            <p className="stat-label">Overdue</p>
            <p className="stat-value is-danger">{formatMoney(overdueTotal)}</p>
            <p className="stat-meta">{INVOICES.filter((i) => i.status === "Overdue").length} invoice late</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody tight>
            <p className="stat-label">Open / Draft</p>
            <p className="stat-value">{formatMoney(outstandingTotal)}</p>
            <p className="stat-meta">Includes overdue and unsent drafts</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody tight>
            <p className="stat-label">Paid this month</p>
            <p className="stat-value is-success">{formatMoney(paidTotal)}</p>
            <p className="stat-meta">{INVOICES.filter((i) => i.status === "Paid").length} settled invoices</p>
          </CardBody>
        </Card>
      </div>

      <Tabs
        value={tab}
        onChange={setTab}
        items={[
          { value: "all", label: "All", count: INVOICES.length },
          { value: "overdue", label: "Overdue", count: INVOICES.filter((i) => i.status === "Overdue").length },
          { value: "client", label: "Waiting on client", count: INVOICES.filter((i) => i.waitingOn === "client").length },
          { value: "us", label: "Waiting on us", count: INVOICES.filter((i) => i.waitingOn === "us").length },
          { value: "paid", label: "Paid", count: INVOICES.filter((i) => i.status === "Paid").length },
        ]}
      />

      <Card>
        <Table columns={[{ label: "Invoice" }, { label: "Status" }, { label: "Waiting on" }, { label: "Amount", align: "right" }]}>
          {filtered.map((inv) => (
            <TableRow key={inv.id} onClick={() => onOpenCall(inv.clientId)}>
              <td>
                <div className="row-title">{inv.title}</div>
                <div className="row-sub">
                  <span className="mono">{inv.id}</span> · {inv.due}
                </div>
              </td>
              <td>
                <StatusTag tone={inv.status === "Paid" ? "success" : inv.status === "Overdue" ? "danger" : "neutral"}>
                  {inv.status}
                </StatusTag>
              </td>
              <td>{inv.waitingOn === "none" ? <StatusTag tone="success">Settled</StatusTag> : <WaitingTag who={inv.waitingOn} />}</td>
              <td className="num" style={{ fontWeight: 700 }}>{formatMoney(inv.amount)}</td>
            </TableRow>
          ))}
        </Table>
      </Card>
    </div>
  );
}
