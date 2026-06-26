import { FiArrowDown, FiArrowUp, FiEdit2, FiEye, FiGrid, FiList, FiTrash2 } from 'react-icons/fi';
import EmptyState from './EmptyState';
import LoadingSkeleton from './LoadingSkeleton';

const DataTable = ({
  columns,
  data,
  loading,
  sortConfig,
  onSort,
  onView,
  onEdit,
  onDelete,
  cardRenderer,
  viewMode,
  setViewMode,
}) => {
  if (loading) return <LoadingSkeleton rows={6} />;
  if (!data.length) return <EmptyState />;

  return (
    <div className="space-y-4">
      <div className="flex justify-end gap-2">
        <button className={`btn-secondary ${viewMode === 'table' ? 'ring-2 ring-brand-500' : ''}`} onClick={() => setViewMode('table')}><FiList /></button>
        <button className={`btn-secondary ${viewMode === 'cards' ? 'ring-2 ring-brand-500' : ''}`} onClick={() => setViewMode('cards')}><FiGrid /></button>
      </div>

      {viewMode === 'cards' ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {data.map(cardRenderer)}
        </div>
      ) : (
        <div className="glass overflow-hidden rounded-3xl">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-slate-50/80 dark:bg-slate-900/80">
                <tr>
                  {columns.map((column) => (
                    <th key={column.key} className="table-head">
                      <button className="inline-flex items-center gap-1" onClick={() => onSort(column.key)}>
                        {column.label}
                        {sortConfig.key === column.key ? (sortConfig.direction === 'asc' ? <FiArrowUp size={14} /> : <FiArrowDown size={14} />) : null}
                      </button>
                    </th>
                  ))}
                  <th className="table-head">Actions</th>
                </tr>
              </thead>
              <tbody>
                {data.map((row) => (
                  <tr key={row.id} className="border-t border-slate-200/70 dark:border-slate-800 hover:bg-slate-50/80 dark:hover:bg-slate-900/60">
                    {columns.map((column) => (
                      <td key={column.key} className="table-cell">{column.render ? column.render(row) : row[column.key]}</td>
                    ))}
                    <td className="table-cell">
                      <div className="flex gap-2">
                        <button className="btn-secondary" onClick={() => onView(row)}><FiEye size={14} /></button>
                        <button className="btn-secondary" onClick={() => onEdit(row)}><FiEdit2 size={14} /></button>
                        <button className="btn-danger px-3 py-2" onClick={() => onDelete(row)}><FiTrash2 size={14} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataTable;
