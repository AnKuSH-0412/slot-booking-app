import SlotCard from './SlotCard';

export default function SlotList({ slots, onBookSlot, onCancelSlot }) {
  if (slots.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
        No time slots found for this category.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {slots.map((slot) => (
        <SlotCard
          key={slot.id}
          slot={slot}
          onBook={onBookSlot}
          onCancel={onCancelSlot}
        />
      ))}
    </div>
  );
}
