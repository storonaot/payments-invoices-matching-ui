function Toolbar({ side, onOpenFilters }) {
  return (
    <div className="flex items-center justify-between px-3 py-2 border-b bg-white sticky top-0">
      <div className="text-sm font-medium">{side}</div>
      <div className="flex items-center gap-2 text-xs">
        <button
          onClick={onOpenFilters}
          className="px-2.5 py-1.5 border rounded hover:bg-gray-50"
        >
          Фильтры
        </button>
      </div>
    </div>
  );
}

export { Toolbar };
