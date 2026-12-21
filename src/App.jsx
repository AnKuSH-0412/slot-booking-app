import { useState } from 'react';
import Header from './components/Header';
import SlotList from './components/SlotList';
import { CATEGORIES, INITIAL_SLOTS } from './data/sampleSlots';

export default function App() {
  const [slots, setSlots] = useState(INITIAL_SLOTS);
  const [selectedCategory, setSelectedCategory] = useState('All');

  function handleBookSlot(slotId) {
    setSlots((prevSlots) =>
      prevSlots.map((slot) =>
        slot.id === slotId ? { ...slot, status: 'Booked' } : slot
      )
    );
  }

  const handleCancelSlot = (slotId) => {
    setSlots((prevSlots) =>
      prevSlots.map((slot) =>
        slot.id === slotId ? { ...slot, status: 'Available' } : slot
      )
    );
  };

  const filteredSlots =
    selectedCategory === 'All'
      ? slots
      : slots.filter((slot) => slot.category === selectedCategory);

  return (
    <div className="min-h-screen bg-slate-50">
      <Header
        categories={CATEGORIES}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <SlotList
          slots={filteredSlots}
          onBookSlot={handleBookSlot}
          onCancelSlot={handleCancelSlot}
        />
      </main>
    </div>
  );
}
