import {
  AlertCircle,
  Ban,
  CheckCircle2,
  Clock,
  Send,
  UserCheck,
  Users,
} from "lucide-react";

const TONE_ICONS = {
  us: Clock,
  client: Users,
  danger: AlertCircle,
  success: CheckCircle2,
  brand: Send,
  neutral: UserCheck,
  blocked: Ban,
};

export function StatusTag({ tone = "neutral", icon, children }) {
  const cssTone = tone === "blocked" ? "danger" : tone;
  const Icon = icon || TONE_ICONS[tone];
  return (
    <span className={`ui-tag ui-tag-${cssTone}`}>
      {Icon && <Icon size={12} strokeWidth={2.4} />}
      {children}
    </span>
  );
}

export function WaitingTag({ who }) {
  if (who === "client") {
    return <StatusTag tone="client">Waiting on client</StatusTag>;
  }
  return <StatusTag tone="us">Waiting on us</StatusTag>;
}
