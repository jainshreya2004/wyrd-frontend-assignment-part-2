import { useState } from "react";
import {
  ArrowRight,
  FolderKanban,
  PhoneCall,
  Receipt,
  Search,
  TrendingUp,
  UserPlus,
  Users,
} from "lucide-react";
import {
  APP_INFO,
  ATTENTION_QUEUE,
  CLIENTS,
  TODAY_LABEL,
} from "../data/studioData.js";
import {
  Alert,
  Button,
  Card,
  CardBody,
  CardHeader,
  EmptyState,
  Input,
  StatusTag,
  Table,
  TableRow,
  Tabs,
  WaitingTag,
} from "../components/ui/index.js";

const APP_ICONS = {
  projects: FolderKanban,
  clients: Users,
  finance: Receipt,
  hiring: UserPlus,
  sales: TrendingUp,
};

export default function HomePage({ activeRole, onNavigate, onOpenCall }) {
  const [ownerFilter, setOwnerFilter] = useState("all");
  const [query, setQuery] = useState("");

  const allQueue = ATTENTION_QUEUE;
  const visibleQueue = allQueue.filter((item) => activeRole.apps.includes(item.app));
  const waitingOnUs = visibleQueue.filter((i) => i.waitingOn === "us");
  const waitingOnClient = visibleQueue.filter((i) => i.waitingOn === "client");
  const overdueCount = visibleQueue.filter((i) => i.isLate).length;

  const filtered = visibleQueue.filter((item) => {
    if (ownerFilter !== "all" && item.waitingOn !== ownerFilter) return false;
    const q = query.trim().toLowerCase();
    if (q) {
      const hay = `${item.id} ${item.title} ${item.clientName} ${item.app} ${item.subtitle}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const nextCallClient = CLIENTS[0];
  const isEditor = activeRole.id === "editor";

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>Good morning, {activeRole.name.split(" ")[0]}</h1>
          <p className="page-sub">
            {TODAY_LABEL} · {visibleQueue.length} items need attention across {activeRole.apps.length} apps
            {overdueCount > 0 ? ` (${overdueCount} overdue)` : ""}
          </p>
        </div>
        <Button variant="primary" onClick={() => onOpenCall(nextCallClient.id)}>
          <PhoneCall size={16} />
          Prep next call (10m)
        </Button>
      </div>

      {isEditor && (
        <Alert
          tone="info"
          title="Editor view active — showing 2 of 5 apps"
          description="You only need Projects and Clients. Finance, Hiring, and Sales items are hidden from your navigation and Home queue."
        />
      )}

      {/* Next call spotlight */}
      <Card tone="brand">
        <CardBody>
          <div className="row-between" style={{ gap: 20 }}>
            <div style={{ minWidth: 0, flex: 1 }}>
              <div className="row-inline" style={{ marginBottom: 10 }}>
                <StatusTag tone="us">Call in {nextCallClient.nextCallCountdown}</StatusTag>
                <span className="row-sub" style={{ marginTop: 0 }}>
                  {nextCallClient.name} · {nextCallClient.nextCall}
                </span>
              </div>
              <h2 style={{ fontSize: "var(--text-h3)" }}>{nextCallClient.nextCallTitle}</h2>
              <p className="row-sub" style={{ marginTop: 8, fontSize: 14.5, color: "var(--text-soft)" }}>
                Last from {nextCallClient.lastMessage.sender}: "{nextCallClient.lastMessage.text}"
              </p>
            </div>
            <Button variant="primary" onClick={() => onOpenCall(nextCallClient.id)}>
              Open call brief
              <ArrowRight size={16} />
            </Button>
          </div>
        </CardBody>
      </Card>

      {/* Clear split: Waiting on us vs Waiting on client */}
      <div className="grid-2">
        <Card tone="us">
          <CardBody>
            <div className="row-between">
              <div>
                <p className="stat-label">Waiting on us</p>
                <p className="stat-value is-us">{waitingOnUs.length}</p>
                <p className="stat-meta">Our team owes the next move</p>
              </div>
              <Button
                variant={ownerFilter === "us" ? "primary" : "secondary"}
                size="sm"
                onClick={() => setOwnerFilter((prev) => (prev === "us" ? "all" : "us"))}
              >
                {ownerFilter === "us" ? "Showing" : "Filter"}
              </Button>
            </div>
          </CardBody>
        </Card>

        <Card tone="client">
          <CardBody>
            <div className="row-between">
              <div>
                <p className="stat-label">Waiting on client</p>
                <p className="stat-value is-client">{waitingOnClient.length}</p>
                <p className="stat-meta">Follow up to keep work moving</p>
              </div>
              <Button
                variant={ownerFilter === "client" ? "primary" : "secondary"}
                size="sm"
                onClick={() => setOwnerFilter((prev) => (prev === "client" ? "all" : "client"))}
              >
                {ownerFilter === "client" ? "Showing" : "Filter"}
              </Button>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* App summary strip (5 for Producer, 2 for Editor) */}
      <div className={isEditor ? "app-strip-2" : "grid-5"}>
        {activeRole.apps.map((appKey) => {
          const Icon = APP_ICONS[appKey];
          const count =
            appKey === "clients"
              ? CLIENTS.length
              : visibleQueue.filter((i) => i.app === appKey).length;
          const late =
            appKey === "clients"
              ? CLIENTS.filter((c) => c.health !== "On track").length
              : visibleQueue.filter((i) => i.app === appKey && i.isLate).length;
          return (
            <button
              key={appKey}
              type="button"
              className="app-tile"
              onClick={() => onNavigate(appKey)}
            >
              <span className="app-tile-head">
                <span className="app-tile-title">{APP_INFO[appKey].label}</span>
                <span className="app-tile-icon">
                  <Icon size={16} />
                </span>
              </span>
              <span className="app-tile-count">{count}</span>
              <span className="app-tile-sub">
                {appKey === "clients"
                  ? `${late} need check-in`
                  : late > 0
                    ? `${late} overdue`
                    : "All on schedule"}
              </span>
            </button>
          );
        })}
      </div>

      {/* Unified attention queue */}
      <Card>
        <CardHeader
          title="Attention queue today"
          subtitle="Click any row to open the client brief or jump straight to that app."
          action={
            <div style={{ width: 250, maxWidth: "100%" }}>
              <Input
                icon={Search}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search queue..."
                aria-label="Search attention queue"
              />
            </div>
          }
        />
        <CardBody tight>
          <div style={{ marginBottom: 18 }}>
            <Tabs
              value={ownerFilter}
              onChange={setOwnerFilter}
              items={[
                { value: "all", label: "All", count: visibleQueue.length },
                { value: "us", label: "Waiting on us", count: waitingOnUs.length },
                { value: "client", label: "Waiting on client", count: waitingOnClient.length },
              ]}
            />
          </div>

          {filtered.length === 0 ? (
            <EmptyState
              title="No matching items"
              description="Try clearing the search or switching the tab back to All."
              action={
                <Button
                  variant="secondary"
                  onClick={() => {
                    setOwnerFilter("all");
                    setQuery("");
                  }}
                >
                  Clear filters
                </Button>
              }
            />
          ) : (
            <Table
              columns={[
                { label: "Item" },
                { label: "App" },
                { label: "Waiting on" },
                { label: "Due", align: "right" },
              ]}
            >
              {filtered.map((item) => (
                <TableRow key={item.id} onClick={() => onOpenCall(item.clientId)}>
                  <td>
                    <div className="row-title">{item.title}</div>
                    <div className="row-sub">
                      <span className="mono">{item.id}</span> · {item.clientName} · {item.subtitle}
                    </div>
                  </td>
                  <td>
                    <span className="app-label-text">{APP_INFO[item.app].label}</span>
                  </td>
                  <td>
                    <WaitingTag who={item.waitingOn} />
                  </td>
                  <td
                    className="num"
                    style={{ color: item.isLate ? "var(--danger)" : "var(--text)", fontWeight: 700 }}
                  >
                    {item.due}
                  </td>
                </TableRow>
              ))}
            </Table>
          )}
        </CardBody>
      </Card>
    </div>
  );
}
