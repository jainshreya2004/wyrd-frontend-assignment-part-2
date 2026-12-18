export function Input({
  label,
  hint,
  error,
  icon: Icon,
  id,
  className = "",
  ...props
}) {
  return (
    <div className={`ui-field ${className}`.trim()}>
      {label && (
        <label className="ui-label" htmlFor={id}>
          {label}
        </label>
      )}
      <div className="ui-input-wrap">
        {Icon && (
          <span className="ui-input-icon" aria-hidden="true">
            <Icon size={16} />
          </span>
        )}
        <input
          id={id}
          className={`ui-input ${Icon ? "has-icon" : ""} ${error ? "is-error" : ""}`.trim()}
          {...props}
        />
      </div>
      {(error || hint) && (
        <span className={`ui-hint ${error ? "is-error" : ""}`}>{error || hint}</span>
      )}
    </div>
  );
}
