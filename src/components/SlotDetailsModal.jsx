import { useState } from 'react';

export default function SlotDetailsModal({ slot, onClose, onBook, onCancel }) {
  const [isBooking, setIsBooking] = useState(false);
  const [bookerName, setBookerName] = useState('');
  const [error, setError] = useState('');

  if (!slot) return null;

  const { id, title, category, time, status, bookedBy } = slot;
  const isAvailable = status === 'Available';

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
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="slot-details-title"
    >
      <div
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between gap-2">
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

        <h2
          id="slot-details-title"
          className="text-xl font-semibold text-slate-900"
        >
          {title}
        </h2>

        <dl className="mt-4 space-y-2 rounded-lg bg-slate-50 p-4 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="font-medium text-slate-500">Category</dt>
            <dd className="font-medium text-slate-900">{category}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="font-medium text-slate-500">Time</dt>
            <dd className="font-medium text-slate-900">{time}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="font-medium text-slate-500">Status</dt>
            <dd className="font-medium text-slate-900">{status}</dd>
          </div>
          {!isAvailable && bookedBy && (
            <div className="flex justify-between gap-4">
              <dt className="font-medium text-slate-500">Booked by</dt>
              <dd className="font-medium text-indigo-700">{bookedBy}</dd>
            </div>
          )}
        </dl>

        {isAvailable && isBooking ? (
          <form onSubmit={handleConfirmBooking} className="mt-6 space-y-3">
            <div>
              <label
                htmlFor="modal-booker-name"
                className="mb-1 block text-sm font-medium text-slate-700"
              >
                Your name
              </label>
              <input
                id="modal-booker-name"
                type="text"
                value={bookerName}
                onChange={(event) => {
                  setBookerName(event.target.value);
                  if (error) setError('');
                }}
                placeholder="Enter your name"
                autoFocus
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
              />
              {error && (
                <p className="mt-1 text-xs font-medium text-red-600" role="alert">
                  {error}
                </p>
              )}
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                className="flex-1 cursor-pointer rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
              >
                Confirm Booking
              </button>
              <button
                type="button"
                onClick={handleCancelForm}
                className="cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <div className="mt-6 flex gap-3">
            {isAvailable ? (
              <button
                type="button"
                onClick={() => setIsBooking(true)}
                className="flex-1 cursor-pointer rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
              >
                Book Slot
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onCancel(id)}
                className="flex-1 cursor-pointer rounded-lg border border-red-300 bg-white px-4 py-2 text-sm font-semibold text-red-600 transition hover:border-red-400 hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
              >
                Cancel Booking
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
