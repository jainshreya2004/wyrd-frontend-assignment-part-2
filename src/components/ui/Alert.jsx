import { AlertCircle, AlertTriangle, CheckCircle2, Info } from "lucide-react";

const ALERT_ICONS = {
  info: Info,
  warning: AlertTriangle,
  danger: AlertCircle,
  success: CheckCircle2,
};

export function Alert({ tone = "info", title, description, action }) {
  const Icon = ALERT_ICONS[tone] || Info;
  return (
    <div className={`ui-alert ui-alert-${tone}`} role="status">
      <div className="ui-alert-main">
        <Icon size={18} className="ui-alert-icon" />
        <div>
          {title && <strong>{title}</strong>}
          {description && <span>{description}</span>}
        </div>
      </div>
      {action}
    </div>
  );
}
