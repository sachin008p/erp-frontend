import { AnimatePresence, motion } from 'framer-motion';

const DetailDrawer = ({ isOpen, title, record, onClose }) => (
  <AnimatePresence>
    {isOpen && record && (
      <motion.div className="fixed inset-0 z-50 bg-slate-950/40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 22 }} className="absolute right-0 top-0 h-full w-full max-w-xl overflow-y-auto glass-strong p-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold">{title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Detailed view</p>
            </div>
            <button className="btn-secondary" onClick={onClose}>Close</button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {Object.entries(record).map(([key, value]) => (
              <div key={key} className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/80">
                <p className="text-xs uppercase tracking-wider text-slate-500">{key}</p>
                <p className="mt-2 break-words text-sm font-medium">{String(value || '-')}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);

export default DetailDrawer;
