import { AnimatePresence, motion } from 'framer-motion';
import { FiAlertCircle, FiCheckCircle, FiInfo } from 'react-icons/fi';
import { useApp } from '../context/AppContext';

const icons = {
  success: <FiCheckCircle className="text-emerald-500" size={20} />,
  error: <FiAlertCircle className="text-rose-500" size={20} />,
  warning: <FiInfo className="text-amber-500" size={20} />,
};

const Toast = () => {
  const { toast } = useApp();

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="fixed bottom-5 right-5 z-[100]"
        >
          <div className="glass-strong flex items-center gap-3 rounded-2xl px-4 py-3">
            {icons[toast.type || 'success']}
            <p className="text-sm font-medium">{toast.message}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Toast;
