import { useState } from "react";
import { Plus, Search } from "lucide-react";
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

const COLOR_TOKENS = [
  { name: "Background", token: "--bg", hex: "var(--bg)" },
  { name: "Surface", token: "--surface", hex: "var(--surface)" },
  { name: "Border", token: "--border", hex: "var(--border)" },
  { name: "Primary text", token: "--text", hex: "var(--text)" },
  { name: "Brand / Accent", token: "--brand", hex: "var(--brand)" },
  { name: "Waiting on us", token: "--us-dot", hex: "var(--us-dot)" },
  { name: "Waiting on client", token: "--client-dot", hex: "var(--client-dot)" },
  { name: "Danger / Overdue", token: "--danger-dot", hex: "var(--danger-dot)" },
];

const TYPE_SCALE = [
  { label: "H1 · 32px / 800", style: { fontSize: "32px", fontWeight: 800, letterSpacing: "-0.03em" }, sample: "Good morning, Arjun" },
  { label: "H2 · 22px / 700", style: { fontSize: "22px", fontWeight: 700, letterSpacing: "-0.02em" }, sample: "Before the client call" },
  { label: "H3 · 17px / 700", style: { fontSize: "17px", fontWeight: 700 }, sample: "Last thing the client said" },
  { label: "Body · 15px / 500", style: { fontSize: "15px", fontWeight: 500 }, sample: "Clear hierarchy keeps all five tools feeling like one calm product." },
  { label: "Small · 13.5px / 500", style: { fontSize: "13.5px", color: "var(--text-soft)" }, sample: "Used for secondary metadata, hints, table cells, and button labels." },
  { label: "Mono ID · 12px / 500", style: { fontSize: "12px", fontFamily: "var(--font-mono)", color: "var(--text-muted)" }, sample: "PRJ-101 · INV-2041 · HIR-301 · SLS-401" },
];

const SPACING_SCALE = [
  { token: "--space-1", value: "4px", px: 4 },
  { token: "--space-2", value: "8px", px: 8 },
  { token: "--space-3", value: "12px", px: 12 },
  { token: "--space-4", value: "16px", px: 16 },
  { token: "--space-5", value: "20px", px: 20 },
  { token: "--space-6", value: "24px", px: 24 },
  { token: "--space-8", value: "32px", px: 32 },
  { token: "--space-12", value: "48px", px: 48 },
];

export default function DesignSystemPage({ onToast }) {
  const [sampleTab, setSampleTab] = useState("all");
  const [searchValue, setSearchValue] = useState("");

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>Design System</h1>
          <p className="page-sub">
            Shared tokens and 8 core components used across Projects, Clients, Finance, Hiring, and Sales.
          </p>
        </div>
        <StatusTag tone="brand">Light & Dark ready</StatusTag>
      </div>

      {/* Colors */}
      <Card>
        <CardHeader
          title="1. Colors"
          subtitle="Toggle light / dark theme in the top bar to see every token adapt live."
        />
        <CardBody>
          <div className="swatch-grid">
            {COLOR_TOKENS.map((c) => (
              <div key={c.token} className="swatch">
                <div className="swatch-color" style={{ background: c.hex }} />
                <div className="swatch-info">
                  <strong>{c.name}</strong>
                  <span>{c.token}</span>
                </div>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>

      {/* Type scale & spacing */}
      <div className="grid-2">
        <Card>
          <CardHeader title="2. Type scale" subtitle="Plus Jakarta Sans + JetBrains Mono" />
          <CardBody>
            {TYPE_SCALE.map((row) => (
              <div key={row.label} className="type-row">
                <span className="mono" style={{ fontSize: 12, color: "var(--text-muted)" }}>
                  {row.label}
                </span>
                <span style={row.style}>{row.sample}</span>
              </div>
            ))}
          </CardBody>
        </Card>

        <Card>
          <CardHeader title="3. Spacing scale" subtitle="4px base unit used for padding, gaps, and layout" />
          <CardBody>
            {SPACING_SCALE.map((s) => (
              <div key={s.token} className="space-row">
                <span className="mono" style={{ fontSize: 12, color: "var(--text-soft)" }}>
                  {s.token}
                </span>
                <span className="tabular" style={{ fontSize: 12.5, color: "var(--text-muted)" }}>
                  {s.value}
                </span>
                <div>
                  <div className="space-bar" style={{ width: `${s.px * 4}px`, maxWidth: "100%" }} />
                </div>
              </div>
            ))}
            <div style={{ marginTop: 20, paddingTop: 16, borderTop: "1px solid var(--border)" }}>
              <p className="row-sub">
                <strong>Radii:</strong> <code>8px</code> controls · <code>12px</code> cards · <code>999px</code> tags & pills
              </p>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* 8 Core Components */}
      <Card>
        <CardHeader
          title="Core components (8)"
          subtitle="Every screen in this app is built using only these shared building blocks."
        />
        <CardBody className="stack-md">
          {/* 1. Button */}
          <div>
            <p className="stat-label" style={{ marginBottom: 10 }}>1. Button</p>
            <div className="row-inline">
              <Button variant="primary" onClick={() => onToast("Clicked primary button")}>
                <Plus size={16} />
                Primary
              </Button>
              <Button variant="secondary" onClick={() => onToast("Clicked secondary button")}>
                Secondary
              </Button>
              <Button variant="ghost" onClick={() => onToast("Clicked ghost button")}>
                Ghost
              </Button>
              <Button variant="danger" onClick={() => onToast("Clicked danger button")}>
                Danger
              </Button>
              <Button variant="primary" size="sm">Small</Button>
              <Button variant="secondary" disabled>Disabled</Button>
            </div>
          </div>

          {/* 2. Input */}
          <div style={{ paddingTop: 16, borderTop: "1px solid var(--border)" }}>
            <p className="stat-label" style={{ marginBottom: 10 }}>2. Input</p>
            <div className="grid-3">
              <Input
                id="ds-search"
                label="Search"
                icon={Search}
                placeholder="Search across all apps..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
              />
              <Input
                id="ds-email"
                label="Client email"
                placeholder="name@company.example"
                hint="Shown on call prep briefs."
              />
              <Input
                id="ds-error"
                label="Invoice amount"
                defaultValue="-500"
                error="Amount must be greater than $0."
              />
            </div>
          </div>

          {/* 3. StatusTag */}
          <div style={{ paddingTop: 16, borderTop: "1px solid var(--border)" }}>
            <p className="stat-label" style={{ marginBottom: 10 }}>3. Status tag</p>
            <div className="row-inline">
              <WaitingTag who="us" />
              <WaitingTag who="client" />
              <StatusTag tone="danger">Overdue</StatusTag>
              <StatusTag tone="blocked">Blocked</StatusTag>
              <StatusTag tone="success">Paid / Done</StatusTag>
              <StatusTag tone="brand">Proposal sent</StatusTag>
              <StatusTag tone="neutral">On track</StatusTag>
            </div>
          </div>

          {/* 4. Tabs */}
          <div style={{ paddingTop: 16, borderTop: "1px solid var(--border)" }}>
            <p className="stat-label" style={{ marginBottom: 10 }}>4. Tabs</p>
            <Tabs
              value={sampleTab}
              onChange={setSampleTab}
              items={[
                { value: "all", label: "All", count: 16 },
                { value: "us", label: "Waiting on us", count: 8 },
                { value: "client", label: "Waiting on client", count: 8 },
              ]}
            />
          </div>

          {/* 5. Card */}
          <div style={{ paddingTop: 16, borderTop: "1px solid var(--border)" }}>
            <p className="stat-label" style={{ marginBottom: 10 }}>5. Card</p>
            <div className="grid-3">
              <Card>
                <CardBody tight>
                  <h3>Default card</h3>
                  <p className="row-sub" style={{ marginTop: 4 }}>General container for lists and details.</p>
                </CardBody>
              </Card>
              <Card tone="us">
                <CardBody tight>
                  <h3>Waiting on us</h3>
                  <p className="row-sub" style={{ marginTop: 4 }}>Amber top rule highlights our tasks.</p>
                </CardBody>
              </Card>
              <Card tone="client">
                <CardBody tight>
                  <h3>Waiting on client</h3>
                  <p className="row-sub" style={{ marginTop: 4 }}>Blue top rule highlights client follow-ups.</p>
                </CardBody>
              </Card>
            </div>
          </div>

          {/* 6. TableRow */}
          <div style={{ paddingTop: 16, borderTop: "1px solid var(--border)" }}>
            <p className="stat-label" style={{ marginBottom: 10 }}>6. Table row</p>
            <Card>
              <Table
                columns={[
                  { label: "Item" },
                  { label: "App" },
                  { label: "Ball in court" },
                  { label: "Due", align: "right" },
                ]}
              >
                <TableRow onClick={() => onToast("Clicked sample table row")}>
                  <td>
                    <div className="row-title">Trim opening pour & export Sunrise Oats cut v3</div>
                    <div className="row-sub">PRJ-101 · Sunrise Foods</div>
                  </td>
                  <td><StatusTag tone="neutral">Projects</StatusTag></td>
                  <td><WaitingTag who="us" /></td>
                  <td className="num"><strong>Today</strong></td>
                </TableRow>
                <TableRow onClick={() => onToast("Clicked sample table row")}>
                  <td>
                    <div className="row-title">Sunrise Foods — Oct retainer balance</div>
                    <div className="row-sub">INV-2041 · $12,400</div>
                  </td>
                  <td><StatusTag tone="neutral">Finance</StatusTag></td>
                  <td><WaitingTag who="client" /></td>
                  <td className="num" style={{ color: "var(--danger)" }}><strong>6d late</strong></td>
                </TableRow>
              </Table>
            </Card>
          </div>

          {/* 7. Alert */}
          <div style={{ paddingTop: 16, borderTop: "1px solid var(--border)" }}>
            <p className="stat-label" style={{ marginBottom: 10 }}>7. Alert</p>
            <div className="stack-sm">
              <Alert
                tone="info"
                title="Role scope active"
                description="Editors only see Projects and Clients across navigation and Home."
              />
              <Alert
                tone="warning"
                title="Call in 10 minutes"
                description="Sunrise Foods check-in starts at 10:10 am — review the last client message first."
              />
              <Alert
                tone="danger"
                title="Overdue payment"
                description="Invoice INV-2041 ($12,400) is 6 days past due."
              />
              <Alert
                tone="success"
                title="Saved"
                description="Checklist and status updates are up to date."
              />
            </div>
          </div>

          {/* 8. EmptyState */}
          <div style={{ paddingTop: 16, borderTop: "1px solid var(--border)" }}>
            <p className="stat-label" style={{ marginBottom: 10 }}>8. Empty state</p>
            <EmptyState
              title="Nothing waiting here"
              description="When items need attention in this view, they will show up right here."
              action={<Button variant="secondary" onClick={() => onToast("Reset filter clicked")}>Reset filters</Button>}
            />
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
