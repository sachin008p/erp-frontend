import { useMemo, useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { FiBell, FiBook, FiCalendar, FiClipboard, FiCreditCard, FiFileText, FiGrid, FiHome, FiLogOut, FiMenu, FiMoon, FiSettings, FiSun, FiTruck, FiUser, FiUsers, FiX } from 'react-icons/fi';
import { MdOutlineBedroomParent, MdOutlineEventAvailable } from 'react-icons/md';
import { FaChalkboardTeacher, FaUserGraduate } from 'react-icons/fa';
import { useApp } from '../context/AppContext';
import Toast from '../components/Toast';

const AppLayout = () => {
  const { data, logout, theme, setTheme } = useApp();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const menu = useMemo(() => [
    { label: 'Dashboard', path: '/', icon: FiHome },
    { label: 'Students', path: '/students', icon: FaUserGraduate },
    { label: 'Staff', path: '/staff', icon: FaChalkboardTeacher },
    { label: 'Admissions', path: '/admissions', icon: FiClipboard },
    { label: 'Courses', path: '/courses', icon: FiBook },
    { label: 'Attendance', path: '/attendance', icon: FiCalendar },
    { label: 'Fees', path: '/fees', icon: FiCreditCard },
    { label: 'Examinations', path: '/examinations', icon: FiFileText },
    { label: 'Library', path: '/library', icon: FiBook },
    { label: 'Transport', path: '/transport', icon: FiTruck },
    { label: 'Hostel', path: '/hostel', icon: MdOutlineBedroomParent },
    { label: 'Notice Board', path: '/notice-board', icon: FiBell },
    { label: 'Events', path: '/events', icon: MdOutlineEventAvailable },
    { label: 'Reports', path: '/reports', icon: FiGrid },
    { label: 'Settings', path: '/settings', icon: FiSettings },
    { label: 'Profile', path: '/profile', icon: FiUser },
  ], []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900">
      <div className="flex">
        <aside className={`fixed inset-y-0 left-0 z-40 w-72 transform border-r border-white/20 bg-slate-950/95 p-5 text-white transition-transform lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="mb-8 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-blue-300">ERP Suite</p>
              <h2 className="text-xl font-bold">{data.settings.instituteName}</h2>
            </div>
            <button className="lg:hidden" onClick={() => setOpen(false)}><FiX size={22} /></button>
          </div>
          <nav className="space-y-2 overflow-y-auto pb-10">
            {menu.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink key={item.path} to={item.path} onClick={() => setOpen(false)} className={({ isActive }) => `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition ${isActive ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg' : 'text-slate-300 hover:bg-white/10 hover:text-white'}`}>
                  <Icon size={18} /> {item.label}
                </NavLink>
              );
            })}
            <button onClick={handleLogout} className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-slate-300 transition hover:bg-rose-600 hover:text-white">
              <FiLogOut size={18} /> Logout
            </button>
          </nav>
        </aside>

        <div className="flex-1 lg:ml-72">
          <header className="sticky top-0 z-30 border-b border-white/20 bg-white/60 px-4 py-4 backdrop-blur-xl dark:bg-slate-950/70 lg:px-8">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button className="btn-secondary lg:hidden" onClick={() => setOpen(true)}><FiMenu /></button>
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Workspace</p>
                  <h1 className="text-lg font-semibold capitalize">{location.pathname === '/' ? 'dashboard' : location.pathname.replace('/', '').replace('-', ' ')}</h1>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button className="btn-secondary" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
                  {theme === 'dark' ? <FiSun /> : <FiMoon />}
                </button>
                <div className="glass hidden rounded-2xl px-4 py-2 sm:flex sm:items-center sm:gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white">
                    {data.profile.name?.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{data.profile.name}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{data.profile.role}</p>
                  </div>
                </div>
              </div>
            </div>
          </header>

          <main className="p-4 lg:p-8">
            <Outlet />
          </main>
        </div>
      </div>
      <Toast />
    </div>
  );
};

export default AppLayout;
