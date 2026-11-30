export function StatusBar() {
  return (
    <footer className="status-bar">
      <p className="status-line">
        <svg className="signal" viewBox="0 0 20 12" width="20" height="12" aria-hidden="true">
          <rect x="0" y="8" width="3" height="4" fill="currentColor" />
          <rect x="5" y="5" width="3" height="7" fill="currentColor" />
          <rect x="10" y="2" width="3" height="10" fill="currentColor" />
          <rect x="15" y="0" width="3" height="12" fill="currentColor" />
        </svg>
        <span>Bangkok</span>
        <span>GMT+7</span>
        <span className="status-open">STATUS: OPEN TO ROLES</span>
      </p>
    </footer>
  );
}
