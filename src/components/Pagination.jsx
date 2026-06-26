const Pagination = ({ page, totalPages, onChange }) => {
  if (totalPages <= 1) return null;
  return (
    <div className="mt-5 flex items-center justify-between">
      <p className="text-sm text-slate-500 dark:text-slate-400">Page {page} of {totalPages}</p>
      <div className="flex gap-2">
        <button className="btn-secondary" disabled={page === 1} onClick={() => onChange(page - 1)}>Previous</button>
        <button className="btn-secondary" disabled={page === totalPages} onClick={() => onChange(page + 1)}>Next</button>
      </div>
    </div>
  );
};

export default Pagination;
