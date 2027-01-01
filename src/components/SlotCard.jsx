import { useState } from 'react';

export default function SlotCard({ slot, onBook, onCancel, onViewDetails }) {
  const { id, title, category, time, status, bookedBy } = slot;
  const isAvailable = status === 'Available';

  const [isBooking, setIsBooking] = useState(false);
  const [bookerName, setBookerName] = useState('');
  const [error, setError] = useState('');

  function handleConfirmBooking(event) {
    event.preventDefault();
    const trimmedName = bookerName.trim();

    if (!trimmedName) {
      setError('Please enter your name.');
      return;
    }

    onBook(id, trimmedName);
    setIsBooking(false);
    setBookerName('');
    setError('');
  }

  function handleCancelForm() {
    setIsBooking(false);
    setBookerName('');
    setError('');
  }

  return (
    <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div>
        <div className="mb-3 flex items-center justify-between gap-2 hover:shadow-md transition-shadow">
          <span className="rounded-md bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700">
            {category}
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
            {status}
          </span>
        </div>

        <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
        <p className="mt-1 text-sm text-slate-600">{time}</p>
        {!isAvailable && bookedBy && (
          <p className="mt-1.5 text-sm font-medium text-slate-700">
            Booked by <span className="text-indigo-700">{bookedBy}</span>
          </p>
        )}
      </div>

      <div className="mt-5 flex flex-col gap-2">
        {isAvailable ? (
          isBooking ? (
            <form onSubmit={handleConfirmBooking} className="space-y-2">
              <input
                type="text"
                value={bookerName}
                onChange={(event) => {
                  setBookerName(event.target.value);
                  if (error) setError('');
                }}
                placeholder="Enter your name"
                aria-label="Booker name"
                autoFocus
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
              />
              {error && (
                <p className="text-xs font-medium text-red-600" role="alert">
                  {error}
                </p>
              )}
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex-1 cursor-pointer rounded-lg bg-indigo-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                >
                  Confirm Booking
                </button>
                <button
                  type="button"
                  onClick={handleCancelForm}
                  className="cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <button
              type="button"
              onClick={() => setIsBooking(true)}
              className="w-full cursor-pointer rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            >
              Book Slot
            </button>
          )
        ) : (
          <button
            type="button"
            onClick={() => onCancel(id)}
            className="w-full cursor-pointer rounded-lg border border-red-300 bg-white px-4 py-2 text-sm font-semibold text-red-600 transition hover:border-red-400 hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
          >
            Cancel Booking
          </button>
        )}

        <button
          type="button"
          onClick={() => onViewDetails(slot)}
          className="w-full cursor-pointer rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2"
        >
          View Details
        </button>
      </div>
    </article>
  );
}
