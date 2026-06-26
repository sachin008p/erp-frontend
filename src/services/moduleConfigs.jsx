import React from 'react';
import { formatCurrency, formatDate } from '../utils/helpers';

const validateRequired = (fields, form) => {
  const errors = {};
  fields.forEach((field) => {
    if (!String(form[field] ?? '').trim()) errors[field] = 'This field is required';
  });
  return errors;
};

const card = (titleKey, subtitleKeys = []) => (item, onView, onEdit, onDelete) => (
  <div key={item.id} className="glass rounded-3xl p-5">
    <div className="flex items-start justify-between gap-3">
      <div>
        <h3 className="text-lg font-bold">{item[titleKey] || item.id}</h3>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{subtitleKeys.map((key) => item[key]).filter(Boolean).join(' • ')}</p>
      </div>
      <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">{item.id}</span>
    </div>
    <div className="mt-4 grid gap-2 text-sm text-slate-600 dark:text-slate-300">
      {Object.entries(item).slice(1, 5).map(([key, value]) => <p key={key}><span className="font-medium capitalize">{key}:</span> {String(value || '-')}</p>)}
    </div>
    <div className="mt-5 flex gap-2">
      <button className="btn-secondary" onClick={() => onView(item)}>View</button>
      <button className="btn-primary" onClick={() => onEdit(item)}>Edit</button>
      <button className="btn-danger" onClick={() => onDelete(item)}>Delete</button>
    </div>
  </div>
);

export const moduleConfigs = {
  students: {
    title: 'Students', subtitle: 'Manage student profiles, enrollment details, and records.', prefix: 'STU', filterKey: 'className', filterOptions: ['9', '10', '11', '12'], initialForm: { photo: '', name: '', gender: '', dob: '', className: '', section: '', rollNumber: '', phone: '', parentName: '', address: '', status: 'Active' },
    formFields: [
      { name: 'photo', label: 'Photo URL' }, { name: 'name', label: 'Name' }, { name: 'gender', label: 'Gender', type: 'select', options: ['Male', 'Female', 'Other'] }, { name: 'dob', label: 'DOB', type: 'date' }, { name: 'className', label: 'Class', type: 'select', options: ['9', '10', '11', '12'] }, { name: 'section', label: 'Section', type: 'select', options: ['A', 'B', 'C'] }, { name: 'rollNumber', label: 'Roll Number' }, { name: 'phone', label: 'Phone' }, { name: 'parentName', label: 'Parent Name' }, { name: 'address', label: 'Address', full: true }, { name: 'status', label: 'Status', type: 'select', options: ['Active', 'Inactive'] }
    ],
    columns: [
      { key: 'id', label: 'Student ID' }, { key: 'name', label: 'Name' }, { key: 'className', label: 'Class' }, { key: 'section', label: 'Section' }, { key: 'phone', label: 'Phone' }, { key: 'status', label: 'Status' }
    ],
    cardRenderer: card('name', ['className', 'section', 'status']),
    validate: (form) => validateRequired(['name', 'gender', 'className', 'section', 'phone', 'parentName', 'status'], form)
  },
  staff: {
    title: 'Staff', subtitle: 'Track departments, payroll-related info, and employee records.', prefix: 'EMP', filterKey: 'department', filterOptions: ['Administration', 'Academics', 'Finance'], initialForm: { name: '', department: '', designation: '', phone: '', email: '', salary: '', joiningDate: '', status: 'Active' },
    formFields: [
      { name: 'name', label: 'Name' }, { name: 'department', label: 'Department', type: 'select', options: ['Administration', 'Academics', 'Finance', 'Operations'] }, { name: 'designation', label: 'Designation' }, { name: 'phone', label: 'Phone' }, { name: 'email', label: 'Email', type: 'email' }, { name: 'salary', label: 'Salary', type: 'number' }, { name: 'joiningDate', label: 'Joining Date', type: 'date' }, { name: 'status', label: 'Status', type: 'select', options: ['Active', 'On Leave', 'Inactive'] }
    ],
    columns: [
      { key: 'id', label: 'Employee ID' }, { key: 'name', label: 'Name' }, { key: 'department', label: 'Department' }, { key: 'designation', label: 'Designation' }, { key: 'salary', label: 'Salary', render: (row) => formatCurrency(row.salary) }, { key: 'status', label: 'Status' }
    ], cardRenderer: card('name', ['department', 'designation']), validate: (form) => validateRequired(['name', 'department', 'designation', 'phone', 'email', 'salary'], form)
  },
  admissions: {
    title: 'Admissions', subtitle: 'Handle admission pipelines and application records.', prefix: 'ADM', filterKey: 'status', filterOptions: ['Pending', 'Confirmed', 'Rejected'], initialForm: { studentName: '', course: '', admissionDate: '', status: 'Pending' },
    formFields: [ { name: 'studentName', label: 'Student Name' }, { name: 'course', label: 'Course' }, { name: 'admissionDate', label: 'Admission Date', type: 'date' }, { name: 'status', label: 'Status', type: 'select', options: ['Pending', 'Confirmed', 'Rejected'] } ],
    columns: [ { key: 'id', label: 'Admission No.' }, { key: 'studentName', label: 'Student Name' }, { key: 'course', label: 'Course' }, { key: 'admissionDate', label: 'Date', render: (row) => formatDate(row.admissionDate) }, { key: 'status', label: 'Status' } ], cardRenderer: card('studentName', ['course', 'status']), validate: (form) => validateRequired(['studentName', 'course', 'admissionDate', 'status'], form)
  },
  courses: {
    title: 'Courses', subtitle: 'Create and maintain course structures and fee details.', prefix: 'CRS', filterKey: 'status', filterOptions: ['Active', 'Inactive'], initialForm: { name: '', duration: '', fees: '', trainer: '', status: 'Active' },
    formFields: [ { name: 'name', label: 'Course Name' }, { name: 'duration', label: 'Duration' }, { name: 'fees', label: 'Fees', type: 'number' }, { name: 'trainer', label: 'Trainer' }, { name: 'status', label: 'Status', type: 'select', options: ['Active', 'Inactive'] } ],
    columns: [ { key: 'id', label: 'Course ID' }, { key: 'name', label: 'Course' }, { key: 'duration', label: 'Duration' }, { key: 'fees', label: 'Fees', render: (row) => formatCurrency(row.fees) }, { key: 'trainer', label: 'Trainer' }, { key: 'status', label: 'Status' } ], cardRenderer: card('name', ['duration', 'trainer']), validate: (form) => validateRequired(['name', 'duration', 'fees', 'trainer'], form)
  },
  attendance: {
    title: 'Attendance', subtitle: 'Mark present, absent, and leave with summary-ready records.', prefix: 'ATT', filterKey: 'status', filterOptions: ['Present', 'Absent', 'Leave'], initialForm: { studentId: '', studentName: '', date: '', status: 'Present' },
    formFields: [ { name: 'studentId', label: 'Student ID' }, { name: 'studentName', label: 'Student Name' }, { name: 'date', label: 'Date', type: 'date' }, { name: 'status', label: 'Status', type: 'select', options: ['Present', 'Absent', 'Leave'] } ],
    columns: [ { key: 'id', label: 'Attendance ID' }, { key: 'studentId', label: 'Student ID' }, { key: 'studentName', label: 'Name' }, { key: 'date', label: 'Date', render: (row) => formatDate(row.date) }, { key: 'status', label: 'Status' } ], cardRenderer: card('studentName', ['date', 'status']), validate: (form) => validateRequired(['studentId', 'studentName', 'date', 'status'], form)
  },
  fees: {
    title: 'Fees', subtitle: 'Manage collections, pending payments, receipts, and fee history.', prefix: 'FEE', filterKey: 'status', filterOptions: ['Paid', 'Pending'], initialForm: { studentName: '', amount: '', dueDate: '', status: 'Pending', date: '' },
    formFields: [ { name: 'studentName', label: 'Student Name' }, { name: 'amount', label: 'Amount', type: 'number' }, { name: 'dueDate', label: 'Due Date', type: 'date' }, { name: 'date', label: 'Payment Date', type: 'date' }, { name: 'status', label: 'Status', type: 'select', options: ['Paid', 'Pending'] } ],
    columns: [ { key: 'id', label: 'Fee ID' }, { key: 'studentName', label: 'Student Name' }, { key: 'amount', label: 'Amount', render: (row) => formatCurrency(row.amount) }, { key: 'dueDate', label: 'Due Date', render: (row) => formatDate(row.dueDate) }, { key: 'status', label: 'Status' } ], cardRenderer: card('studentName', ['amount', 'status']), validate: (form) => validateRequired(['studentName', 'amount', 'dueDate', 'status'], form)
  },
  exams: {
    title: 'Examinations', subtitle: 'Control exam schedules, marksheets, grades, and result data.', prefix: 'EXM', filterKey: 'examName', filterOptions: ['Mid Term', 'Final'], initialForm: { examName: '', subject: '', date: '', marks: '', grade: '', studentName: '' },
    formFields: [ { name: 'examName', label: 'Exam Name', type: 'select', options: ['Mid Term', 'Final', 'Unit Test'] }, { name: 'subject', label: 'Subject' }, { name: 'date', label: 'Date', type: 'date' }, { name: 'marks', label: 'Marks', type: 'number' }, { name: 'grade', label: 'Grade' }, { name: 'studentName', label: 'Student Name' } ],
    columns: [ { key: 'id', label: 'Exam ID' }, { key: 'examName', label: 'Exam' }, { key: 'subject', label: 'Subject' }, { key: 'studentName', label: 'Student' }, { key: 'marks', label: 'Marks' }, { key: 'grade', label: 'Grade' } ], cardRenderer: card('studentName', ['examName', 'subject', 'grade']), validate: (form) => validateRequired(['examName', 'subject', 'date', 'marks', 'grade', 'studentName'], form)
  },
  library: {
    title: 'Library', subtitle: 'Monitor books, categories, issue-return status, and assignments.', prefix: 'BK', filterKey: 'status', filterOptions: ['Available', 'Issued'], initialForm: { title: '', category: '', author: '', status: 'Available', issuedTo: '' },
    formFields: [ { name: 'title', label: 'Book Title' }, { name: 'category', label: 'Category' }, { name: 'author', label: 'Author' }, { name: 'status', label: 'Status', type: 'select', options: ['Available', 'Issued'] }, { name: 'issuedTo', label: 'Issued To' } ],
    columns: [ { key: 'id', label: 'Book ID' }, { key: 'title', label: 'Title' }, { key: 'category', label: 'Category' }, { key: 'author', label: 'Author' }, { key: 'status', label: 'Status' } ], cardRenderer: card('title', ['category', 'author']), validate: (form) => validateRequired(['title', 'category', 'author', 'status'], form)
  },
  transport: {
    title: 'Transport', subtitle: 'Manage fleet, routes, drivers, and student allocation.', prefix: 'TR', filterKey: 'status', filterOptions: ['Active', 'Maintenance'], initialForm: { vehicle: '', driver: '', route: '', studentsAssigned: '', status: 'Active' },
    formFields: [ { name: 'vehicle', label: 'Vehicle' }, { name: 'driver', label: 'Driver' }, { name: 'route', label: 'Route' }, { name: 'studentsAssigned', label: 'Students Assigned', type: 'number' }, { name: 'status', label: 'Status', type: 'select', options: ['Active', 'Maintenance'] } ],
    columns: [ { key: 'id', label: 'Transport ID' }, { key: 'vehicle', label: 'Vehicle' }, { key: 'driver', label: 'Driver' }, { key: 'route', label: 'Route' }, { key: 'studentsAssigned', label: 'Students' }, { key: 'status', label: 'Status' } ], cardRenderer: card('vehicle', ['driver', 'route']), validate: (form) => validateRequired(['vehicle', 'driver', 'route', 'studentsAssigned', 'status'], form)
  },
  hostel: {
    title: 'Hostel', subtitle: 'Track rooms, bed capacity, occupants, and availability status.', prefix: 'HST', filterKey: 'availability', filterOptions: ['Available', 'Occupied'], initialForm: { room: '', studentName: '', beds: '', availability: 'Available' },
    formFields: [ { name: 'room', label: 'Room' }, { name: 'studentName', label: 'Student Name' }, { name: 'beds', label: 'Beds', type: 'number' }, { name: 'availability', label: 'Availability', type: 'select', options: ['Available', 'Occupied'] } ],
    columns: [ { key: 'id', label: 'Hostel ID' }, { key: 'room', label: 'Room' }, { key: 'studentName', label: 'Student' }, { key: 'beds', label: 'Beds' }, { key: 'availability', label: 'Availability' } ], cardRenderer: card('room', ['studentName', 'availability']), validate: (form) => validateRequired(['room', 'beds', 'availability'], form)
  },
  notices: {
    title: 'Notice Board', subtitle: 'Publish notices, alerts, and important institutional updates.', prefix: 'NOT', filterKey: 'date', filterOptions: [], initialForm: { title: '', description: '', date: '' },
    formFields: [ { name: 'title', label: 'Title' }, { name: 'description', label: 'Description', full: true }, { name: 'date', label: 'Date', type: 'date' } ],
    columns: [ { key: 'id', label: 'Notice ID' }, { key: 'title', label: 'Title' }, { key: 'description', label: 'Description' }, { key: 'date', label: 'Date', render: (row) => formatDate(row.date) } ], cardRenderer: card('title', ['date']), validate: (form) => validateRequired(['title', 'description', 'date'], form)
  },
  events: {
    title: 'Events', subtitle: 'Plan upcoming events and maintain event schedules and locations.', prefix: 'EVT', filterKey: 'status', filterOptions: ['Upcoming', 'Completed'], initialForm: { title: '', date: '', location: '', status: 'Upcoming' },
    formFields: [ { name: 'title', label: 'Title' }, { name: 'date', label: 'Date', type: 'date' }, { name: 'location', label: 'Location' }, { name: 'status', label: 'Status', type: 'select', options: ['Upcoming', 'Completed'] } ],
    columns: [ { key: 'id', label: 'Event ID' }, { key: 'title', label: 'Title' }, { key: 'date', label: 'Date', render: (row) => formatDate(row.date) }, { key: 'location', label: 'Location' }, { key: 'status', label: 'Status' } ], cardRenderer: card('title', ['date', 'location']), validate: (form) => validateRequired(['title', 'date', 'location', 'status'], form)
  },
};
