import SlotCard from './SlotCard';
import StatusBadge from './StatusBadge';

export default function SlotList({
  slots,
  searchQuery,
  selectedCategory,
  onBookSlot,
  onCancelSlot,
  onViewDetails,
}) {
  const availableCount = slots.filter(
    ({ status }) => status === 'Available'
  ).length;

  const trimmedQuery = searchQuery.trim();
  let emptyMessage = 'No slots available.';

  if (trimmedQuery) {
    emptyMessage = `No slots match "${trimmedQuery}".`;
  } else if (selectedCategory !== 'All') {
    emptyMessage = `No slots found in ${selectedCategory}.`;
  }

  return (
    <section aria-label="Time slots">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-slate-900">
          Available Slots
        </h2>

        <StatusBadge
          isAvailable={availableCount > 0}
          label={`${availableCount} Available`}
          size="md"
        />
      </div>

      {slots.length === 0 ? (
        <p className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
          {emptyMessage}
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
