import { useState } from 'react';
import StatusBadge from './StatusBadge';
import {
  CATEGORY_BADGE_CLASS,
  DANGER_BUTTON_CLASS,
  PRIMARY_BUTTON_CLASS,
  SECONDARY_BUTTON_CLASS,
  SUBTLE_BUTTON_CLASS,
  TEXT_INPUT_CLASS,
} from '../utils/uiClasses';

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

  function handleViewDetails() {
    handleCancelForm();
    onViewDetails(id);
  }

  return (
    <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div>
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className={CATEGORY_BADGE_CLASS}>{category}</span>
          <StatusBadge isAvailable={isAvailable} label={status} />
        </div>

        <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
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
                className={TEXT_INPUT_CLASS}
              />
              {error && (
                <p className="text-xs font-medium text-red-600" role="alert">
                  {error}
                </p>
              )}
              <div className="flex gap-2">
                <button
                  type="submit"
                  className={`${PRIMARY_BUTTON_CLASS} flex-1`}
                >
                  Confirm Booking
                </button>
                <button
                  type="button"
                  onClick={handleCancelForm}
                  className={SECONDARY_BUTTON_CLASS}
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <button
              type="button"
              onClick={() => setIsBooking(true)}
              className={`${PRIMARY_BUTTON_CLASS} w-full`}
            >
              Book Slot
            </button>
          )
        ) : (
          <button
            type="button"
            onClick={() => onCancel(id)}
            className={`${DANGER_BUTTON_CLASS} w-full`}
          >
            Cancel Booking
          </button>
        )}

        <button
          type="button"
          onClick={handleViewDetails}
          className={`${SUBTLE_BUTTON_CLASS} w-full`}
        >
          View Details
        </button>
      </div>
    </article>
  );
}
