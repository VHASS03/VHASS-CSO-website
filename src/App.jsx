import { useDashboardData } from './hooks/useDashboardData';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import SOSPanel from './components/SOSPanel';
import OperationsSummary from './components/OperationsSummary';
import IncidentTable from './components/IncidentTable';
import OutpassMonitoring from './components/OutpassMonitoring';
import SecurityDeployment from './components/SecurityDeployment';
import CampusStatus from './components/CampusStatus';
import CampusMap from './components/CampusMap';
import NotificationPanel from './components/NotificationPanel';
import RecentIncidents from './components/RecentIncidents';
import Analytics from './components/Analytics';
import QuickActions from './components/QuickActions';
import './App.css';

function App() {
  const {
    currentTime,
    currentShift,
    sosAlert,
    sosResponseTimer,
    formatTimer,
    triggerSOS,
    resolveSOSAlert,
    incidents,
    notifications,
    opsSummary,
    outpassStats,
    securityDeployment,
    campusStatus,
    campusMapData,
    officers,
    analyticsData,
    hourlyMovement,
    incidentFilter,
    setIncidentFilter,
    searchQuery,
    setSearchQuery,
    searchResults,
  } = useDashboardData();

  return (
    <>
      <Sidebar sosActive={!!sosAlert} />
      <div className="app-main">
        <Header
          currentTime={currentTime}
          currentShift={currentShift}
          notifications={notifications}
          opsSummary={opsSummary}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          searchResults={searchResults}
        />
        <main className="dashboard">
          {/* SOS Panel - Always on top */}
          <div className="dashboard__section" id="sos">
            <SOSPanel
              sosAlert={sosAlert}
              sosResponseTimer={sosResponseTimer}
              formatTimer={formatTimer}
              triggerSOS={triggerSOS}
              resolveSOSAlert={resolveSOSAlert}
            />
          </div>

          {/* Operations Summary */}
          <div className="dashboard__section">
            <OperationsSummary opsSummary={opsSummary} />
          </div>

          {/* Live Incidents */}
          <div className="dashboard__section">
            <IncidentTable incidents={incidents} />
          </div>

          {/* Two-column layout: Outpass + Deployment */}
          <div className="dashboard__section dashboard__two-col">
            <OutpassMonitoring outpassStats={outpassStats} hourlyMovement={hourlyMovement} />
            <SecurityDeployment securityDeployment={securityDeployment} currentShift={currentShift} />
          </div>

          {/* Campus Status */}
          <div className="dashboard__section">
            <CampusStatus campusStatus={campusStatus} />
          </div>

          {/* Campus Map */}
          <div className="dashboard__section">
            <CampusMap campusMapData={campusMapData} officers={officers} sosAlert={sosAlert} />
          </div>

          {/* Two-column: Notifications + Recent Incidents */}
          <div className="dashboard__section dashboard__two-col dashboard__two-col--right-heavy">
            <NotificationPanel notifications={notifications} />
            <RecentIncidents
              incidents={incidents}
              incidentFilter={incidentFilter}
              setIncidentFilter={setIncidentFilter}
            />
          </div>

          {/* Analytics */}
          <div className="dashboard__section">
            <Analytics analyticsData={analyticsData} />
          </div>

          {/* Quick Actions */}
          <div className="dashboard__section">
            <QuickActions />
          </div>

          <footer className="dashboard__footer">
            <p>VHASS Security Operations Center -- Virtual Hostel & Student Safety System</p>
            <p>All data auto-refreshes. Location updates every 30 seconds.</p>
          </footer>
        </main>
      </div>
    </>
  );
}

export default App;
