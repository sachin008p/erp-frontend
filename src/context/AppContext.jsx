import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { initialData, defaultCredentials } from '../data/dummyData';
import { storage } from '../utils/storage';
import { generateId, getAttendancePercentage } from '../utils/helpers';

const AppContext = createContext();

const STORAGE_KEYS = {
  data: 'erp_data_v1',
  auth: 'erp_auth_v1',
  theme: 'erp_theme_v1'
};

export const AppProvider = ({ children }) => {
  const [data, setData] = useState(() => storage.get(STORAGE_KEYS.data, initialData));
  const [auth, setAuth] = useState(() => storage.get(STORAGE_KEYS.auth, { isAuthenticated: false, user: null }));
  const [theme, setTheme] = useState(() => storage.get(STORAGE_KEYS.theme, initialData.settings.theme || 'light'));
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    storage.set(STORAGE_KEYS.data, data);
  }, [data]);

  useEffect(() => {
    storage.set(STORAGE_KEYS.auth, auth);
  }, [auth]);

  useEffect(() => {
    storage.set(STORAGE_KEYS.theme, theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const simulate = async (callback) => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 350));
    callback();
    setLoading(false);
  };

  const login = async (email, password) => {
    if (email === defaultCredentials.email && password === defaultCredentials.password) {
      setAuth({ isAuthenticated: true, user: data.profile });
      showToast('Login successful');
      return { success: true };
    }
    showToast('Invalid login credentials', 'error');
    return { success: false, error: 'Invalid credentials' };
  };

  const logout = () => {
    setAuth({ isAuthenticated: false, user: null });
    showToast('Logged out successfully');
  };

  const crud = {
    addRecord: async (module, record, prefix) => simulate(() => {
      setData((prev) => ({
        ...prev,
        [module]: [{ id: generateId(prefix, prev[module]), ...record }, ...prev[module]],
        activities: [{ id: generateId('ACT', prev.activities), message: `${record.name || record.title || record.studentName || 'Record'} added to ${module}`, time: 'Just now' }, ...prev.activities].slice(0, 10)
      }));
      showToast(`${module.slice(0,1).toUpperCase() + module.slice(1)} record added`);
    }),
    updateRecord: async (module, id, updatedRecord) => simulate(() => {
      setData((prev) => ({
        ...prev,
        [module]: prev[module].map((item) => item.id === id ? { ...item, ...updatedRecord } : item)
      }));
      showToast('Record updated');
    }),
    deleteRecord: async (module, id) => simulate(() => {
      setData((prev) => ({
        ...prev,
        [module]: prev[module].filter((item) => item.id !== id)
      }));
      showToast('Record deleted', 'warning');
    }),
  };

  const updateSettings = (payload) => {
    setData((prev) => ({ ...prev, settings: { ...prev.settings, ...payload } }));
    if (payload.theme) setTheme(payload.theme);
    showToast('Settings saved');
  };

  const updateProfile = (payload) => {
    setData((prev) => ({ ...prev, profile: { ...prev.profile, ...payload } }));
    setAuth((prev) => ({ ...prev, user: { ...(prev.user || {}), ...payload } }));
    showToast('Profile updated');
  };

  const stats = useMemo(() => {
    const totalRevenue = data.fees.filter((fee) => fee.status === 'Paid').reduce((sum, fee) => sum + Number(fee.amount || 0), 0);
    const attendanceRate = getAttendancePercentage(data.attendance);
    return {
      totalStudents: data.students.length,
      totalStaff: data.staff.length,
      totalCourses: data.courses.length,
      totalRevenue,
      attendanceRate,
      latestAdmissions: data.admissions.slice(0, 5),
      recentActivities: data.activities.slice(0, 6),
      notifications: data.notifications.slice(0, 6)
    };
  }, [data]);

  return (
    <AppContext.Provider value={{ data, setData, auth, login, logout, crud, toast, showToast, loading, stats, theme, setTheme, updateSettings, updateProfile }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
