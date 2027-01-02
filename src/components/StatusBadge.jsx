export default function StatusBadge({ isAvailable, label, size = 'sm' }) {
  const paddingClass = size === 'md' ? 'px-3 py-1' : 'px-2.5 py-0.5';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full text-xs font-semibold ${paddingClass} ${
        isAvailable
          ? 'bg-emerald-50 text-emerald-700'
          : 'bg-slate-100 text-slate-600'
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          isAvailable ? 'bg-emerald-500' : 'bg-slate-400'
        }`}
      />
      {label}
    </span>
  );
}
