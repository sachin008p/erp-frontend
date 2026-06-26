import { AnimatePresence, motion } from 'framer-motion';

const FormModal = ({ isOpen, title, children, onClose }) => (
  <AnimatePresence>
    {isOpen && (
      <motion.div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/50 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        <div className="flex min-h-full items-center justify-center">
          <motion.div initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} className="glass-strong w-full max-w-3xl rounded-3xl p-6">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-xl font-bold">{title}</h3>
              <button className="btn-secondary" onClick={onClose}>Close</button>
            </div>
            {children}
          </motion.div>
        </div>
      </motion.div>
    )}
  </AnimatePresence>
);

export default FormModal;
