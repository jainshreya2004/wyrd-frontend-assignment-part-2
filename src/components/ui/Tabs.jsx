export function Tabs({ items, value, onChange, label = "Tabs" }) {
  return (
    <div className="ui-tabs" role="tablist" aria-label={label}>
      {items.map((tab) => {
        const isActive = value === tab.value;
        return (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`ui-tab ${isActive ? "is-active" : ""}`}
            onClick={() => onChange(tab.value)}
          >
            <span>{tab.label}</span>
            {tab.count !== undefined && <span className="ui-tab-count">{tab.count}</span>}
          </button>
        );
      })}
    </div>
  );
}
