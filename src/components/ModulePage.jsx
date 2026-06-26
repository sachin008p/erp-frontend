import { useMemo, useState } from 'react';
import { useApp } from '../context/AppContext';
import { paginate, sortByKey } from '../utils/helpers';
import PageHeader from './PageHeader';
import DataTable from './DataTable';
import Pagination from './Pagination';
import FormModal from './FormModal';
import ConfirmationModal from './ConfirmationModal';
import DetailDrawer from './DetailDrawer';

const ModulePage = ({
  title,
  subtitle,
  moduleKey,
  prefix,
  columns,
  formFields,
  initialForm,
  filterOptions = [],
  filterKey,
  cardRenderer,
  validate,
}) => {
  const { data, crud, loading } = useApp();
  const items = data[moduleKey] || [];
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [page, setPage] = useState(1);
  const [sortConfig, setSortConfig] = useState({ key: columns[0]?.key || 'id', direction: 'asc' });
  const [viewMode, setViewMode] = useState('table');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [deleteRecord, setDeleteRecord] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});

  const processed = useMemo(() => {
    let result = items.filter((item) => Object.values(item).some((value) => String(value).toLowerCase().includes(search.toLowerCase())));
    if (filterKey && filter !== 'All') result = result.filter((item) => item[filterKey] === filter);
    return sortByKey(result, sortConfig.key, sortConfig.direction);
  }, [items, search, filter, filterKey, sortConfig]);

  const perPage = 6;
  const totalPages = Math.ceil(processed.length / perPage) || 1;
  const paginated = paginate(processed, page, perPage);

  const onSort = (key) => {
    setSortConfig((prev) => ({ key, direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc' }));
  };

  const resetForm = () => {
    setForm(initialForm);
    setErrors({});
    setEditingRecord(null);
  };

  const openAdd = () => {
    resetForm();
    setIsFormOpen(true);
  };

  const openEdit = (record) => {
    setEditingRecord(record);
    setForm(record);
    setErrors({});
    setIsFormOpen(true);
  };

  const submit = async (e) => {
    e.preventDefault();
    const validation = validate ? validate(form) : {};
    setErrors(validation);
    if (Object.keys(validation).length) return;
    if (editingRecord) {
      await crud.updateRecord(moduleKey, editingRecord.id, form);
    } else {
      await crud.addRecord(moduleKey, form, prefix);
    }
    setIsFormOpen(false);
    resetForm();
  };

  return (
    <div>
      <PageHeader
        title={title}
        subtitle={subtitle}
        search={search}
        setSearch={setSearch}
        onAdd={openAdd}
        extra={filterOptions.length ? (
          <select value={filter} onChange={(e) => setFilter(e.target.value)} className="input sm:w-44">
            <option>All</option>
            {filterOptions.map((option) => <option key={option} value={option}>{option}</option>)}
          </select>
        ) : null}
      />

      <DataTable
        columns={columns}
        data={paginated}
        loading={loading}
        sortConfig={sortConfig}
        onSort={onSort}
        onView={setSelectedRecord}
        onEdit={openEdit}
        onDelete={setDeleteRecord}
        cardRenderer={(item) => cardRenderer(item, setSelectedRecord, openEdit, setDeleteRecord)}
        viewMode={viewMode}
        setViewMode={setViewMode}
      />

      <Pagination page={page} totalPages={totalPages} onChange={setPage} />

      <FormModal isOpen={isFormOpen} title={editingRecord ? `Edit ${title}` : `Add ${title}`} onClose={() => setIsFormOpen(false)}>
        <form onSubmit={submit} className="grid gap-4 md:grid-cols-2">
          {formFields.map((field) => (
            <div key={field.name} className={field.full ? 'md:col-span-2' : ''}>
              <label className="mb-1 block text-sm font-medium">{field.label}</label>
              {field.type === 'select' ? (
                <select className="input" value={form[field.name] || ''} onChange={(e) => setForm({ ...form, [field.name]: e.target.value })}>
                  <option value="">Select</option>
                  {field.options.map((option) => <option key={option} value={option}>{option}</option>)}
                </select>
              ) : (
                <input className="input" type={field.type || 'text'} value={form[field.name] || ''} onChange={(e) => setForm({ ...form, [field.name]: e.target.value })} />
              )}
              {errors[field.name] && <p className="mt-1 text-xs text-rose-500">{errors[field.name]}</p>}
            </div>
          ))}
          <div className="md:col-span-2 flex justify-end gap-3 pt-2">
            <button type="button" className="btn-secondary" onClick={() => setIsFormOpen(false)}>Cancel</button>
            <button type="submit" className="btn-primary">{editingRecord ? 'Update' : 'Save'}</button>
          </div>
        </form>
      </FormModal>

      <ConfirmationModal
        isOpen={!!deleteRecord}
        title="Delete Record"
        description="Are you sure you want to delete this record? This action cannot be undone."
        onClose={() => setDeleteRecord(null)}
        onConfirm={async () => {
          await crud.deleteRecord(moduleKey, deleteRecord.id);
          setDeleteRecord(null);
        }}
      />

      <DetailDrawer isOpen={!!selectedRecord} title={title} record={selectedRecord} onClose={() => setSelectedRecord(null)} />
    </div>
  );
};

export default ModulePage;
