/* ===========================================
   VHASS CSO Dashboard - Mock Data
   All simulated data for the dashboard
   =========================================== */

// Student photos - generated initials-based avatars
const generateInitials = (name) => {
  const parts = name.split(' ');
  return parts.map(p => p[0]).join('').toUpperCase();
};

// --- STUDENTS ---
export const students = [
  { id: 'STU001', name: 'Priya Sharma', roll: 'CS2024001', department: 'Computer Science', year: '3rd Year', gender: 'Female', hostel: 'Lakshmi Bhavan', room: 'LB-304', phone: '+91 98765 43210', emergencyContact: '+91 98765 43211', emergencyName: 'Mr. Rajesh Sharma', photo: null, initials: 'PS' },
  { id: 'STU002', name: 'Ankit Verma', roll: 'ME2023015', department: 'Mechanical Engineering', year: '2nd Year', gender: 'Male', hostel: 'Vivekananda Hall', room: 'VH-112', phone: '+91 87654 32109', emergencyContact: '+91 87654 32110', emergencyName: 'Mrs. Sunita Verma', photo: null, initials: 'AV' },
  { id: 'STU003', name: 'Meera Krishnan', roll: 'EC2024032', department: 'Electronics', year: '3rd Year', gender: 'Female', hostel: 'Saraswati Bhavan', room: 'SB-207', phone: '+91 76543 21098', emergencyContact: '+91 76543 21099', emergencyName: 'Mr. K. Krishnan', photo: null, initials: 'MK' },
  { id: 'STU004', name: 'Rahul Patel', roll: 'CV2022008', department: 'Civil Engineering', year: '4th Year', gender: 'Male', hostel: 'Tagore Hall', room: 'TH-415', phone: '+91 65432 10987', emergencyContact: '+91 65432 10988', emergencyName: 'Mrs. Kavita Patel', photo: null, initials: 'RP' },
  { id: 'STU005', name: 'Sneha Reddy', roll: 'IT2024019', department: 'Information Technology', year: '2nd Year', gender: 'Female', hostel: 'Lakshmi Bhavan', room: 'LB-118', phone: '+91 54321 09876', emergencyContact: '+91 54321 09877', emergencyName: 'Mr. Venkat Reddy', photo: null, initials: 'SR' },
  { id: 'STU006', name: 'Arjun Singh', roll: 'EE2023044', department: 'Electrical Engineering', year: '3rd Year', gender: 'Male', hostel: 'Vivekananda Hall', room: 'VH-310', phone: '+91 43210 98765', emergencyContact: '+91 43210 98766', emergencyName: 'Mr. Harpreet Singh', photo: null, initials: 'AS' },
  { id: 'STU007', name: 'Divya Nair', roll: 'BT2024027', department: 'Biotechnology', year: '1st Year', gender: 'Female', hostel: 'Saraswati Bhavan', room: 'SB-105', phone: '+91 32109 87654', emergencyContact: '+91 32109 87655', emergencyName: 'Mrs. Lakshmi Nair', photo: null, initials: 'DN' },
  { id: 'STU008', name: 'Vikram Joshi', roll: 'CS2023011', department: 'Computer Science', year: '3rd Year', gender: 'Male', hostel: 'Tagore Hall', room: 'TH-222', phone: '+91 21098 76543', emergencyContact: '+91 21098 76544', emergencyName: 'Mr. Suresh Joshi', photo: null, initials: 'VJ' },
];

// --- SECURITY OFFICERS ---
export const officers = [
  { id: 'OFF001', name: 'Rajendra Kumar', rank: 'Senior Officer', gender: 'Male', shift: 'Morning', status: 'On Duty', role: 'Patrolling', zone: 'Main Gate', phone: '+91 99887 76655', location: { x: 45, y: 85 } },
  { id: 'OFF002', name: 'Sunita Devi', rank: 'Officer', gender: 'Female', shift: 'Morning', status: 'On Duty', role: 'Gate Duty', zone: 'East Gate', phone: '+91 99887 76656', location: { x: 78, y: 50 } },
  { id: 'OFF003', name: 'Mohammed Irfan', rank: 'Senior Officer', gender: 'Male', shift: 'Morning', status: 'On Duty', role: 'Emergency Response', zone: 'Central Block', phone: '+91 99887 76657', location: { x: 50, y: 45 } },
  { id: 'OFF004', name: 'Lakshmi Bai', rank: 'Officer', gender: 'Female', shift: 'Morning', status: 'On Duty', role: 'Patrolling', zone: 'Girls Hostel Area', phone: '+91 99887 76658', location: { x: 30, y: 35 } },
  { id: 'OFF005', name: 'Ashok Tiwari', rank: 'Officer', gender: 'Male', shift: 'Morning', status: 'Off Duty', role: 'Reserve', zone: 'Security Office', phone: '+91 99887 76659', location: { x: 55, y: 60 } },
  { id: 'OFF006', name: 'Deepak Yadav', rank: 'Head Officer', gender: 'Male', shift: 'Morning', status: 'On Duty', role: 'Supervision', zone: 'Control Room', phone: '+91 99887 76660', location: { x: 52, y: 55 } },
  { id: 'OFF007', name: 'Kavitha R.', rank: 'Officer', gender: 'Female', shift: 'Night', status: 'Off Duty', role: 'Gate Duty', zone: 'Main Gate', phone: '+91 99887 76661', location: null },
  { id: 'OFF008', name: 'Ramesh Babu', rank: 'Senior Officer', gender: 'Male', shift: 'Night', status: 'Off Duty', role: 'Patrolling', zone: 'Perimeter', phone: '+91 99887 76662', location: null },
  { id: 'OFF009', name: 'Pradeep Nair', rank: 'Officer', gender: 'Male', shift: 'Night', status: 'Off Duty', role: 'Emergency Response', zone: 'Central', phone: '+91 99887 76663', location: null },
  { id: 'OFF010', name: 'Fatima Begum', rank: 'Officer', gender: 'Female', shift: 'Night', status: 'Off Duty', role: 'Patrolling', zone: 'Girls Hostel', phone: '+91 99887 76664', location: null },
  { id: 'OFF011', name: 'Suresh Reddy', rank: 'Officer', gender: 'Male', shift: 'Night', status: 'Off Duty', role: 'Gate Duty', zone: 'West Gate', phone: '+91 99887 76665', location: null },
  { id: 'OFF012', name: 'Anil Kumar', rank: 'Officer', gender: 'Male', shift: 'Morning', status: 'On Duty', role: 'Vehicle Check', zone: 'Main Gate', phone: '+91 99887 76666', location: { x: 46, y: 83 } },
];

// --- ACTIVE SOS ---
export const defaultSOSAlert = null; // No active SOS by default

export const mockSOSAlert = {
  sosId: 'SOS-2026-0042',
  student: students[0], // Priya Sharma
  latitude: 12.9716,
  longitude: 77.5946,
  accuracy: 4.2,
  triggerTime: '2026-07-06T10:43:00+05:30',
  triggerSource: 'Mobile App SOS Button',
  battery: 67,
  trackingStatus: 'Active',
  lastLocationUpdate: '2026-07-06T10:45:30+05:30',
  currentSpeed: 0,
  distanceFromCampus: '0.3 km',
  nearestOfficer: officers[2], // Mohammed Irfan
  nearestGate: 'East Gate (120m)',
  nearestHospital: 'City General Hospital (2.1 km)',
  nearestPoliceStation: 'Koramangala PS (1.8 km)',
  responseTimeSeconds: 0,
  status: 'Active',
  smsSent: true,
  smsStatus: 'Delivered',
  assignedOfficer: officers[2],
  movementTrail: [
    { lat: 12.9714, lng: 77.5943, time: '10:43:00' },
    { lat: 12.9715, lng: 77.5944, time: '10:43:30' },
    { lat: 12.9716, lng: 77.5946, time: '10:44:00' },
  ],
  trackingLink: 'https://track.vhass.edu/sos/SOS-2026-0042',
  createdAt: '2026-07-06T10:43:00+05:30',
};

// --- INCIDENTS ---
export const incidents = [
  {
    id: 'INC-2026-0089',
    priority: 'Critical',
    student: students[0],
    time: '10:43 AM',
    date: '2026-07-06',
    status: 'Active',
    assignedOfficer: officers[2],
    location: 'Near East Gate',
    responseTime: '2 min 15 sec',
    duration: '--',
    resolution: '--',
    remarks: 'SOS triggered via mobile app',
    type: 'SOS',
  },
  {
    id: 'INC-2026-0088',
    priority: 'High',
    student: students[3],
    time: '09:15 AM',
    date: '2026-07-06',
    status: 'In Progress',
    assignedOfficer: officers[0],
    location: 'Parking Area B',
    responseTime: '4 min 30 sec',
    duration: '1h 28m',
    resolution: '--',
    remarks: 'Suspicious activity reported',
    type: 'Report',
  },
  {
    id: 'INC-2026-0087',
    priority: 'Resolved',
    student: students[5],
    time: '08:30 AM',
    date: '2026-07-06',
    status: 'Resolved',
    assignedOfficer: officers[3],
    location: 'Library Block',
    responseTime: '1 min 45 sec',
    duration: '25m',
    resolution: 'False alarm - student was safe',
    remarks: 'Accidental SOS trigger',
    type: 'SOS',
  },
  {
    id: 'INC-2026-0086',
    priority: 'Resolved',
    student: students[1],
    time: '11:20 PM',
    date: '2026-07-05',
    status: 'Resolved',
    assignedOfficer: officers[7],
    location: 'Boys Hostel Entrance',
    responseTime: '3 min 10 sec',
    duration: '45m',
    resolution: 'Student returned safely',
    remarks: 'Late return, outpass expired',
    type: 'Outpass Violation',
  },
  {
    id: 'INC-2026-0085',
    priority: 'Resolved',
    student: students[6],
    time: '04:45 PM',
    date: '2026-07-05',
    status: 'Resolved',
    assignedOfficer: officers[1],
    location: 'Sports Complex',
    responseTime: '2 min 00 sec',
    duration: '15m',
    resolution: 'Medical assistance provided',
    remarks: 'Minor injury during sports',
    type: 'Medical',
  },
  {
    id: 'INC-2026-0084',
    priority: 'Resolved',
    student: students[4],
    time: '02:10 PM',
    date: '2026-07-04',
    status: 'Resolved',
    assignedOfficer: officers[5],
    location: 'Cafeteria',
    responseTime: '5 min 20 sec',
    duration: '35m',
    resolution: 'Issue resolved with counseling',
    remarks: 'Verbal altercation between students',
    type: 'Dispute',
  },
];

// --- OUTPASS DATA ---
export const outpassStats = {
  studentsOutside: 47,
  studentsReturned: 123,
  pendingReturn: 32,
  expiredOutpasses: 5,
  overdueStudents: 3,
  avgOutsideDuration: '3h 24m',
  currentOutpasses: 79,
  rejectedRequests: 8,
  pendingApprovals: 12,
};

export const hourlyMovement = [
  { hour: '6AM', leaving: 5, returning: 2 },
  { hour: '7AM', leaving: 12, returning: 3 },
  { hour: '8AM', leaving: 28, returning: 5 },
  { hour: '9AM', leaving: 35, returning: 8 },
  { hour: '10AM', leaving: 18, returning: 12 },
  { hour: '11AM', leaving: 8, returning: 15 },
  { hour: '12PM', leaving: 15, returning: 22 },
  { hour: '1PM', leaving: 10, returning: 18 },
  { hour: '2PM', leaving: 12, returning: 25 },
  { hour: '3PM', leaving: 6, returning: 30 },
  { hour: '4PM', leaving: 8, returning: 35 },
  { hour: '5PM', leaving: 14, returning: 28 },
  { hour: '6PM', leaving: 20, returning: 22 },
  { hour: '7PM', leaving: 5, returning: 15 },
  { hour: '8PM', leaving: 3, returning: 20 },
  { hour: '9PM', leaving: 2, returning: 12 },
];

// --- OPERATIONS SUMMARY ---
export const operationsSummary = {
  studentsOutside: 47,
  studentsReturned: 123,
  pendingReturn: 32,
  expiredOutpasses: 5,
  overdueStudents: 3,
  activeSOS: 0,
  resolvedSOSToday: 2,
  emergencyCalls: 1,
  pendingApprovals: 12,
  todaysVisitors: 34,
};

// --- SECURITY DEPLOYMENT ---
export const securityDeployment = {
  morning: {
    total: 8,
    male: 5,
    female: 3,
    onDuty: 7,
    offDuty: 1,
    patrolling: 3,
    emergencyResponse: 1,
    gateDuty: 2,
    supervision: 1,
  },
  night: {
    total: 5,
    male: 3,
    female: 2,
    onDuty: 0,
    offDuty: 5,
    patrolling: 2,
    emergencyResponse: 1,
    gateDuty: 2,
    supervision: 0,
  },
  availableOfficers: 6,
  busyOfficers: 2,
  nearestToSOS: 'Mohammed Irfan',
  avgResponseTime: '2 min 48 sec',
};

// --- CAMPUS STATUS ---
export const campusStatus = {
  studentsInside: 2847,
  studentsOutside: 47,
  girlsInside: 1205,
  girlsOutside: 18,
  boysInside: 1642,
  boysOutside: 29,
  visitors: 34,
  faculty: 189,
  securityPersonnel: 13,
  vehiclesEntered: 156,
  vehiclesExited: 134,
  hostelOccupancy: '94.2%',
  campusPopulation: 3130,
};

// --- CAMPUS MAP DATA ---
export const campusMapData = {
  buildings: [
    { id: 'admin', name: 'Admin Block', x: 48, y: 30, type: 'building' },
    { id: 'lib', name: 'Library', x: 35, y: 42, type: 'building' },
    { id: 'cs', name: 'CS Block', x: 60, y: 38, type: 'building' },
    { id: 'mech', name: 'Mech Block', x: 65, y: 55, type: 'building' },
    { id: 'elec', name: 'EC Block', x: 40, y: 55, type: 'building' },
    { id: 'cafe', name: 'Cafeteria', x: 50, y: 50, type: 'facility' },
    { id: 'sports', name: 'Sports Complex', x: 72, y: 68, type: 'facility' },
    { id: 'med', name: 'Medical Center', x: 55, y: 25, type: 'facility' },
  ],
  hostels: [
    { id: 'lbh', name: 'Lakshmi Bhavan', x: 22, y: 30, type: 'hostel-girls' },
    { id: 'sbh', name: 'Saraswati Bhavan', x: 22, y: 45, type: 'hostel-girls' },
    { id: 'vh', name: 'Vivekananda Hall', x: 78, y: 30, type: 'hostel-boys' },
    { id: 'th', name: 'Tagore Hall', x: 78, y: 45, type: 'hostel-boys' },
  ],
  gates: [
    { id: 'main', name: 'Main Gate', x: 48, y: 90, type: 'gate' },
    { id: 'east', name: 'East Gate', x: 88, y: 50, type: 'gate' },
    { id: 'west', name: 'West Gate', x: 8, y: 50, type: 'gate' },
    { id: 'north', name: 'North Gate', x: 48, y: 8, type: 'gate' },
  ],
  checkpoints: [
    { id: 'cp1', name: 'Checkpoint A', x: 35, y: 70 },
    { id: 'cp2', name: 'Checkpoint B', x: 65, y: 70 },
    { id: 'cp3', name: 'Checkpoint C', x: 50, y: 15 },
  ],
};

// --- NOTIFICATIONS ---
export const initialNotifications = [
  { id: 1, time: '10:43 AM', type: 'critical', title: 'SOS Triggered', detail: 'Priya Sharma - Near East Gate' },
  { id: 2, time: '10:44 AM', type: 'info', title: 'Officer Assigned', detail: 'Mohammed Irfan dispatched' },
  { id: 3, time: '10:45 AM', type: 'warning', title: 'Location Updated', detail: 'Student stationary - 0.3 km from campus' },
  { id: 4, time: '10:46 AM', type: 'info', title: 'Emergency Contact Notified', detail: 'SMS sent to Mr. Rajesh Sharma' },
  { id: 5, time: '10:47 AM', type: 'critical', title: 'Police Informed', detail: 'Koramangala PS notified' },
  { id: 6, time: '09:15 AM', type: 'warning', title: 'Suspicious Activity', detail: 'Reported at Parking Area B' },
  { id: 7, time: '09:16 AM', type: 'info', title: 'Officer Dispatched', detail: 'Rajendra Kumar to Parking B' },
  { id: 8, time: '08:30 AM', type: 'info', title: 'SOS Resolved', detail: 'Arjun Singh - False alarm' },
  { id: 9, time: '08:00 AM', type: 'info', title: 'Shift Change', detail: 'Morning shift commenced' },
  { id: 10, time: '07:45 AM', type: 'info', title: 'System Check', detail: 'All systems operational' },
  { id: 11, time: '07:30 AM', type: 'info', title: 'Outpass Batch', detail: '15 outpasses approved for today' },
  { id: 12, time: '07:00 AM', type: 'info', title: 'Daily Report', detail: 'Yesterday\'s report generated' },
];

// --- ANALYTICS DATA ---
export const analyticsData = {
  dailyOutpasses: [
    { day: 'Mon', count: 45 },
    { day: 'Tue', count: 38 },
    { day: 'Wed', count: 52 },
    { day: 'Thu', count: 41 },
    { day: 'Fri', count: 67 },
    { day: 'Sat', count: 89 },
    { day: 'Sun', count: 23 },
  ],
  sosIncidents: [
    { day: 'Mon', count: 1 },
    { day: 'Tue', count: 0 },
    { day: 'Wed', count: 2 },
    { day: 'Thu', count: 0 },
    { day: 'Fri', count: 1 },
    { day: 'Sat', count: 3 },
    { day: 'Sun', count: 0 },
  ],
  peakExitTimes: [
    { hour: '8AM', count: 28 },
    { hour: '9AM', count: 35 },
    { hour: '10AM', count: 18 },
    { hour: '12PM', count: 15 },
    { hour: '2PM', count: 12 },
    { hour: '4PM', count: 8 },
    { hour: '6PM', count: 20 },
  ],
  peakEntryTimes: [
    { hour: '12PM', count: 22 },
    { hour: '2PM', count: 25 },
    { hour: '4PM', count: 35 },
    { hour: '6PM', count: 28 },
    { hour: '8PM', count: 20 },
    { hour: '9PM', count: 12 },
  ],
  hostelOccupancy: [
    { name: 'Lakshmi Bhavan', occupancy: 96 },
    { name: 'Saraswati Bhavan', occupancy: 92 },
    { name: 'Vivekananda Hall', occupancy: 95 },
    { name: 'Tagore Hall', occupancy: 93 },
  ],
  weeklyIncidentTrend: [
    { week: 'W1', incidents: 5 },
    { week: 'W2', incidents: 3 },
    { week: 'W3', incidents: 7 },
    { week: 'W4', incidents: 4 },
  ],
  avgResponseTime: [
    { month: 'Jan', time: 3.2 },
    { month: 'Feb', time: 2.8 },
    { month: 'Mar', time: 3.5 },
    { month: 'Apr', time: 2.4 },
    { month: 'May', time: 2.9 },
    { month: 'Jun', time: 2.6 },
    { month: 'Jul', time: 2.8 },
  ],
  incidentResolution: [
    { range: '<2 min', count: 12 },
    { range: '2-5 min', count: 28 },
    { range: '5-10 min', count: 8 },
    { range: '10-30 min', count: 4 },
    { range: '>30 min', count: 2 },
  ],
};
