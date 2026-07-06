import { useState, useEffect, useCallback, useRef } from 'react';
import {
  students,
  officers,
  mockSOSAlert,
  incidents as initialIncidents,
  outpassStats,
  operationsSummary as initialOpsSummary,
  securityDeployment,
  campusStatus,
  initialNotifications,
  analyticsData,
  hourlyMovement,
  campusMapData,
} from '../data/mockData';

/**
 * Central dashboard state management hook.
 * Simulates real-time updates: clock, SOS tracking, notifications.
 */
export function useDashboardData() {
  // --- Clock ---
  const [currentTime, setCurrentTime] = useState(new Date());

  // --- SOS State ---
  const [sosAlert, setSosAlert] = useState(null);
  const [sosResponseTimer, setSosResponseTimer] = useState(0);
  const sosTimerRef = useRef(null);

  // --- Dashboard Data ---
  const [incidents, setIncidents] = useState(initialIncidents);
  const [notifications, setNotifications] = useState(initialNotifications);
  const [opsSummary, setOpsSummary] = useState(initialOpsSummary);
  const [locationUpdateCount, setLocationUpdateCount] = useState(0);

  // --- Filters ---
  const [incidentFilter, setIncidentFilter] = useState('Today');
  const [searchQuery, setSearchQuery] = useState('');

  // --- Clock update every second ---
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // --- SOS Response Timer ---
  useEffect(() => {
    if (sosAlert && sosAlert.status === 'Active') {
      sosTimerRef.current = setInterval(() => {
        setSosResponseTimer(prev => prev + 1);
      }, 1000);
    } else {
      if (sosTimerRef.current) {
        clearInterval(sosTimerRef.current);
        sosTimerRef.current = null;
      }
      setSosResponseTimer(0);
    }
    return () => {
      if (sosTimerRef.current) clearInterval(sosTimerRef.current);
    };
  }, [sosAlert]);

  // --- Simulate location updates every 30 seconds ---
  useEffect(() => {
    if (!sosAlert) return;

    const locationTimer = setInterval(() => {
      setSosAlert(prev => {
        if (!prev) return prev;
        const jitterLat = (Math.random() - 0.5) * 0.0004;
        const jitterLng = (Math.random() - 0.5) * 0.0004;
        const newTrail = [
          ...prev.movementTrail,
          {
            lat: prev.latitude + jitterLat,
            lng: prev.longitude + jitterLng,
            time: new Date().toLocaleTimeString('en-IN', { hour12: false }),
          },
        ];
        return {
          ...prev,
          latitude: prev.latitude + jitterLat,
          longitude: prev.longitude + jitterLng,
          accuracy: +(3 + Math.random() * 4).toFixed(1),
          lastLocationUpdate: new Date().toISOString(),
          currentSpeed: +(Math.random() * 2).toFixed(1),
          movementTrail: newTrail,
          battery: Math.max(prev.battery - 1, 5),
        };
      });
      setLocationUpdateCount(prev => prev + 1);

      // Add notification for location update
      setNotifications(prev => [{
        id: Date.now(),
        time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }),
        type: 'info',
        title: 'Location Updated',
        detail: 'Student position refreshed',
      }, ...prev]);
    }, 30000);

    return () => clearInterval(locationTimer);
  }, [sosAlert]);

  // --- SOS Actions ---
  const triggerSOS = useCallback(() => {
    const alert = {
      ...mockSOSAlert,
      triggerTime: new Date().toISOString(),
      lastLocationUpdate: new Date().toISOString(),
      createdAt: new Date().toISOString(),
    };
    setSosAlert(alert);
    setOpsSummary(prev => ({ ...prev, activeSOS: 1 }));

    // Update incidents
    setIncidents(prev => [{
      id: alert.sosId,
      priority: 'Critical',
      student: alert.student,
      time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }),
      date: new Date().toISOString().split('T')[0],
      status: 'Active',
      assignedOfficer: alert.assignedOfficer,
      location: 'Near East Gate',
      responseTime: '--',
      duration: '--',
      resolution: '--',
      remarks: 'SOS triggered via mobile app',
      type: 'SOS',
    }, ...prev]);

    // Add notification
    setNotifications(prev => [
      {
        id: Date.now() + 2,
        time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }),
        type: 'critical',
        title: 'Police Informed',
        detail: 'Koramangala PS notified',
      },
      {
        id: Date.now() + 1,
        time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }),
        type: 'info',
        title: 'Emergency Contact Notified',
        detail: 'SMS sent to Mr. Rajesh Sharma',
      },
      {
        id: Date.now(),
        time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }),
        type: 'critical',
        title: 'SOS Triggered',
        detail: `${alert.student.name} - Near East Gate`,
      },
      ...prev,
    ]);
  }, []);

  const resolveSOSAlert = useCallback(() => {
    setSosAlert(null);
    setOpsSummary(prev => ({
      ...prev,
      activeSOS: 0,
      resolvedSOSToday: prev.resolvedSOSToday + 1,
    }));

    // Update incident status
    setIncidents(prev => prev.map((inc, i) =>
      i === 0 && inc.status === 'Active'
        ? { ...inc, status: 'Resolved', resolution: 'Student confirmed safe', priority: 'Resolved' }
        : inc
    ));

    setNotifications(prev => [{
      id: Date.now(),
      time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }),
      type: 'info',
      title: 'Incident Closed',
      detail: 'SOS resolved - Student confirmed safe',
    }, ...prev]);
  }, []);

  // --- Filtered Incidents ---
  const filteredIncidents = incidents.filter(inc => {
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

    switch (incidentFilter) {
      case 'Today':
        return inc.date === today;
      case 'Yesterday':
        return inc.date === yesterday;
      case 'Last 7 Days':
        return new Date(inc.date) >= new Date(Date.now() - 7 * 86400000);
      case 'Last Month':
        return new Date(inc.date) >= new Date(Date.now() - 30 * 86400000);
      default:
        return true;
    }
  });

  // --- Search ---
  const searchResults = searchQuery.trim()
    ? students.filter(s =>
        s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.roll.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.hostel.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  // --- Format response timer ---
  const formatTimer = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // --- Shift ---
  const currentHour = currentTime.getHours();
  const currentShift = currentHour >= 6 && currentHour < 18 ? 'Morning' : 'Night';

  return {
    // Time
    currentTime,
    currentShift,

    // SOS
    sosAlert,
    sosResponseTimer,
    formatTimer,
    triggerSOS,
    resolveSOSAlert,
    locationUpdateCount,

    // Data
    incidents: filteredIncidents,
    allIncidents: incidents,
    notifications,
    opsSummary,
    outpassStats,
    securityDeployment,
    campusStatus,
    campusMapData,
    officers,
    students,
    analyticsData,
    hourlyMovement,

    // Filters & Search
    incidentFilter,
    setIncidentFilter,
    searchQuery,
    setSearchQuery,
    searchResults,
  };
}
