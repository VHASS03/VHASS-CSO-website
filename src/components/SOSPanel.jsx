import './SOSPanel.css';

export default function SOSPanel({
  sosAlert,
  sosResponseTimer,
  formatTimer,
  triggerSOS,
  resolveSOSAlert,
}) {
  if (!sosAlert) {
    return (
      <div className="sos-panel sos-panel--safe">
        <div className="sos-panel__safe-content">
          <div className="sos-panel__safe-icon">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <circle cx="16" cy="16" r="14" stroke="#888" strokeWidth="2"/>
              <path d="M10 16.5l4 4 8-8" stroke="#888" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div>
            <h2 className="sos-panel__safe-title">No Active Emergency</h2>
            <p className="sos-panel__safe-text">All Students Are Safe</p>
          </div>
          <button className="btn btn--outline btn--sm sos-panel__sim-btn" onClick={triggerSOS}>
            Simulate SOS
          </button>
        </div>
      </div>
    );
  }

  const { student } = sosAlert;
  const triggerDate = new Date(sosAlert.triggerTime);
  const triggerTimeStr = triggerDate.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });
  const lastUpdateDate = new Date(sosAlert.lastLocationUpdate);
  const lastUpdateStr = lastUpdateDate.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });

  return (
    <div className="sos-panel sos-panel--active">
      <div className="sos-panel__header">
        <div className="sos-panel__header-left">
          <span className="sos-panel__pulse-icon"></span>
          <span className="sos-panel__header-text">ACTIVE SOS ALERT</span>
          <span className="sos-panel__sos-id">{sosAlert.sosId}</span>
        </div>
        <div className="sos-panel__header-right">
          <span className="sos-panel__timer">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <circle cx="7" cy="7" r="6" stroke="#fff" strokeWidth="1.5"/>
              <path d="M7 4v3.5l2.5 1.5" stroke="#fff" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            Response: {formatTimer(sosResponseTimer)}
          </span>
          <span className={`sos-panel__sms-status ${sosAlert.smsSent ? 'sos-panel__sms-status--sent' : 'sos-panel__sms-status--failed'}`}>
            {sosAlert.smsSent ? 'SMS Sent Successfully' : 'SMS Failed'}
          </span>
        </div>
      </div>

      <div className="sos-panel__body">
        <div className="sos-panel__student-section">
          <div className="sos-panel__student-photo">
            <div className="avatar avatar--lg">{student.initials}</div>
            <span className="sos-panel__tracking-badge">
              {sosAlert.trackingStatus}
            </span>
          </div>

          <div className="sos-panel__student-info">
            <h3 className="sos-panel__student-name">{student.name}</h3>
            <div className="sos-panel__info-grid">
              <div className="sos-panel__info-item">
                <span className="sos-panel__info-label">Roll Number</span>
                <span className="sos-panel__info-value">{student.roll}</span>
              </div>
              <div className="sos-panel__info-item">
                <span className="sos-panel__info-label">Department</span>
                <span className="sos-panel__info-value">{student.department}</span>
              </div>
              <div className="sos-panel__info-item">
                <span className="sos-panel__info-label">Year</span>
                <span className="sos-panel__info-value">{student.year}</span>
              </div>
              <div className="sos-panel__info-item">
                <span className="sos-panel__info-label">Gender</span>
                <span className="sos-panel__info-value">{student.gender}</span>
              </div>
              <div className="sos-panel__info-item">
                <span className="sos-panel__info-label">Hostel</span>
                <span className="sos-panel__info-value">{student.hostel}</span>
              </div>
              <div className="sos-panel__info-item">
                <span className="sos-panel__info-label">Room</span>
                <span className="sos-panel__info-value">{student.room}</span>
              </div>
              <div className="sos-panel__info-item">
                <span className="sos-panel__info-label">Phone</span>
                <span className="sos-panel__info-value">{student.phone}</span>
              </div>
              <div className="sos-panel__info-item">
                <span className="sos-panel__info-label">Emergency Contact</span>
                <span className="sos-panel__info-value">{student.emergencyName} ({student.emergencyContact})</span>
              </div>
            </div>
          </div>
        </div>

        <div className="sos-panel__location-section">
          <h4 className="sos-panel__section-title">Location & Tracking</h4>
          <div className="sos-panel__info-grid">
            <div className="sos-panel__info-item">
              <span className="sos-panel__info-label">GPS Coordinates</span>
              <span className="sos-panel__info-value sos-panel__info-value--mono">
                {sosAlert.latitude.toFixed(4)}, {sosAlert.longitude.toFixed(4)}
              </span>
            </div>
            <div className="sos-panel__info-item">
              <span className="sos-panel__info-label">GPS Accuracy</span>
              <span className="sos-panel__info-value">{sosAlert.accuracy} m</span>
            </div>
            <div className="sos-panel__info-item">
              <span className="sos-panel__info-label">Trigger Time</span>
              <span className="sos-panel__info-value">{triggerTimeStr}</span>
            </div>
            <div className="sos-panel__info-item">
              <span className="sos-panel__info-label">Trigger Source</span>
              <span className="sos-panel__info-value">{sosAlert.triggerSource}</span>
            </div>
            <div className="sos-panel__info-item">
              <span className="sos-panel__info-label">Battery</span>
              <span className="sos-panel__info-value">
                <span className={`sos-panel__battery ${sosAlert.battery < 20 ? 'sos-panel__battery--low' : ''}`}>
                  {sosAlert.battery}%
                </span>
              </span>
            </div>
            <div className="sos-panel__info-item">
              <span className="sos-panel__info-label">Current Speed</span>
              <span className="sos-panel__info-value">{sosAlert.currentSpeed} km/h</span>
            </div>
            <div className="sos-panel__info-item">
              <span className="sos-panel__info-label">Distance From Campus</span>
              <span className="sos-panel__info-value">{sosAlert.distanceFromCampus}</span>
            </div>
            <div className="sos-panel__info-item">
              <span className="sos-panel__info-label">Last Location Update</span>
              <span className="sos-panel__info-value">{lastUpdateStr}</span>
            </div>
          </div>
        </div>

        <div className="sos-panel__response-section">
          <h4 className="sos-panel__section-title">Response Details</h4>
          <div className="sos-panel__info-grid">
            <div className="sos-panel__info-item">
              <span className="sos-panel__info-label">Nearest Security Officer</span>
              <span className="sos-panel__info-value">{sosAlert.nearestOfficer.name} ({sosAlert.nearestOfficer.rank})</span>
            </div>
            <div className="sos-panel__info-item">
              <span className="sos-panel__info-label">Nearest Campus Gate</span>
              <span className="sos-panel__info-value">{sosAlert.nearestGate}</span>
            </div>
            <div className="sos-panel__info-item">
              <span className="sos-panel__info-label">Nearest Hospital</span>
              <span className="sos-panel__info-value">{sosAlert.nearestHospital}</span>
            </div>
            <div className="sos-panel__info-item">
              <span className="sos-panel__info-label">Nearest Police Station</span>
              <span className="sos-panel__info-value">{sosAlert.nearestPoliceStation}</span>
            </div>
            <div className="sos-panel__info-item">
              <span className="sos-panel__info-label">Assigned Officer</span>
              <span className="sos-panel__info-value">{sosAlert.assignedOfficer.name}</span>
            </div>
            <div className="sos-panel__info-item">
              <span className="sos-panel__info-label">Status</span>
              <span className="badge badge--critical">{sosAlert.status}</span>
            </div>
          </div>
        </div>

        <div className="sos-panel__actions">
          <button className="btn btn--darker">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="5" stroke="#fff" strokeWidth="1.5"/><circle cx="7" cy="7" r="2" fill="#fff"/></svg>
            View Live Location
          </button>
          <button className="btn btn--dark">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><rect x="2" y="3" width="10" height="8" rx="1" stroke="#fff" strokeWidth="1.5"/><path d="M5 7h4M7 5v4" stroke="#fff" strokeWidth="1.2"/></svg>
            Open Incident
          </button>
          <button className="btn btn--dark">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="5" r="3" stroke="#fff" strokeWidth="1.5"/><path d="M2 13c0-3 2.5-5 5-5s5 2 5 5" stroke="#fff" strokeWidth="1.5"/></svg>
            Assign Officer
          </button>
          <button className="btn btn--warning">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 2.5c2 0 3.5 1 4 2.5.5-1.5 2-2.5 4-2.5v7c-2 0-3.5 1-4 2.5-.5-1.5-2-2.5-4-2.5v-7z" stroke="#fff" strokeWidth="1.5"/></svg>
            Call Student
          </button>
          <button className="btn btn--warning">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 2.5c2 0 3.5 1 4 2.5.5-1.5 2-2.5 4-2.5v7c-2 0-3.5 1-4 2.5-.5-1.5-2-2.5-4-2.5v-7z" stroke="#fff" strokeWidth="1.5"/></svg>
            Call Emergency Contact
          </button>
          <button className="btn btn--critical">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 1l6 12H1L7 1z" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round"/><path d="M7 6v3M7 10.5v.5" stroke="#fff" strokeWidth="1.5" strokeLinecap="round"/></svg>
            Notify Police
          </button>
          <button className="btn btn--dark" onClick={resolveSOSAlert}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="5.5" stroke="#fff" strokeWidth="1.5"/><path d="M4.5 7l2 2 3.5-3.5" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            Close Incident
          </button>
        </div>
      </div>
    </div>
  );
}
