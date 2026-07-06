import './RecentIncidents.css';

const filterOptions = ['Today', 'Yesterday', 'Last 7 Days', 'Last Month'];

export default function RecentIncidents({ incidents, incidentFilter, setIncidentFilter }) {
  return (
    <section className="recent-incidents" id="recent-incidents">
      <div className="section-header">
        <h2 className="section-title">Recent Incidents</h2>
        <div className="filter-tabs">
          {filterOptions.map(f => (
            <button
              key={f}
              className={`filter-tab ${incidentFilter === f ? 'filter-tab--active' : ''}`}
              onClick={() => setIncidentFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="recent-incidents__scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Incident Date</th>
                <th>Type</th>
                <th>Duration</th>
                <th>Response Time</th>
                <th>Assigned Officer</th>
                <th>Resolution</th>
                <th>Remarks</th>
              </tr>
            </thead>
            <tbody>
              {incidents.length === 0 ? (
                <tr>
                  <td colSpan="8" className="recent-incidents__empty">
                    No incidents found for this period.
                  </td>
                </tr>
              ) : (
                incidents.map(inc => (
                  <tr key={inc.id}>
                    <td>
                      <div className="recent-incidents__student">
                        <div className="avatar" style={{ width: 26, height: 26, fontSize: '0.6rem' }}>
                          {inc.student.initials}
                        </div>
                        <div>
                          <div className="recent-incidents__name">{inc.student.name}</div>
                          <div className="recent-incidents__roll">{inc.student.roll}</div>
                        </div>
                      </div>
                    </td>
                    <td className="recent-incidents__mono">
                      {inc.date}<br/>
                      <span style={{color: 'var(--color-text-muted)', fontSize: 'var(--fs-xs)'}}>{inc.time}</span>
                    </td>
                    <td>
                      <span className={`badge ${inc.type === 'SOS' ? 'badge--critical' : 'badge--neutral'}`}>
                        {inc.type}
                      </span>
                    </td>
                    <td>{inc.duration}</td>
                    <td className="recent-incidents__mono">{inc.responseTime}</td>
                    <td>{inc.assignedOfficer.name}</td>
                    <td>
                      <span className="recent-incidents__resolution">{inc.resolution}</span>
                    </td>
                    <td>
                      <span className="recent-incidents__remarks">{inc.remarks}</span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
