import SlotCard from './SlotCard';

export default function SlotList({
  slots,
  onBookSlot,
  onCancelSlot,
  onViewDetails,
}) {
  const availableCount = slots.filter(
    ({ status }) => status === 'Available'
  ).length;

  return (
    <section aria-label="Time slots">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-slate-900">
          Available Slots
        </h2>

        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
            availableCount > 0
              ? 'bg-emerald-50 text-emerald-700'
              : 'bg-slate-100 text-slate-600'
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              availableCount > 0 ? 'bg-emerald-500' : 'bg-slate-400'
            }`}
          />
          {availableCount} Available
        </span>
      </div>

      {slots.length === 0 ? (
        <p className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
          No slots match your search.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {slots.map((slot) => (
            <SlotCard
              key={slot.id}
              slot={slot}
              onBook={onBookSlot}
              onCancel={onCancelSlot}
              onViewDetails={onViewDetails}
            />
          ))}
        </div>
      )}
    </section>
  );
}
