import { motion } from 'framer-motion';

const StatCard = ({ title, value, icon, subtext }) => (
  <motion.div whileHover={{ y: -4 }} className="glass rounded-3xl p-5">
    <div className="flex items-start justify-between gap-4">
      <div>
        <p className="card-title">{title}</p>
        <h3 className="mt-2 text-2xl font-bold">{value}</h3>
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{subtext}</p>
      </div>
      <div className="rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 p-3 text-white shadow-lg shadow-indigo-500/20">
        {icon}
      </div>
    </div>
  </motion.div>
);

export default StatCard;
