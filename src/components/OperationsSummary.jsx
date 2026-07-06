import './OperationsSummary.css';

const statCards = [
  { key: 'studentsOutside', label: 'Students Outside', icon: 'exit' },
  { key: 'studentsReturned', label: 'Students Returned', icon: 'enter' },
  { key: 'pendingReturn', label: 'Pending Return', icon: 'pending' },
  { key: 'expiredOutpasses', label: 'Expired Outpasses', icon: 'expired', warn: true },
  { key: 'overdueStudents', label: 'Overdue Students', icon: 'overdue', warn: true },
  { key: 'activeSOS', label: 'Active SOS', icon: 'sos', critical: true },
  { key: 'resolvedSOSToday', label: 'Resolved SOS Today', icon: 'resolved' },
  { key: 'emergencyCalls', label: 'Emergency Calls', icon: 'call' },
  { key: 'pendingApprovals', label: 'Pending Approvals', icon: 'approval' },
  { key: 'todaysVisitors', label: "Today's Visitors", icon: 'visitor' },
];

const icons = {
  exit: <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M12 4l5 5-5 5M17 9H7M4 4v12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  enter: <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M8 4l-5 5 5 5M3 9h10M16 4v12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  pending: <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.5"/><path d="M10 6v4l2.5 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>,
  expired: <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.5"/><path d="M7 7l6 6M13 7l-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>,
  overdue: <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 3l7 12H3L10 3z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/><path d="M10 8v3M10 13v.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>,
  sos: <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.5"/><path d="M10 6v4M10 12.5v.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>,
  resolved: <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.5"/><path d="M7 10l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  call: <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M4 4c0 8 4 12 12 12V13l-3-1-1.5 1.5c-2-1-3.5-2.5-4.5-4.5L8.5 7.5 7.5 4.5H4z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/></svg>,
  approval: <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><rect x="4" y="3" width="12" height="14" rx="2" stroke="currentColor" strokeWidth="1.5"/><path d="M7 7h6M7 10h6M7 13h3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>,
  visitor: <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="7" r="3.5" stroke="currentColor" strokeWidth="1.5"/><path d="M3.5 17c0-3.5 3-6.5 6.5-6.5s6.5 3 6.5 6.5" stroke="currentColor" strokeWidth="1.5"/></svg>,
};

export default function OperationsSummary({ opsSummary }) {
  return (
    <section className="ops-summary" id="operations">
      <div className="section-header">
        <h2 className="section-title">Operations Summary</h2>
      </div>
      <div className="ops-summary__grid">
        {statCards.map(card => {
          const value = opsSummary[card.key];
          const isCritical = card.critical && value > 0;
          const isWarn = card.warn && value > 0;
          return (
            <div
              key={card.key}
              className={`ops-summary__card ${isCritical ? 'ops-summary__card--critical' : ''} ${isWarn ? 'ops-summary__card--warn' : ''}`}
            >
              <div className="ops-summary__card-header">
                <span className={`ops-summary__icon ${isCritical ? 'ops-summary__icon--critical' : ''} ${isWarn ? 'ops-summary__icon--warn' : ''}`}>
                  {icons[card.icon]}
                </span>
              </div>
              <div className="ops-summary__card-value">{value}</div>
              <div className="ops-summary__card-label">{card.label}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
