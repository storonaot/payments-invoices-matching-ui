import * as React from "react";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";

/**
 * Самоуправляемая пагинация.
 * Props:
 * - total: общее число записей (number)
 * - initialPageSize?: начальный размер страницы (default 25)
 * - pageSizeOptions?: варианты размеров страницы (default [25,50,100])
 * - windowSize?: сколько страниц показывать (default 3)
 * - resetKey?: при изменении сбрасывает на страницу 1 (например `${sort.key}:${sort.dir}`)
 * - onChange?: ({start,end,page,pageSize,totalPages,total}) => void
 */
export function Pagination({
  total,
  initialPageSize = 25,
  pageSizeOptions = [25, 50, 100],
  windowSize = 3,
  resetKey,
  onChange,
}) {
  const [pageSize, setPageSize] = React.useState(initialPageSize);
  const [page, setPage] = React.useState(1);

  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const show = total > pageSize; // если элементов мало — панель не показываем

  // Сброс на 1-ю страницу при смене resetKey / размера / total
  React.useEffect(() => {
    setPage(1);
  }, [resetKey, pageSize, total]);

  // Держим страницу в допустимых границах
  React.useEffect(() => {
    setPage((p) => Math.min(Math.max(1, p), totalPages));
  }, [totalPages]);

  const start = (page - 1) * pageSize;
  const end = Math.min(start + pageSize, total);

  // Отдаём срез наверх всегда (даже когда панель скрыта)
  React.useEffect(() => {
    onChange?.({ start, end, page, pageSize, totalPages, total });
  }, [start, end, page, pageSize, totalPages, total, onChange]);

  // «скользящее» окно из windowSize страниц
  const pages = React.useMemo(() => {
    const size = Math.min(windowSize, totalPages);
    let first = Math.max(1, page - Math.floor(size / 2));
    if (first + size - 1 > totalPages) first = totalPages - size + 1;
    return Array.from({ length: size }, (_, i) => first + i);
  }, [page, totalPages, windowSize]);

  if (!show) return null;

  return (
    <div className="absolute bottom-0 left-0 right-0 border-t bg-white px-2 py-2 flex items-center justify-between text-xs">
      <div className="flex items-center gap-1">
        <button
          className="h-8 w-8 border rounded disabled:opacity-40 grid place-items-center"
          onClick={() => setPage(1)}
          disabled={page === 1}
          aria-label="Первая страница"
        >
          <ChevronsLeft className="h-4 w-4" />
        </button>
        <button
          className="h-8 w-8 border rounded disabled:opacity-40 grid place-items-center"
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
          aria-label="Предыдущая страница"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-1 px-2">
          {pages.map((n) => (
            <button
              key={n}
              onClick={() => setPage(n)}
              aria-current={n === page ? "page" : undefined}
              className={`h-8 min-w-8 px-2 border rounded ${
                n === page
                  ? "bg-gray-900 text-white border-gray-900"
                  : "hover:bg-gray-50"
              }`}
            >
              {n}
            </button>
          ))}
        </div>

        <button
          className="h-8 w-8 border rounded disabled:opacity-40 grid place-items-center"
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          disabled={page === totalPages}
          aria-label="Следующая страница"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
        <button
          className="h-8 w-8 border rounded disabled:opacity-40 grid place-items-center"
          onClick={() => setPage(totalPages)}
          disabled={page === totalPages}
          aria-label="Последняя страница"
        >
          <ChevronsRight className="h-4 w-4" />
        </button>
      </div>

      <div className="hidden sm:block text-gray-500">
        Стр. <strong>{page}</strong> из <strong>{totalPages}</strong> · Показано{" "}
        <strong>
          {total === 0 ? 0 : start + 1}–{end}
        </strong>{" "}
        из <strong>{total}</strong>
      </div>

      <div className="flex items-center gap-2">
        {pageSizeOptions.map((s) => (
          <button
            key={s}
            onClick={() => setPageSize(s)}
            className={`h-8 px-2 border rounded ${
              pageSize === s
                ? "bg-gray-900 text-white border-gray-900"
                : "hover:bg-gray-50"
            }`}
            aria-pressed={pageSize === s}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
