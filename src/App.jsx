import { useState } from 'react';
import Header from './components/Header';
import SlotDetailsModal from './components/SlotDetailsModal';
import SlotList from './components/SlotList';
import { CATEGORIES, INITIAL_SLOTS } from './data/sampleSlots';

export default function App() {
  const [slots, setSlots] = useState(INITIAL_SLOTS);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSlot, setSelectedSlot] = useState(null);

  function handleBookSlot(slotId, bookerName) {
    setSlots((prevSlots) =>
      prevSlots.map((slot) =>
        slot.id === slotId
          ? { ...slot, status: 'Booked', bookedBy: bookerName.trim() }
          : slot
      )
    );
  }

  const handleCancelSlot = (slotId) => {
    setSlots((prevSlots) =>
      prevSlots.map((slot) =>
        slot.id === slotId
          ? { ...slot, status: 'Available', bookedBy: '' }
          : slot
      )
    );
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredSlots = slots.filter(({ category,time, title }) => {
    const matchesCategory =
      selectedCategory === 'All' || category === selectedCategory;
    const matchesSearch = title.toLowerCase().includes(normalizedQuery) || time.toLowerCase().includes(normalizedQuery);

    return matchesCategory && matchesSearch;
  });

  const activeSlot = selectedSlot
    ? slots.find((slot) => slot.id === selectedSlot.id) ?? null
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
          onBookSlot={handleBookSlot}
          onCancelSlot={handleCancelSlot}
          onViewDetails={setSelectedSlot}
        />
      </main>

      <SlotDetailsModal
        key={activeSlot?.id}
        slot={activeSlot}
        onClose={() => setSelectedSlot(null)}
        onBook={handleBookSlot}
        onCancel={handleCancelSlot}
      />
    </div>
  );
}
