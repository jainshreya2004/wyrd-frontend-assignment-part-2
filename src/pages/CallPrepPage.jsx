import { useEffect, useState } from "react";
import { Copy, MessageSquareQuote, PhoneCall } from "lucide-react";
import {
  CLIENTS,
  DEALS,
  HIRING,
  INVOICES,
  PROJECTS,
  formatMoney,
} from "../data/studioData.js";
import {
  Alert,
  Button,
  Card,
  CardBody,
  CardHeader,
  EmptyState,
  StatusTag,
  Table,
  TableRow,
  Tabs,
  WaitingTag,
} from "../components/ui/index.js";

export default function CallPrepPage({
  clientId,
  activeRole,
  onSelectClient,
  onToast,
}) {
  const client = CLIENTS.find((c) => c.id === clientId) || CLIENTS[0];
  const [tab, setTab] = useState("overview");
  const [checked, setChecked] = useState({});

  const canSee = (app) => activeRole.apps.includes(app);

  // If Editor switches role while on a hidden tab, bring them back to Overview.
  useEffect(() => {
    if (tab !== "overview" && !canSee(tab)) {
      setTab("overview");
    }
  }, [activeRole, tab]);

  const clientProjects = PROJECTS.filter((p) => p.clientId === client.id);
  const clientInvoices = INVOICES.filter((i) => i.clientId === client.id);
  const clientDeals = DEALS.filter((d) => d.clientId === client.id);
  const clientHiring = HIRING.filter((h) => h.clientId === client.id);

  // Gather everything waiting on us vs waiting on client across visible apps.
  const waitingItems = [];
  clientProjects.filter((p) => p.waitingOn !== "none").forEach((p) => {
    waitingItems.push({
      id: p.id,
      app: "Projects",
      title: p.title,
      meta: `${p.status} · ${p.due}`,
      who: p.waitingOn,
      isLate: p.isLate,
    });
  });
  if (canSee("finance")) {
    clientInvoices.filter((i) => i.waitingOn !== "none").forEach((i) => {
      waitingItems.push({
        id: i.id,
        app: "Finance",
        title: `${i.id} · ${formatMoney(i.amount)}`,
        meta: `${i.status} · ${i.due}`,
        who: i.waitingOn,
        isLate: i.isLate,
      });
    });
  }
  if (canSee("sales")) {
    clientDeals.filter((d) => d.waitingOn !== "none").forEach((d) => {
      waitingItems.push({
        id: d.id,
        app: "Sales",
        title: d.title,
        meta: `${formatMoney(d.value)} · ${d.stage}`,
        who: d.waitingOn,
        isLate: d.isLate,
      });
    });
  }
  if (canSee("hiring")) {
    clientHiring.filter((h) => h.waitingOn !== "none").forEach((h) => {
      waitingItems.push({
        id: h.id,
        app: "Hiring",
        title: `${h.role} (${h.candidate})`,
        meta: `${h.stage} · ${h.due}`,
        who: h.waitingOn,
        isLate: h.isLate,
      });
    });
  }

  const waitingOnUs = waitingItems.filter((i) => i.who === "us");
  const waitingOnClient = waitingItems.filter((i) => i.who === "client");
  const overdueInvoice = clientInvoices.find((i) => i.status === "Overdue");
  const openBalance = clientInvoices
    .filter((i) => i.status !== "Paid")
    .reduce((sum, i) => sum + i.amount, 0);
  const activeDeal = clientDeals.find((d) => d.waitingOn !== "none") || clientDeals[0];

  const tabs = [
    { value: "overview", label: "Overview" },
    { value: "projects", label: "Projects", count: clientProjects.length },
    ...(canSee("finance") ? [{ value: "finance", label: "Finance", count: clientInvoices.length }] : []),
    ...(canSee("sales") ? [{ value: "sales", label: "Sales", count: clientDeals.length }] : []),
    ...(canSee("hiring") ? [{ value: "hiring", label: "Hiring", count: clientHiring.length }] : []),
  ];

  function copyAgenda() {
    const text = [
      `Call brief: ${client.name} — ${client.nextCallTitle} (${client.nextCall})`,
      `Last message (${client.lastMessage.sender}): "${client.lastMessage.text}"`,
      "",
      `Waiting on us (${waitingOnUs.length}):`,
      ...waitingOnUs.map((i) => `- [${i.app}] ${i.title} (${i.meta})`),
      "",
      `Waiting on client (${waitingOnClient.length}):`,
      ...waitingOnClient.map((i) => `- [${i.app}] ${i.title} (${i.meta})`),
    ].join("\n");
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    onToast(`Copied call agenda for ${client.name}`);
  }

  function togglePoint(idx) {
    const key = `${client.id}-${idx}`;
    setChecked((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  return (
    <div className="page">
      {/* Compact client switcher + header */}
      <div className="page-head">
        <div>
          <div className="row-inline" style={{ marginBottom: 6 }}>
            <StatusTag tone="us" icon={PhoneCall}>
              {client.nextCall} ({client.nextCallCountdown})
            </StatusTag>
            <StatusTag tone={client.health === "On track" ? "success" : "danger"}>
              {client.health}
            </StatusTag>
          </div>
          <h1>{client.name}</h1>
          <p className="page-sub">
            {client.contact} ({client.contactRole}) · {client.brands} · Account: {client.accountOwner}
          </p>
        </div>
        <Button variant="secondary" onClick={copyAgenda}>
          <Copy size={15} />
          Copy call agenda
        </Button>
      </div>

      <div className="client-switcher" role="group" aria-label="Choose client">
        {CLIENTS.map((c) => (
          <button
            key={c.id}
            type="button"
            className={`client-pill ${c.id === client.id ? "is-active" : ""}`}
            onClick={() => onSelectClient(c.id)}
          >
            <span>{c.name}</span>
          </button>
        ))}
      </div>

      {/* ABOVE THE FOLD: Last thing the client said (NO scrolling needed) */}
      <Card tone="client">
        <CardBody>
          <div className="row-between" style={{ marginBottom: 10 }}>
            <div className="row-inline">
              <MessageSquareQuote size={18} style={{ color: "var(--client-dot)" }} />
              <h2 style={{ fontSize: "var(--text-h3)" }}>Last thing the client said</h2>
            </div>
            <StatusTag tone="client">{client.lastMessage.channel}</StatusTag>
          </div>
          <p className="quote-block">"{client.lastMessage.text}"</p>
          <div className="quote-meta">
            <span>
              <strong>{client.lastMessage.sender}</strong> · {client.lastMessage.role}
            </span>
            <span>{client.lastMessage.time}</span>
          </div>
        </CardBody>
      </Card>

      {/* ABOVE THE FOLD: Side-by-side Waiting on us vs Waiting on client */}
      <div className="grid-2">
        <Card tone="us">
          <CardHeader
            title={`Waiting on us (${waitingOnUs.length})`}
            subtitle="What we should bring or answer on the call"
          />
          <CardBody tight>
            {waitingOnUs.length === 0 ? (
              <p className="row-sub">Nothing blocked on our team.</p>
            ) : (
              waitingOnUs.map((item) => (
                <div key={item.id} className="wait-item">
                  <div>
                    <strong>{item.title}</strong>
                    <span>
                      {item.app} · {item.meta}
                    </span>
                  </div>
                  <StatusTag tone={item.isLate ? "danger" : "us"}>
                    {item.isLate ? "Late" : "Action"}
                  </StatusTag>
                </div>
              ))
            )}
          </CardBody>
        </Card>

        <Card tone="client">
          <CardHeader
            title={`Waiting on ${client.name.split(" ")[0]} (${waitingOnClient.length})`}
            subtitle="What we should confirm or nudge during the call"
          />
          <CardBody tight>
            {waitingOnClient.length === 0 ? (
              <p className="row-sub">Nothing pending from the client.</p>
            ) : (
              waitingOnClient.map((item) => (
                <div key={item.id} className="wait-item">
                  <div>
                    <strong>{item.title}</strong>
                    <span>
                      {item.app} · {item.meta}
                    </span>
                  </div>
                  <StatusTag tone={item.isLate ? "danger" : "client"}>
                    {item.isLate ? "Late" : "Follow up"}
                  </StatusTag>
                </div>
              ))
            )}
          </CardBody>
        </Card>
      </div>

      {canSee("finance") && overdueInvoice && (
        <Alert
          tone="danger"
          title={`Overdue invoice: ${overdueInvoice.id} (${formatMoney(overdueInvoice.amount)})`}
          description={`This invoice is ${overdueInvoice.due}. Mention it on the call before committing extra Q1 shoot dates.`}
        />
      )}

      {/* Detailed cross-app pull */}
      <Tabs value={tab} onChange={setTab} items={tabs} label="Client call sections" />

      {tab === "overview" && (
        <div className="stack-md">
          <div className={activeRole.id === "editor" ? "grid-2" : "grid-4"}>
            <Card>
              <CardBody tight>
                <p className="stat-label">Projects</p>
                <p className="stat-value">{clientProjects.filter((p) => p.status !== "Done").length}</p>
                <p className="stat-meta">
                  {clientProjects.filter((p) => p.isLate).length} overdue deliverables
                </p>
              </CardBody>
            </Card>
            {canSee("finance") && (
              <Card>
                <CardBody tight>
                  <p className="stat-label">Finance</p>
                  <p className={`stat-value ${overdueInvoice ? "is-danger" : ""}`}>
                    {formatMoney(openBalance)}
                  </p>
                  <p className="stat-meta">
                    {overdueInvoice ? `${overdueInvoice.id} overdue` : "No overdue invoices"}
                  </p>
                </CardBody>
              </Card>
            )}
            {canSee("sales") && (
              <Card>
                <CardBody tight>
                  <p className="stat-label">Sales</p>
                  <p className="stat-value">{activeDeal ? formatMoney(activeDeal.value) : "$0"}</p>
                  <p className="stat-meta">{activeDeal ? activeDeal.stage : "No open deals"}</p>
                </CardBody>
              </Card>
            )}
            {canSee("hiring") && (
              <Card>
                <CardBody tight>
                  <p className="stat-label">Hiring</p>
                  <p className="stat-value">{clientHiring.filter((h) => h.waitingOn !== "none").length}</p>
                  <p className="stat-meta">Open crew/roles for this account</p>
                </CardBody>
              </Card>
            )}
          </div>

          <Card>
            <CardHeader title="Quick talking points" subtitle="Check items off during the call" />
            <CardBody tight className="stack-sm">
              {client.talkingPoints.map((point, idx) => {
                const isDone = !!checked[`${client.id}-${idx}`];
                return (
                  <label key={point} className={`check-item ${isDone ? "is-done" : ""}`}>
                    <input
                      type="checkbox"
                      checked={isDone}
                      onChange={() => togglePoint(idx)}
                    />
                    <span>{point}</span>
                  </label>
                );
              })}
            </CardBody>
          </Card>
        </div>
      )}

      {tab === "projects" && (
        <Card>
          <CardHeader title="Projects" subtitle={`Deliverables for ${client.name}`} />
          <Table columns={[{ label: "Deliverable" }, { label: "Status" }, { label: "Waiting on" }, { label: "Due", align: "right" }]}>
            {clientProjects.map((p) => (
              <TableRow key={p.id}>
                <td>
                  <div className="row-title">{p.title}</div>
                  <div className="row-sub">{p.id} · Owner: {p.owner} · {p.note}</div>
                </td>
                <td><StatusTag tone={p.status === "Done" ? "success" : p.isLate ? "danger" : "neutral"}>{p.status}</StatusTag></td>
                <td>{p.waitingOn === "none" ? <StatusTag tone="success">Complete</StatusTag> : <WaitingTag who={p.waitingOn} />}</td>
                <td className="num" style={{ fontWeight: 700, color: p.isLate ? "var(--danger)" : "var(--text)" }}>{p.due}</td>
              </TableRow>
            ))}
          </Table>
        </Card>
      )}

      {tab === "finance" && (
        <Card>
          <CardHeader title="Finance" subtitle={`Invoices for ${client.name} · Retainer: ${formatMoney(client.retainerMonthly)}/mo`} />
          {clientInvoices.length === 0 ? (
            <CardBody><EmptyState title="No invoices yet" description="Invoices for this client will appear here." /></CardBody>
          ) : (
            <Table columns={[{ label: "Invoice" }, { label: "Status" }, { label: "Waiting on" }, { label: "Amount", align: "right" }]}>
              {clientInvoices.map((inv) => (
                <TableRow key={inv.id}>
                  <td>
                    <div className="row-title">{inv.title}</div>
                    <div className="row-sub">{inv.id} · {inv.due}</div>
                  </td>
                  <td><StatusTag tone={inv.status === "Paid" ? "success" : inv.status === "Overdue" ? "danger" : "neutral"}>{inv.status}</StatusTag></td>
                  <td>{inv.waitingOn === "none" ? <StatusTag tone="success">Settled</StatusTag> : <WaitingTag who={inv.waitingOn} />}</td>
                  <td className="num" style={{ fontWeight: 700 }}>{formatMoney(inv.amount)}</td>
                </TableRow>
              ))}
            </Table>
          )}
        </Card>
      )}

      {tab === "sales" && (
        <Card>
          <CardHeader title="Sales" subtitle={`Active pipeline & renewals for ${client.name}`} />
          <Table columns={[{ label: "Opportunity" }, { label: "Stage" }, { label: "Waiting on" }, { label: "Value", align: "right" }]}>
            {clientDeals.map((d) => (
              <TableRow key={d.id}>
                <td>
                  <div className="row-title">{d.title}</div>
                  <div className="row-sub">{d.id} · {d.note}</div>
                </td>
                <td><StatusTag tone={d.stage === "Closed won" ? "success" : "brand"}>{d.stage}</StatusTag></td>
                <td>{d.waitingOn === "none" ? <StatusTag tone="success">Won</StatusTag> : <WaitingTag who={d.waitingOn} />}</td>
                <td className="num" style={{ fontWeight: 700 }}>{formatMoney(d.value)}</td>
              </TableRow>
            ))}
          </Table>
        </Card>
      )}

      {tab === "hiring" && (
        <Card>
          <CardHeader title="Hiring" subtitle={`Crew & open roles supporting ${client.name}`} />
          <Table columns={[{ label: "Role & candidate" }, { label: "Stage" }, { label: "Waiting on" }, { label: "Due", align: "right" }]}>
            {clientHiring.map((h) => (
              <TableRow key={h.id}>
                <td>
                  <div className="row-title">{h.role} — {h.candidate}</div>
                  <div className="row-sub">{h.id} · {h.note}</div>
                </td>
                <td><StatusTag tone={h.waitingOn === "none" ? "success" : "neutral"}>{h.stage}</StatusTag></td>
                <td>{h.waitingOn === "none" ? <StatusTag tone="success">Hired</StatusTag> : <WaitingTag who={h.waitingOn} />}</td>
                <td className="num" style={{ fontWeight: 700, color: h.isLate ? "var(--danger)" : "var(--text)" }}>{h.due}</td>
              </TableRow>
            ))}
          </Table>
        </Card>
      )}
    </div>
  );
}
