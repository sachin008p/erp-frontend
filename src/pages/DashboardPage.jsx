import { FiBookOpen, FiDollarSign, FiTrendingUp, FiUsers, FiUserCheck } from 'react-icons/fi';
import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useApp } from '../context/AppContext';
import StatCard from '../components/StatCard';
import { formatCurrency } from '../utils/helpers';

const DashboardPage = () => {
  const { stats, data } = useApp();

  const revenueData = [
    { month: 'Jan', revenue: 120000 },
    { month: 'Feb', revenue: 180000 },
    { month: 'Mar', revenue: 150000 },
    { month: 'Apr', revenue: 210000 },
    { month: 'May', revenue: 195000 },
    { month: 'Jun', revenue: stats.totalRevenue || 170000 },
  ];

  const attendanceData = [
    { week: 'W1', present: 82 },
    { week: 'W2', present: 90 },
    { week: 'W3', present: 86 },
    { week: 'W4', present: stats.attendanceRate },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-title">Dashboard Overview</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Track students, staff, admissions, finances, and daily operations in one place.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard title="Total Students" value={stats.totalStudents} icon={<FiUsers size={22} />} subtext="Active enrollment overview" />
        <StatCard title="Total Staff" value={stats.totalStaff} icon={<FiUserCheck size={22} />} subtext="Faculty and operations team" />
        <StatCard title="Total Courses" value={stats.totalCourses} icon={<FiBookOpen size={22} />} subtext="Programs currently managed" />
        <StatCard title="Total Revenue" value={formatCurrency(stats.totalRevenue)} icon={<FiDollarSign size={22} />} subtext="Collected fee income" />
        <StatCard title="Attendance" value={`${stats.attendanceRate}%`} icon={<FiTrendingUp size={22} />} subtext="Overall present percentage" />
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="glass rounded-3xl p-5 xl:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-bold">Revenue Trend</h3>
            <span className="text-xs text-slate-500">Last 6 Months</span>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="revenue" stroke="#4f46e5" fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass rounded-3xl p-5">
          <h3 className="mb-4 text-lg font-bold">Calendar</h3>
          <div className="grid grid-cols-7 gap-2 text-center text-sm">
            {['S','M','T','W','T','F','S'].map((d, i) => <div key={i} className="py-2 font-semibold text-slate-500">{d}</div>)}
            {Array.from({ length: 30 }).map((_, i) => (
              <div key={i} className={`rounded-xl py-3 ${i + 1 === 26 ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800'}`}>{i + 1}</div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="glass rounded-3xl p-5 xl:col-span-1">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-bold">Attendance Chart</h3>
            <span className="text-xs text-slate-500">Monthly</span>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis dataKey="week" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="present" fill="#3b82f6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass rounded-3xl p-5">
          <h3 className="mb-4 text-lg font-bold">Latest Admissions</h3>
          <div className="space-y-3">
            {stats.latestAdmissions.map((item) => (
              <div key={item.id} className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/70">
                <p className="font-semibold">{item.studentName}</p>
                <p className="text-sm text-slate-500">{item.course} • {item.status}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass rounded-3xl p-5">
            <h3 className="mb-4 text-lg font-bold">Recent Activities</h3>
            <div className="space-y-3">
              {stats.recentActivities.map((item) => (
                <div key={item.id} className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-sm font-medium">{item.message}</p>
                  <p className="mt-1 text-xs text-slate-500">{item.time}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="glass rounded-3xl p-5">
            <h3 className="mb-4 text-lg font-bold">Notifications</h3>
            <div className="space-y-3">
              {stats.notifications.map((item) => (
                <div key={item.id} className="rounded-2xl border border-slate-200 bg-white/70 p-4 dark:border-slate-800 dark:bg-slate-800/70">
                  <p className="text-sm font-medium">{item.title}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="glass rounded-3xl p-5">
        <h3 className="mb-4 text-lg font-bold">Quick Snapshot</h3>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/70">
            <p className="text-sm text-slate-500">Books in Library</p>
            <h4 className="mt-2 text-2xl font-bold">{data.library.length}</h4>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/70">
            <p className="text-sm text-slate-500">Upcoming Events</p>
            <h4 className="mt-2 text-2xl font-bold">{data.events.length}</h4>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/70">
            <p className="text-sm text-slate-500">Active Vehicles</p>
            <h4 className="mt-2 text-2xl font-bold">{data.transport.filter((x) => x.status === 'Active').length}</h4>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/70">
            <p className="text-sm text-slate-500">Available Rooms</p>
            <h4 className="mt-2 text-2xl font-bold">{data.hostel.filter((x) => x.availability === 'Available').length}</h4>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
