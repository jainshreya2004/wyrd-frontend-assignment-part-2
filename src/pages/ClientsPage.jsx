import { ArrowRight, PhoneCall } from "lucide-react";
import { CLIENTS, INVOICES, PROJECTS, formatMoney } from "../data/studioData.js";
import {
  Button,
  Card,
  CardBody,
  CardHeader,
  StatusTag,
} from "../components/ui/index.js";

export default function ClientsPage({ activeRole, onOpenCall }) {
  const canSeeFinance = activeRole.apps.includes("finance");

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>Clients</h1>
          <p className="page-sub">Open any client to see the last message, what's waiting, and call prep.</p>
        </div>
      </div>

      <div className="grid-2">
        {CLIENTS.map((client) => {
          const clientProjects = PROJECTS.filter((p) => p.clientId === client.id);
          const usCount = clientProjects.filter((p) => p.waitingOn === "us").length;
          const clientCount = clientProjects.filter((p) => p.waitingOn === "client").length;
          const overdueInv = INVOICES.find((i) => i.clientId === client.id && i.status === "Overdue");

          return (
            <Card key={client.id} tone={client.id === "sunrise" ? "brand" : "default"}>
              <CardHeader
                title={client.name}
                subtitle={`${client.contact} · ${client.brands}`}
                action={
                  <StatusTag tone={client.health === "On track" ? "success" : "danger"}>
                    {client.health}
                  </StatusTag>
                }
              />
              <CardBody className="stack-md">
                <div>
                  <p className="stat-label" style={{ marginBottom: 6 }}>Last message ({client.lastMessage.time})</p>
                  <p className="row-sub" style={{ fontSize: 14, color: "var(--text-soft)" }}>
                    "{client.lastMessage.text}"
                  </p>
                </div>

                <div className="row-inline">
                  <StatusTag tone="us">{usCount} waiting on us</StatusTag>
                  <StatusTag tone="client">{clientCount} waiting on client</StatusTag>
                  {canSeeFinance && overdueInv && (
                    <StatusTag tone="danger">{formatMoney(overdueInv.amount)} overdue</StatusTag>
                  )}
                </div>

                <div className="row-between" style={{ paddingTop: 12, borderTop: "1px solid var(--border)" }}>
                  <span className="row-inline row-sub">
                    <PhoneCall size={14} />
                    {client.nextCall} ({client.nextCallCountdown})
                  </span>
                  <Button variant="primary" size="sm" onClick={() => onOpenCall(client.id)}>
                    Call brief
                    <ArrowRight size={14} />
                  </Button>
                </div>
              </CardBody>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
