export default function SlotCard({ slot, onBook }) {
  const isAvailable = slot.status === 'Available';

  return (
    <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div>
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="rounded-md bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700">
            {slot.category}
          </span>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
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
            {slot.status}
          </span>
        </div>

        <h2 className="text-lg font-semibold text-slate-900">{slot.title}</h2>
        <p className="mt-1 text-sm text-slate-600">{slot.time}</p>
      </div>

      <div className="mt-5">
        {isAvailable ? (
          <button
            type="button"
            onClick={() => onBook(slot.id)}
            className="w-full cursor-pointer rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            Book Slot
          </button>
        ) : (
          <p className="rounded-lg bg-slate-50 px-4 py-2 text-center text-sm font-medium text-slate-400">
            Already Booked
          </p>
        )}
      </div>
    </article>
  );
}
