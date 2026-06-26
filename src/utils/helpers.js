export const formatCurrency = (value) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(Number(value || 0));

export const formatDate = (value) => value ? new Date(value).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '-';

export const generateId = (prefix, items = []) => {
  const max = items.reduce((acc, item) => {
    const num = Number(String(item.id).replace(/\D/g, ''));
    return Number.isNaN(num) ? acc : Math.max(acc, num);
  }, 0);
  return `${prefix}${String(max + 1).padStart(3, '0')}`;
};

export const paginate = (items, page = 1, perPage = 6) => {
  const start = (page - 1) * perPage;
  return items.slice(start, start + perPage);
};

export const sortByKey = (items, key, direction = 'asc') => {
  return [...items].sort((a, b) => {
    const av = a[key] ?? '';
    const bv = b[key] ?? '';
    if (typeof av === 'number' && typeof bv === 'number') {
      return direction === 'asc' ? av - bv : bv - av;
    }
    return direction === 'asc'
      ? String(av).localeCompare(String(bv))
      : String(bv).localeCompare(String(av));
  });
};

export const getAttendancePercentage = (attendance = []) => {
  if (!attendance.length) return 0;
  const present = attendance.filter((item) => item.status === 'Present').length;
  return Math.round((present / attendance.length) * 100);
};
