import './SecurityDeployment.css';

function ShiftPanel({ title, data, isActive }) {
  return (
    <div className={`sec-deploy__shift ${isActive ? 'sec-deploy__shift--active' : ''}`}>
      <h4 className="sec-deploy__shift-title">
        <span className={`sec-deploy__shift-dot ${isActive ? 'sec-deploy__shift-dot--active' : ''}`}></span>
        {title}
        {isActive && <span className="badge badge--neutral" style={{marginLeft: 8}}>Current</span>}
      </h4>
      <div className="sec-deploy__shift-grid">
        <div className="sec-deploy__metric">
          <span className="sec-deploy__metric-val">{data.total}</span>
          <span className="sec-deploy__metric-label">Total Officers</span>
        </div>
        <div className="sec-deploy__metric">
          <span className="sec-deploy__metric-val">{data.male}</span>
          <span className="sec-deploy__metric-label">Male</span>
        </div>
        <div className="sec-deploy__metric">
          <span className="sec-deploy__metric-val">{data.female}</span>
          <span className="sec-deploy__metric-label">Female</span>
        </div>
        <div className="sec-deploy__metric">
          <span className="sec-deploy__metric-val">{data.onDuty}</span>
          <span className="sec-deploy__metric-label">On Duty</span>
        </div>
        <div className="sec-deploy__metric">
          <span className="sec-deploy__metric-val">{data.offDuty}</span>
          <span className="sec-deploy__metric-label">Off Duty</span>
        </div>
        <div className="sec-deploy__metric">
          <span className="sec-deploy__metric-val">{data.patrolling}</span>
          <span className="sec-deploy__metric-label">Patrolling</span>
        </div>
        <div className="sec-deploy__metric">
          <span className="sec-deploy__metric-val">{data.emergencyResponse}</span>
          <span className="sec-deploy__metric-label">Emergency Response</span>
        </div>
        <div className="sec-deploy__metric">
          <span className="sec-deploy__metric-val">{data.gateDuty || 0}</span>
          <span className="sec-deploy__metric-label">Gate Duty</span>
        </div>
      </div>
    </div>
  );
}

export default function SecurityDeployment({ securityDeployment, currentShift }) {
  return (
    <section className="sec-deploy" id="deployment">
      <div className="section-header">
        <h2 className="section-title">Security Deployment</h2>
      </div>

      <div className="sec-deploy__shifts">
        <ShiftPanel
          title="Morning Shift"
          data={securityDeployment.morning}
          isActive={currentShift === 'Morning'}
        />
        <ShiftPanel
          title="Night Shift"
          data={securityDeployment.night}
          isActive={currentShift === 'Night'}
        />
      </div>

      <div className="sec-deploy__overview card">
        <h4 className="sec-deploy__overview-title">Deployment Overview</h4>
        <div className="sec-deploy__overview-grid">
          <div className="sec-deploy__overview-item">
            <span className="sec-deploy__overview-val">{securityDeployment.availableOfficers}</span>
            <span className="sec-deploy__overview-label">Available Officers</span>
          </div>
          <div className="sec-deploy__overview-item">
            <span className="sec-deploy__overview-val">{securityDeployment.busyOfficers}</span>
            <span className="sec-deploy__overview-label">Busy Officers</span>
          </div>
          <div className="sec-deploy__overview-item">
            <span className="sec-deploy__overview-val">{securityDeployment.nearestToSOS}</span>
            <span className="sec-deploy__overview-label">Nearest to SOS</span>
          </div>
          <div className="sec-deploy__overview-item">
            <span className="sec-deploy__overview-val">{securityDeployment.avgResponseTime}</span>
            <span className="sec-deploy__overview-label">Avg Response Time</span>
          </div>
        </div>
      </div>
    </section>
  );
}
