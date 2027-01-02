import { useState } from 'react';
import Header from './components/Header';
import SlotDetailsModal from './components/SlotDetailsModal';
import SlotList from './components/SlotList';
import { CATEGORIES, INITIAL_SLOTS } from './data/sampleSlots';

export default function App() {
  const [slots, setSlots] = useState(INITIAL_SLOTS);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSlotId, setSelectedSlotId] = useState(null);

  function handleBookSlot(slotId, bookerName) {
    const trimmedName = bookerName.trim();
    if (!trimmedName) return;

    setSlots((prevSlots) =>
      prevSlots.map((slot) =>
        slot.id === slotId
          ? { ...slot, status: 'Booked', bookedBy: trimmedName }
          : slot
      )
    );
  }

  function handleCancelSlot(slotId) {
    setSlots((prevSlots) =>
      prevSlots.map((slot) =>
        slot.id === slotId
          ? { ...slot, status: 'Available', bookedBy: '' }
          : slot
      )
    );
  }

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredSlots = slots.filter(({ category, time, title }) => {
    const matchesCategory =
      selectedCategory === 'All' || category === selectedCategory;
    const matchesSearch =
      title.toLowerCase().includes(normalizedQuery) ||
      time.toLowerCase().includes(normalizedQuery);

    return matchesCategory && matchesSearch;
  });

  const activeSlot =
    selectedSlotId !== null
      ? slots.find((slot) => slot.id === selectedSlotId) ?? null
      : null;

  return (
    <div className="min-h-screen bg-slate-50">
      <Header
        categories={CATEGORIES}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <SlotList
          slots={filteredSlots}
          searchQuery={searchQuery}
          selectedCategory={selectedCategory}
          onBookSlot={handleBookSlot}
          onCancelSlot={handleCancelSlot}
          onViewDetails={setSelectedSlotId}
        />
      </main>

      {activeSlot && (
        <SlotDetailsModal
          key={activeSlot.id}
          slot={activeSlot}
          onClose={() => setSelectedSlotId(null)}
          onBook={handleBookSlot}
          onCancel={handleCancelSlot}
        />
      )}
    </div>
  );
}
