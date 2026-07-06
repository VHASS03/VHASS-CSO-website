import './Header.css';

export default function Header({
  currentTime,
  currentShift,
  notifications,
  opsSummary,
  searchQuery,
  setSearchQuery,
  searchResults,
}) {
  const dateStr = currentTime.toLocaleDateString('en-IN', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
  const timeStr = currentTime.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });

  const activeAlerts = opsSummary.activeSOS + opsSummary.overdueStudents + opsSummary.expiredOutpasses;
  const unreadNotifications = notifications.filter(n => n.type === 'critical' || n.type === 'warning').length;

  return (
    <header className="header">
      <div className="header__left">
        <div className="header__brand">
          <div className="header__logo">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <rect width="28" height="28" rx="6" fill="#222222"/>
              <path d="M8 8h4v4H8zM16 8h4v4h-4zM8 16h4v4H8zM16 16h4v4h-4z" fill="#fff" opacity="0.9"/>
              <circle cx="14" cy="14" r="3" fill="#C62828"/>
            </svg>
          </div>
          <div>
            <h1 className="header__title">VHASS Security Operations Center</h1>
            <p className="header__subtitle">Chief Security Officer Dashboard</p>
          </div>
        </div>
      </div>

      <div className="header__center">
        <div className="header__search">
          <svg className="header__search-icon" width="16" height="16" viewBox="0 0 16 16" fill="none">
            <circle cx="7" cy="7" r="5.5" stroke="#999" strokeWidth="1.5"/>
            <path d="M11 11l3.5 3.5" stroke="#999" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <input
            type="text"
            className="header__search-input"
            placeholder="Search students, officers, incidents..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button className="header__search-clear" onClick={() => setSearchQuery('')}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M3 3l8 8M11 3l-8 8" stroke="#999" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </button>
          )}
          {searchResults.length > 0 && (
            <div className="header__search-results">
              {searchResults.slice(0, 5).map(s => (
                <div key={s.id} className="header__search-result">
                  <div className="avatar" style={{width:28, height:28, fontSize:'0.625rem'}}>{s.initials}</div>
                  <div>
                    <div className="header__search-result-name">{s.name}</div>
                    <div className="header__search-result-detail">{s.roll} -- {s.department}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="header__right">
        <div className="header__meta">
          <span className="header__shift">
            <span className={`header__shift-dot ${currentShift === 'Morning' ? 'header__shift-dot--morning' : 'header__shift-dot--night'}`}></span>
            {currentShift} Shift
          </span>
          <span className="header__date">{dateStr}</span>
          <span className="header__time">{timeStr}</span>
        </div>

        <div className="header__actions">
          <button className="header__notif-btn" title="Notifications">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M10 2a5 5 0 00-5 5v3l-1.5 2.5c-.3.5.1 1 .6 1h11.8c.5 0 .9-.5.6-1L15 10V7a5 5 0 00-5-5z" stroke="#444" strokeWidth="1.5"/>
              <path d="M8 15.5a2 2 0 004 0" stroke="#444" strokeWidth="1.5"/>
            </svg>
            {unreadNotifications > 0 && (
              <span className="header__notif-badge">{unreadNotifications}</span>
            )}
          </button>

          {activeAlerts > 0 && (
            <span className="header__alert-count">
              {activeAlerts} Active Alert{activeAlerts > 1 ? 's' : ''}
            </span>
          )}

          <div className="header__user">
            <div className="avatar" style={{width:32, height:32, background:'#333', color:'#fff', fontSize:'0.6875rem'}}>CSO</div>
          </div>
        </div>
      </div>
    </header>
  );
}
