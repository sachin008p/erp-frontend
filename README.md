ERP Management System Frontend
A production-style ERP Management System Frontend built with React.js (Vite) and Tailwind CSS.

This project is a complete frontend-only SaaS-style ERP dashboard with authentication, protected routing, reusable CRUD modules, charts, responsive UI, dark mode, and LocalStorage-based persistence.

Tech Stack
React.js
Vite
React Router DOM
Tailwind CSS
React Icons
Recharts
Framer Motion
Context API
LocalStorage
Dummy JSON Data
Features
Authentication
Login page
Forgot password page
Dummy credential validation
Protected routes
Session persistence using LocalStorage
Logout functionality
Dashboard
Total Students
Total Staff
Total Courses
Total Revenue
Attendance Percentage
Latest Admissions
Recent Activities
Notifications
Calendar UI
Revenue Chart
Attendance Chart
Modules
Dashboard
Students
Staff
Admissions
Courses
Attendance
Fees
Examinations
Library
Transport
Hostel
Notice Board
Events
Reports
Settings
Profile
Common Module Features
Search
Filter
Sorting
Pagination
Add Record
Edit Record
Delete Record
View Details
Confirmation Modal
Responsive Table
Cards View
Empty State
Loading Skeleton
Toast Notifications
UI/UX
Professional ERP layout
Blue + Indigo theme
Glassmorphism cards
Rounded corners
Sticky header
Sidebar navigation
Dark mode toggle
Responsive design
Smooth interactions
Charts and KPI cards
Demo Credentials
Use these credentials to log in:

Email: admin@erp.com
Password: admin123
Project Structure
Bash

src/
  assets/
  components/
  context/
  data/
  hooks/
  layouts/
  pages/
  services/
  utils/
  App.jsx
  main.jsx
Installation
Bash

npm install
Run Development Server
Bash

npm run dev
Build for Production
Bash

npm run build
Preview Production Build
Bash

npm run preview
Local Persistence
All data is stored in LocalStorage, including:

authentication session
student records
staff records
admissions
attendance
fees
settings
profile updates
theme preference
Notes
This is a frontend-only project.
No backend is used.
No API calls are used.
No Firebase is used.
All CRUD operations are handled using React state, Context API, and LocalStorage.
Current Workspace Path
Bash

/home/user/erp-frontend
Optional Improvements
You can further enhance this project with:

CSV/PDF export functionality
advanced analytics widgets
richer receipt templates
file upload to base64 for profile/logo/student images
multi-role UI permissions
better calendar interactions
lazy loading and route-based code splitting
License
This project is for demo, educational, and frontend showcase purposes.
