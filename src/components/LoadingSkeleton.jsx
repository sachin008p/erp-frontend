const LoadingSkeleton = ({ rows = 5 }) => (
  <div className="space-y-3 animate-pulse">
    {Array.from({ length: rows }).map((_, index) => (
      <div key={index} className="h-14 rounded-2xl bg-slate-200 dark:bg-slate-800" />
    ))}
  </div>
);

export default LoadingSkeleton;
