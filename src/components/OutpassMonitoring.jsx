import './OutpassMonitoring.css';

const statItems = [
  { key: 'studentsOutside', label: 'Currently Outside' },
  { key: 'studentsReturned', label: 'Returned' },
  { key: 'pendingReturn', label: 'Pending Return' },
  { key: 'expiredOutpasses', label: 'Expired' },
  { key: 'overdueStudents', label: 'Overdue' },
  { key: 'avgOutsideDuration', label: 'Avg Duration' },
  { key: 'currentOutpasses', label: 'Current Outpasses' },
  { key: 'rejectedRequests', label: 'Rejected' },
  { key: 'pendingApprovals', label: 'Pending Approvals' },
];

export default function OutpassMonitoring({ outpassStats, hourlyMovement }) {
  const maxVal = Math.max(...hourlyMovement.map(h => Math.max(h.leaving, h.returning)));

  return (
    <section className="outpass" id="outpass">
      <div className="section-header">
        <h2 className="section-title">Outpass Monitoring</h2>
      </div>

      <div className="outpass__stats">
        {statItems.map(item => (
          <div key={item.key} className="outpass__stat-card">
            <div className="outpass__stat-value">{outpassStats[item.key]}</div>
            <div className="outpass__stat-label">{item.label}</div>
          </div>
        ))}
      </div>

      <div className="outpass__chart-card card">
        <h3 className="outpass__chart-title">Hourly Student Movement</h3>
        <div className="outpass__chart-legend">
          <span className="outpass__legend-item">
            <span className="outpass__legend-dot outpass__legend-dot--leaving"></span>
            Leaving
          </span>
          <span className="outpass__legend-item">
            <span className="outpass__legend-dot outpass__legend-dot--returning"></span>
            Returning
          </span>
        </div>
        <div className="outpass__chart">
          {hourlyMovement.map((h, i) => (
            <div key={i} className="outpass__chart-col">
              <div className="outpass__chart-bars">
                <div
                  className="outpass__chart-bar outpass__chart-bar--leaving"
                  style={{ height: `${(h.leaving / maxVal) * 100}%` }}
                  title={`Leaving: ${h.leaving}`}
                >
                  <span className="outpass__chart-bar-val">{h.leaving}</span>
                </div>
                <div
                  className="outpass__chart-bar outpass__chart-bar--returning"
                  style={{ height: `${(h.returning / maxVal) * 100}%` }}
                  title={`Returning: ${h.returning}`}
                >
                  <span className="outpass__chart-bar-val">{h.returning}</span>
                </div>
              </div>
              <span className="outpass__chart-label">{h.hour}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
