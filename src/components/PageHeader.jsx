import { FiPlus, FiSearch } from 'react-icons/fi';

const PageHeader = ({ title, subtitle, search, setSearch, onAdd, addLabel = 'Add Record', extra }) => {
  return (
    <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div>
        <h1 className="page-title">{title}</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        {search !== undefined && (
          <div className="relative">
            <FiSearch className="pointer-events-none absolute left-3 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search..."
              className="input-with-icon h-11 sm:w-72"
            />
          </div>
        )}
        {extra}
        {onAdd && (
          <button className="btn-primary gap-2" onClick={onAdd}>
            <FiPlus /> {addLabel}
          </button>
        )}
      </div>
    </div>
  );
};

export default PageHeader;