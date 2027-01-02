import { useState } from 'react';
import StatusBadge from './StatusBadge';
import {
  CATEGORY_BADGE_CLASS,
  DANGER_BUTTON_CLASS,
  PRIMARY_BUTTON_CLASS,
  SECONDARY_BUTTON_CLASS,
  TEXT_INPUT_CLASS,
} from '../utils/uiClasses';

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
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between gap-2">
          <span className={CATEGORY_BADGE_CLASS}>{category}</span>
          <StatusBadge isAvailable={isAvailable} label={status} />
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
                className={TEXT_INPUT_CLASS}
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
          <div className="mt-6 flex gap-3">
            {isAvailable ? (
              <button
                type="button"
                onClick={() => setIsBooking(true)}
                className={`${PRIMARY_BUTTON_CLASS} flex-1`}
              >
                Book Slot
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onCancel(id)}
                className={`${DANGER_BUTTON_CLASS} flex-1`}
              >
                Cancel Booking
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              className={SECONDARY_BUTTON_CLASS}
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
