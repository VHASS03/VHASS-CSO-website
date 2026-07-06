import './IncidentTable.css';

const priorityConfig = {
  Critical: 'badge--critical',
  High: 'badge--high',
  Resolved: 'badge--resolved',
};

const statusConfig = {
  Active: 'badge--critical',
  'In Progress': 'badge--warning',
  Resolved: 'badge--resolved',
};

export default function IncidentTable({ incidents }) {
  const activeIncidents = incidents.filter(i => i.status !== 'Resolved');
  const allIncidents = incidents;

  return (
    <section className="incident-table" id="incidents">
      <div className="section-header">
        <h2 className="section-title">Live Incident Management</h2>
        <span className="incident-table__count">
          {activeIncidents.length} Active
        </span>
      </div>
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="incident-table__scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>Priority</th>
                <th>Student</th>
                <th>Roll No.</th>
                <th>Department</th>
                <th>Time</th>
                <th>Status</th>
                <th>Assigned Officer</th>
                <th>Location</th>
                <th>Response Time</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {allIncidents.length === 0 ? (
                <tr>
                  <td colSpan="10" className="incident-table__empty">
                    No incidents found for this period.
                  </td>
                </tr>
              ) : (
                allIncidents.map(inc => (
                  <tr key={inc.id} className={inc.status === 'Active' ? 'incident-table__row--active' : ''}>
                    <td>
                      <span className={`badge ${priorityConfig[inc.priority] || 'badge--neutral'}`}>
                        {inc.priority}
                      </span>
                    </td>
                    <td>
                      <div className="incident-table__student">
                        <div className="avatar" style={{ width: 28, height: 28, fontSize: '0.625rem' }}>
                          {inc.student.initials}
                        </div>
                        <span>{inc.student.name}</span>
                      </div>
                    </td>
                    <td><span className="incident-table__mono">{inc.student.roll}</span></td>
                    <td>{inc.student.department}</td>
                    <td className="incident-table__mono">{inc.time}</td>
                    <td>
                      <span className={`badge ${statusConfig[inc.status] || 'badge--neutral'}`}>
                        {inc.status}
                      </span>
                    </td>
                    <td>{inc.assignedOfficer.name}</td>
                    <td>{inc.location}</td>
                    <td className="incident-table__mono">{inc.responseTime}</td>
                    <td>
                      <div className="incident-table__actions">
                        <button className="btn btn--outline btn--sm">View</button>
                        {inc.status !== 'Resolved' && (
                          <>
                            <button className="btn btn--dark btn--sm">Track</button>
                            <button className="btn btn--dark btn--sm">Assign</button>
                          </>
                        )}
                      </div>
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
