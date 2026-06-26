import { FiDownload, FiFileText } from 'react-icons/fi';
import { useApp } from '../context/AppContext';
import { formatCurrency } from '../utils/helpers';

const ReportsPage = () => {
  const { data, showToast, stats } = useApp();

  const cards = [
    { title: 'Students Report', value: data.students.length, detail: 'Enrollment insights and status segmentation' },
    { title: 'Attendance Report', value: `${stats.attendanceRate}%`, detail: 'Present / absent / leave analysis' },
    { title: 'Fee Report', value: formatCurrency(stats.totalRevenue), detail: 'Collections, pending dues, and summaries' },
  ];

  return (
    <div>
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="page-title">Reports</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Visual summaries and export-ready dashboard style report cards.</p>
        </div>
        <button className="btn-primary gap-2" onClick={() => showToast('Export started (UI demo only)')}><FiDownload /> Export</button>
      </div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {cards.map((item) => (
          <div key={item.title} className="glass rounded-3xl p-6">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
              <FiFileText size={22} />
            </div>
            <h3 className="text-xl font-bold">{item.title}</h3>
            <p className="mt-2 text-3xl font-extrabold">{item.value}</p>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{item.detail}</p>
            <button className="btn-secondary mt-5">View Full Report</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReportsPage;
