export const initialData = {
  students: [
    { id: 'STU001', photo: 'https://ui-avatars.com/api/?name=Aarav+Sharma&background=4f46e5&color=fff', name: 'Aarav Sharma', gender: 'Male', dob: '2008-03-10', className: '10', section: 'A', rollNumber: '12', phone: '9876543210', parentName: 'Rakesh Sharma', address: 'Delhi', status: 'Active', createdAt: '2026-06-01' },
    { id: 'STU002', photo: 'https://ui-avatars.com/api/?name=Ananya+Verma&background=0ea5e9&color=fff', name: 'Ananya Verma', gender: 'Female', dob: '2009-07-14', className: '9', section: 'B', rollNumber: '08', phone: '9876543211', parentName: 'Sunita Verma', address: 'Lucknow', status: 'Active', createdAt: '2026-06-04' },
    { id: 'STU003', photo: 'https://ui-avatars.com/api/?name=Kabir+Mehta&background=14b8a6&color=fff', name: 'Kabir Mehta', gender: 'Male', dob: '2007-12-01', className: '11', section: 'C', rollNumber: '21', phone: '9876543212', parentName: 'Nitin Mehta', address: 'Jaipur', status: 'Inactive', createdAt: '2026-06-07' }
  ],
  staff: [
    { id: 'EMP001', name: 'Priya Nair', department: 'Administration', designation: 'Manager', phone: '9123456780', email: 'priya@erp.com', salary: 55000, joiningDate: '2022-08-15', status: 'Active' },
    { id: 'EMP002', name: 'Rohit Singh', department: 'Academics', designation: 'Physics Teacher', phone: '9123456781', email: 'rohit@erp.com', salary: 42000, joiningDate: '2021-06-10', status: 'Active' },
    { id: 'EMP003', name: 'Meera Joseph', department: 'Finance', designation: 'Accountant', phone: '9123456782', email: 'meera@erp.com', salary: 48000, joiningDate: '2023-01-12', status: 'On Leave' }
  ],
  admissions: [
    { id: 'ADM001', studentName: 'Aarav Sharma', course: 'Science', admissionDate: '2026-06-01', status: 'Confirmed' },
    { id: 'ADM002', studentName: 'Ananya Verma', course: 'Commerce', admissionDate: '2026-06-04', status: 'Pending' }
  ],
  courses: [
    { id: 'CRS001', name: 'Science', duration: '2 Years', fees: 60000, trainer: 'Rohit Singh', status: 'Active' },
    { id: 'CRS002', name: 'Commerce', duration: '2 Years', fees: 52000, trainer: 'Neha Kapoor', status: 'Active' },
    { id: 'CRS003', name: 'Arts', duration: '2 Years', fees: 45000, trainer: 'Arjun Roy', status: 'Inactive' }
  ],
  attendance: [
    { id: 'ATT001', studentId: 'STU001', studentName: 'Aarav Sharma', date: '2026-06-20', status: 'Present' },
    { id: 'ATT002', studentId: 'STU002', studentName: 'Ananya Verma', date: '2026-06-20', status: 'Absent' },
    { id: 'ATT003', studentId: 'STU003', studentName: 'Kabir Mehta', date: '2026-06-20', status: 'Leave' }
  ],
  fees: [
    { id: 'FEE001', studentName: 'Aarav Sharma', amount: 25000, dueDate: '2026-06-10', status: 'Paid', date: '2026-06-06' },
    { id: 'FEE002', studentName: 'Ananya Verma', amount: 15000, dueDate: '2026-06-12', status: 'Pending', date: '2026-06-08' }
  ],
  exams: [
    { id: 'EXM001', examName: 'Mid Term', subject: 'Physics', date: '2026-07-12', marks: 88, grade: 'A', studentName: 'Aarav Sharma' },
    { id: 'EXM002', examName: 'Mid Term', subject: 'Accounts', date: '2026-07-12', marks: 74, grade: 'B', studentName: 'Ananya Verma' }
  ],
  library: [
    { id: 'BK001', title: 'Physics Fundamentals', category: 'Science', author: 'A. Brown', status: 'Issued', issuedTo: 'Aarav Sharma' },
    { id: 'BK002', title: 'Business Studies', category: 'Commerce', author: 'J. Hall', status: 'Available', issuedTo: '' }
  ],
  transport: [
    { id: 'TR001', vehicle: 'Bus 01', driver: 'Suresh Kumar', route: 'North Route', studentsAssigned: 32, status: 'Active' },
    { id: 'TR002', vehicle: 'Van 04', driver: 'Imran Ali', route: 'East Route', studentsAssigned: 18, status: 'Maintenance' }
  ],
  hostel: [
    { id: 'HST001', room: 'A-101', studentName: 'Kabir Mehta', beds: 2, availability: 'Occupied' },
    { id: 'HST002', room: 'B-203', studentName: '', beds: 3, availability: 'Available' }
  ],
  notices: [
    { id: 'NOT001', title: 'Holiday Notice', description: 'Institute will remain closed on Monday.', date: '2026-06-22' },
    { id: 'NOT002', title: 'Fee Deadline', description: 'Submit pending fees before 30th June.', date: '2026-06-24' }
  ],
  events: [
    { id: 'EVT001', title: 'Science Exhibition', date: '2026-07-05', location: 'Main Hall', status: 'Upcoming' },
    { id: 'EVT002', title: 'Annual Sports Day', date: '2026-07-18', location: 'Sports Ground', status: 'Upcoming' }
  ],
  reports: [],
  settings: {
    instituteName: 'International Academy',
    email: 'admin@arenaerp.com',
    phone: '+91 90000 00000',
    address: 'Bangalore, India',
    theme: 'light',
    notifications: true,
    logo: ''
  },
  profile: {
    name: 'Admin User',
    email: 'admin@erp.com',
    role: 'Super Admin',
    phone: '+91 99999 99999',
    password: 'admin123'
  },
  activities: [
    { id: 'ACT001', message: 'New student Aarav Sharma admitted', time: '2 hours ago' },
    { id: 'ACT002', message: 'Fee payment received from Aarav Sharma', time: '5 hours ago' },
    { id: 'ACT003', message: 'Notice posted: Fee Deadline', time: '1 day ago' }
  ],
  notifications: [
    { id: 'NF001', title: '3 pending fee payments', type: 'warning' },
    { id: 'NF002', title: 'Science Exhibition in 9 days', type: 'info' }
  ]
};

export const defaultCredentials = {
  email: 'admin@erp.com',
  password: 'admin123'
};
