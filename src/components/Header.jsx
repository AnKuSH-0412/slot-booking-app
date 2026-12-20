export default function Header({
  categories,
  selectedCategory,
  onSelectCategory,
}) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            SlotSync
          </h1>
          <p className="text-sm text-slate-500">
            Smart Slot &amp; Queue Booking
          </p>
        </div>

        <nav aria-label="Category filter" className="flex flex-wrap gap-2">
          {categories.map((category) => {
            const isActive = category === selectedCategory;

            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => onSelectCategory(category)}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {category}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
