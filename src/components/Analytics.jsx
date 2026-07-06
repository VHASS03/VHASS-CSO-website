import './Analytics.css';

function BarChart({ data, valueKey, labelKey, barColor, maxHeight = 120 }) {
  const maxVal = Math.max(...data.map(d => d[valueKey]));
  return (
    <div className="analytics__bar-chart">
      {data.map((d, i) => (
        <div key={i} className="analytics__bar-col">
          <div className="analytics__bar-container" style={{ height: maxHeight }}>
            <div
              className="analytics__bar"
              style={{
                height: `${maxVal > 0 ? (d[valueKey] / maxVal) * 100 : 0}%`,
                background: barColor,
              }}
            >
              <span className="analytics__bar-val">{d[valueKey]}</span>
            </div>
          </div>
          <span className="analytics__bar-label">{d[labelKey]}</span>
        </div>
      ))}
    </div>
  );
}

function HorizontalBarChart({ data, labelKey, valueKey, maxVal, barColor }) {
  const computedMax = maxVal || Math.max(...data.map(d => d[valueKey]));
  return (
    <div className="analytics__h-chart">
      {data.map((d, i) => (
        <div key={i} className="analytics__h-row">
          <span className="analytics__h-label">{d[labelKey]}</span>
          <div className="analytics__h-track">
            <div
              className="analytics__h-bar"
              style={{
                width: `${(d[valueKey] / computedMax) * 100}%`,
                background: barColor,
              }}
            ></div>
          </div>
          <span className="analytics__h-val">{typeof d[valueKey] === 'number' && d[valueKey] % 1 !== 0 ? d[valueKey].toFixed(1) : d[valueKey]}{valueKey === 'occupancy' ? '%' : valueKey === 'time' ? ' min' : ''}</span>
        </div>
      ))}
    </div>
  );
}

export default function Analytics({ analyticsData }) {
  return (
    <section className="analytics" id="analytics">
      <div className="section-header">
        <h2 className="section-title">Analytics</h2>
      </div>

      <div className="analytics__grid">
        <div className="card analytics__chart-card">
          <h4 className="analytics__chart-title">Daily Outpasses (This Week)</h4>
          <BarChart data={analyticsData.dailyOutpasses} valueKey="count" labelKey="day" barColor="#444444" />
        </div>

        <div className="card analytics__chart-card">
          <h4 className="analytics__chart-title">SOS Incidents (This Week)</h4>
          <BarChart data={analyticsData.sosIncidents} valueKey="count" labelKey="day" barColor="#C62828" />
        </div>

        <div className="card analytics__chart-card">
          <h4 className="analytics__chart-title">Peak Exit Times</h4>
          <BarChart data={analyticsData.peakExitTimes} valueKey="count" labelKey="hour" barColor="#222222" />
        </div>

        <div className="card analytics__chart-card">
          <h4 className="analytics__chart-title">Peak Entry Times</h4>
          <BarChart data={analyticsData.peakEntryTimes} valueKey="count" labelKey="hour" barColor="#F57C00" />
        </div>

        <div className="card analytics__chart-card">
          <h4 className="analytics__chart-title">Hostel Occupancy</h4>
          <HorizontalBarChart data={analyticsData.hostelOccupancy} labelKey="name" valueKey="occupancy" maxVal={100} barColor="#444444" />
        </div>

        <div className="card analytics__chart-card">
          <h4 className="analytics__chart-title">Avg Response Time (Monthly)</h4>
          <HorizontalBarChart data={analyticsData.avgResponseTime} labelKey="month" valueKey="time" barColor="#F57C00" />
        </div>

        <div className="card analytics__chart-card">
          <h4 className="analytics__chart-title">Incident Resolution Time</h4>
          <HorizontalBarChart data={analyticsData.incidentResolution} labelKey="range" valueKey="count" barColor="#C62828" />
        </div>

        <div className="card analytics__chart-card">
          <h4 className="analytics__chart-title">Weekly Incident Trend</h4>
          <BarChart data={analyticsData.weeklyIncidentTrend} valueKey="incidents" labelKey="week" barColor="#222222" />
        </div>
      </div>
    </section>
  );
}
