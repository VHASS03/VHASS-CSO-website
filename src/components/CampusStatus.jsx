import './CampusStatus.css';

const statusItems = [
  { key: 'studentsInside', label: 'Students Inside Campus', size: 'lg' },
  { key: 'studentsOutside', label: 'Students Outside Campus', size: 'lg' },
  { key: 'girlsInside', label: 'Girls Inside' },
  { key: 'girlsOutside', label: 'Girls Outside' },
  { key: 'boysInside', label: 'Boys Inside' },
  { key: 'boysOutside', label: 'Boys Outside' },
  { key: 'visitors', label: 'Visitors' },
  { key: 'faculty', label: 'Faculty' },
  { key: 'securityPersonnel', label: 'Security Personnel' },
  { key: 'vehiclesEntered', label: 'Vehicles Entered Today' },
  { key: 'vehiclesExited', label: 'Vehicles Exited Today' },
  { key: 'hostelOccupancy', label: 'Hostel Occupancy' },
  { key: 'campusPopulation', label: 'Total Campus Population', size: 'lg' },
];

export default function CampusStatus({ campusStatus }) {
  return (
    <section className="campus-status" id="campus-status">
      <div className="section-header">
        <h2 className="section-title">Live Campus Status</h2>
        <span className="campus-status__live-badge">
          <span className="campus-status__live-dot"></span>
          Live
        </span>
      </div>

      <div className="campus-status__grid">
        {statusItems.map(item => (
          <div
            key={item.key}
            className={`campus-status__item ${item.size === 'lg' ? 'campus-status__item--lg' : ''}`}
          >
            <div className="campus-status__value">{campusStatus[item.key]}</div>
            <div className="campus-status__label">{item.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
