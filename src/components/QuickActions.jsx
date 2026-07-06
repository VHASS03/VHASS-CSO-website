import './QuickActions.css';

const actions = [
  { label: 'Assign Officer', icon: <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="5" r="3" stroke="#fff" strokeWidth="1.5"/><path d="M2.5 15c0-3 2.5-5.5 5.5-5.5s5.5 2.5 5.5 5.5" stroke="#fff" strokeWidth="1.5"/></svg>, variant: 'darker' },
  { label: 'Broadcast Alert', icon: <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 2v12M4 5l-2 3 2 3M12 5l2 3-2 3" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>, variant: 'warning' },
  { label: 'Call Student', icon: <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 2c0 7 4 11 11 11v-3l-3-1-1.5 1.5c-2-1-3-2-4-4L7 5 6 2H3z" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round"/></svg>, variant: 'dark' },
  { label: 'Call Parent', icon: <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 2c0 7 4 11 11 11v-3l-3-1-1.5 1.5c-2-1-3-2-4-4L7 5 6 2H3z" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round"/></svg>, variant: 'dark' },
  { label: 'Notify Police', icon: <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 1l7 13H1L8 1z" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round"/><path d="M8 6v3M8 11v.5" stroke="#fff" strokeWidth="1.5" strokeLinecap="round"/></svg>, variant: 'critical' },
  { label: 'Notify Ambulance', icon: <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="1" y="5" width="14" height="8" rx="2" stroke="#fff" strokeWidth="1.5"/><path d="M6 9h4M8 7v4" stroke="#fff" strokeWidth="1.5" strokeLinecap="round"/></svg>, variant: 'critical' },
  { label: 'Download Incident Report', icon: <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 2v8M5 7l3 3 3-3M3 12v2h10v-2" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>, variant: 'darker' },
  { label: 'Generate Safety Report', icon: <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="3" y="2" width="10" height="12" rx="1.5" stroke="#fff" strokeWidth="1.5"/><path d="M6 5h4M6 8h4M6 11h2" stroke="#fff" strokeWidth="1.2" strokeLinecap="round"/></svg>, variant: 'dark' },
  { label: 'Export Data', icon: <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M11 2h3v3M14 2L8.5 7.5M14 8v5a1 1 0 01-1 1H3a1 1 0 01-1-1V3a1 1 0 011-1h5" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>, variant: 'dark' },
  { label: 'Refresh Dashboard', icon: <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 8a6 6 0 0110.5-4M14 2v4h-4M14 8a6 6 0 01-10.5 4M2 14v-4h4" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>, variant: 'darker' },
];

export default function QuickActions() {
  return (
    <section className="quick-actions" id="quick-actions">
      <div className="section-header">
        <h2 className="section-title">Quick Response Actions</h2>
      </div>
      <div className="quick-actions__grid">
        {actions.map((a, i) => (
          <button key={i} className={`btn btn--${a.variant} quick-actions__btn`}>
            {a.icon}
            {a.label}
          </button>
        ))}
      </div>
    </section>
  );
}
