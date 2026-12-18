export function Card({ tone = "default", className = "", children }) {
  const toneClass = tone !== "default" ? `ui-card-${tone}` : "";
  return <section className={`ui-card ${toneClass} ${className}`.trim()}>{children}</section>;
}

export function CardHeader({ title, subtitle, action }) {
  return (
    <div className="ui-card-head">
      <div>
        <h3>{title}</h3>
        {subtitle && <p className="row-sub">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function CardBody({ tight = false, className = "", children }) {
  return <div className={`ui-card-body ${tight ? "is-tight" : ""} ${className}`.trim()}>{children}</div>;
}
