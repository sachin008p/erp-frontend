import { FiInbox } from 'react-icons/fi';

const EmptyState = ({ title = 'No records found', description = 'Try adding a new record or adjusting filters.' }) => (
  <div className="glass rounded-3xl p-10 text-center">
    <FiInbox className="mx-auto mb-4 text-slate-400" size={38} />
    <h3 className="text-lg font-semibold">{title}</h3>
    <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{description}</p>
  </div>
);

export default EmptyState;
