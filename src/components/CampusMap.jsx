import { useState } from 'react';
import './CampusMap.css';

const typeIcons = {
  building: { bg: '#444', label: 'B' },
  facility: { bg: '#666', label: 'F' },
  'hostel-girls': { bg: '#9C27B0', label: 'H' },
  'hostel-boys': { bg: '#E65100', label: 'H' },
  gate: { bg: '#222', label: 'G' },
};

export default function CampusMap({ campusMapData, officers, sosAlert }) {
  const [hoveredItem, setHoveredItem] = useState(null);

  const activeOfficers = officers.filter(o => o.location && o.status === 'On Duty');

  return (
    <section className="campus-map" id="campus-map">
      <div className="section-header">
        <h2 className="section-title">Live Campus Map</h2>
        <div className="campus-map__controls">
          <span className="campus-map__live">
            <span className="campus-map__live-dot"></span>
            Live Tracking
          </span>
        </div>
      </div>

      <div className="card campus-map__container" style={{ padding: 0 }}>
        <div className="campus-map__viewport">
          {/* Grid overlay */}
          <div className="campus-map__grid-overlay"></div>

          {/* Campus boundary */}
          <div className="campus-map__boundary"></div>

          {/* Roads */}
          <div className="campus-map__road campus-map__road--h" style={{ top: '50%', left: '5%', width: '90%' }}></div>
          <div className="campus-map__road campus-map__road--v" style={{ left: '50%', top: '5%', height: '90%' }}></div>
          <div className="campus-map__road campus-map__road--h" style={{ top: '75%', left: '15%', width: '70%' }}></div>

          {/* Buildings */}
          {campusMapData.buildings.map(b => (
            <div
              key={b.id}
              className="campus-map__marker campus-map__marker--building"
              style={{ left: `${b.x}%`, top: `${b.y}%` }}
              onMouseEnter={() => setHoveredItem(b)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <div className="campus-map__marker-icon" style={{ background: typeIcons[b.type]?.bg || '#444' }}>
                {typeIcons[b.type]?.label || 'B'}
              </div>
              <span className="campus-map__marker-label">{b.name}</span>
            </div>
          ))}

          {/* Hostels */}
          {campusMapData.hostels.map(h => (
            <div
              key={h.id}
              className="campus-map__marker campus-map__marker--hostel"
              style={{ left: `${h.x}%`, top: `${h.y}%` }}
              onMouseEnter={() => setHoveredItem(h)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <div className="campus-map__marker-icon" style={{ background: typeIcons[h.type]?.bg }}>
                H
              </div>
              <span className="campus-map__marker-label">{h.name}</span>
            </div>
          ))}

          {/* Gates */}
          {campusMapData.gates.map(g => (
            <div
              key={g.id}
              className="campus-map__marker campus-map__marker--gate"
              style={{ left: `${g.x}%`, top: `${g.y}%` }}
            >
              <div className="campus-map__marker-icon" style={{ background: '#222' }}>G</div>
              <span className="campus-map__marker-label">{g.name}</span>
            </div>
          ))}

          {/* Checkpoints */}
          {campusMapData.checkpoints.map(cp => (
            <div
              key={cp.id}
              className="campus-map__marker campus-map__marker--checkpoint"
              style={{ left: `${cp.x}%`, top: `${cp.y}%` }}
            >
              <div className="campus-map__marker-icon campus-map__marker-icon--sm" style={{ background: '#777' }}>
                CP
              </div>
            </div>
          ))}

          {/* Officers */}
          {activeOfficers.map(o => (
            <div
              key={o.id}
              className="campus-map__marker campus-map__marker--officer"
              style={{ left: `${o.location.x}%`, top: `${o.location.y}%` }}
              onMouseEnter={() => setHoveredItem(o)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <div className="campus-map__officer-dot">
                <span className="campus-map__officer-pulse"></span>
              </div>
            </div>
          ))}

          {/* SOS Marker */}
          {sosAlert && (
            <div
              className="campus-map__marker campus-map__marker--sos"
              style={{ left: '82%', top: '48%' }}
            >
              <div className="campus-map__sos-marker">
                <span className="campus-map__sos-pulse"></span>
                <span className="campus-map__sos-pulse campus-map__sos-pulse--delay"></span>
                <span className="campus-map__sos-icon">SOS</span>
              </div>
              <span className="campus-map__marker-label campus-map__marker-label--sos">
                {sosAlert.student.name}
              </span>
            </div>
          )}

          {/* Movement trail for SOS */}
          {sosAlert && sosAlert.movementTrail.length > 1 && (
            <svg className="campus-map__trail" viewBox="0 0 100 100" preserveAspectRatio="none">
              <polyline
                points={sosAlert.movementTrail.map((_, i) => {
                  const baseX = 82;
                  const baseY = 48;
                  return `${baseX - (sosAlert.movementTrail.length - 1 - i) * 0.8},${baseY + (sosAlert.movementTrail.length - 1 - i) * 0.5}`;
                }).join(' ')}
                fill="none"
                stroke="#C62828"
                strokeWidth="0.3"
                strokeDasharray="0.8 0.4"
                opacity="0.6"
              />
            </svg>
          )}

          {/* Hover tooltip */}
          {hoveredItem && (
            <div
              className="campus-map__tooltip"
              style={{
                left: `${hoveredItem.x || hoveredItem.location?.x || 50}%`,
                top: `${(hoveredItem.y || hoveredItem.location?.y || 50) - 6}%`,
              }}
            >
              <div className="campus-map__tooltip-name">{hoveredItem.name}</div>
              {hoveredItem.rank && (
                <div className="campus-map__tooltip-detail">
                  {hoveredItem.rank} -- {hoveredItem.role}
                </div>
              )}
              {hoveredItem.type && hoveredItem.type.includes('hostel') && (
                <div className="campus-map__tooltip-detail">
                  {hoveredItem.type === 'hostel-girls' ? 'Girls Hostel' : 'Boys Hostel'}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Legend */}
        <div className="campus-map__legend">
          <div className="campus-map__legend-item">
            <span className="campus-map__legend-icon" style={{ background: '#444' }}>B</span>
            Building
          </div>
          <div className="campus-map__legend-item">
            <span className="campus-map__legend-icon" style={{ background: '#666' }}>F</span>
            Facility
          </div>
          <div className="campus-map__legend-item">
            <span className="campus-map__legend-icon" style={{ background: '#9C27B0' }}>H</span>
            Girls Hostel
          </div>
          <div className="campus-map__legend-item">
            <span className="campus-map__legend-icon" style={{ background: '#E65100' }}>H</span>
            Boys Hostel
          </div>
          <div className="campus-map__legend-item">
            <span className="campus-map__legend-icon" style={{ background: '#222' }}>G</span>
            Gate
          </div>
          <div className="campus-map__legend-item">
            <span className="campus-map__legend-officer"></span>
            Officer
          </div>
          {sosAlert && (
            <div className="campus-map__legend-item campus-map__legend-item--sos">
              <span className="campus-map__legend-sos"></span>
              SOS Alert
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
