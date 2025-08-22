import * as React from "react";
import * as ScrollArea from "@radix-ui/react-scroll-area";
import { Toolbar } from "./Toolbar";
import { ChevronUp, ChevronDown, ChevronsUpDown } from "lucide-react";
import { Pagination } from "./Pagination";

function DataTable({ columns, data, onSelect, selectedId, title }) {
  // --- сортировка ---
  const firstSortableKey =
    columns.find((c) => c.sortable !== false)?.key ?? null;
  const defaultKey = columns.some((c) => c.key === "id")
    ? "id"
    : firstSortableKey;
  const [sort, setSort] = React.useState({ key: defaultKey, dir: "asc" });

  const toggleSort = (key) => {
    setSort((prev) => {
      if (prev.key !== key) return { key, dir: "asc" };
      if (prev.dir === "asc") return { key, dir: "desc" };
      return { key: null, dir: "asc" }; // сброс
    });
  };

  const isISODate = (v) =>
    typeof v === "string" && /^\d{4}-\d{2}-\d{2}/.test(v);

  const sortedData = React.useMemo(() => {
    if (!sort.key) return data;
    const arr = [...data];
    arr.sort((a, b) => {
      const av = a[sort.key];
      const bv = b[sort.key];
      let cmp = 0;

      if (typeof av === "number" && typeof bv === "number") {
        cmp = av - bv;
      } else if (isISODate(av) && isISODate(bv)) {
        cmp = String(av).localeCompare(String(bv));
      } else {
        cmp = String(av ?? "").localeCompare(String(bv ?? ""), "ru", {
          numeric: true,
          sensitivity: "base",
        });
      }
      return sort.dir === "asc" ? cmp : -cmp;
    });
    return arr;
  }, [data, sort]);

  // --- срез от Pagination ---
  const [slice, setSlice] = React.useState({
    start: 0,
    end: Math.min(25, data.length),
    page: 1,
    pageSize: 25,
    totalPages: 1,
    total: data.length,
  });

  const displayData = React.useMemo(
    () => sortedData.slice(slice.start, slice.end),
    [sortedData, slice.start, slice.end]
  );

  const ariaSort = (key) => {
    if (sort.key !== key) return "none";
    return sort.dir === "asc" ? "ascending" : "descending";
  };

  return (
    <div className="h-full flex flex-col border rounded-lg overflow-hidden">
      <Toolbar side={title} onOpenFilters={() => onSelect?.("open-filters")} />

      <div className="relative flex-1 min-h-0">
        <ScrollArea.Root className="h-full w-full">
          <ScrollArea.Viewport className="h-full w-full">
            {/* pb-16 — запас под панель пагинации */}
            <div className="min-w-[1200px] pb-16">
              <table className="w-full text-xs">
                <thead className="sticky top-0 bg-white border-b">
                  <tr>
                    {columns.map((c) => {
                      const sortable = c.sortable !== false;
                      const active = sort.key === c.key;
                      const Icon = !sortable
                        ? null
                        : !active
                        ? ChevronsUpDown
                        : sort.dir === "asc"
                        ? ChevronUp
                        : ChevronDown;

                      return (
                        <th
                          key={c.key}
                          scope="col"
                          aria-sort={ariaSort(c.key)}
                          className={`text-left font-normal px-3 py-2 border-b whitespace-nowrap ${
                            c.className || ""
                          } ${active ? "bg-blue-50 text-blue-700" : ""}`}
                        >
                          <button
                            type="button"
                            className={`flex items-center gap-1 select-none ${
                              sortable ? "cursor-pointer" : "cursor-default"
                            }`}
                            onClick={
                              sortable ? () => toggleSort(c.key) : undefined
                            }
                            title={
                              sortable
                                ? active
                                  ? sort.dir === "asc"
                                    ? "Сортировка: по возрастанию"
                                    : "Сортировка: по убыванию"
                                  : "Отсортировать"
                                : ""
                            }
                          >
                            <span>{c.header}</span>
                            {Icon ? (
                              <Icon
                                className={`h-3.5 w-3.5 ${
                                  active ? "text-blue-700" : "text-gray-400"
                                }`}
                                aria-hidden="true"
                              />
                            ) : null}
                          </button>
                        </th>
                      );
                    })}
                  </tr>
                </thead>

                <tbody>
                  {displayData.map((row) => (
                    <tr
                      key={row.id}
                      onClick={() => onSelect?.(row)}
                      className={`cursor-pointer hover:bg-gray-50 border-b ${
                        selectedId === row.id ? "bg-blue-100" : ""
                      }`}
                    >
                      {columns.map((c) => (
                        <td
                          key={c.key}
                          className={`px-3 py-2 align-top whitespace-nowrap ${
                            c.className || ""
                          }`}
                        >
                          {c.key === "amount"
                            ? row[c.key].toLocaleString("ru-RU")
                            : String(row[c.key] ?? "")}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ScrollArea.Viewport>

          {/* скроллбары Radix */}
          <ScrollArea.Scrollbar
            orientation="vertical"
            className="flex select-none touch-none p-0.5 bg-transparent hover:bg-black/5 transition"
          >
            <ScrollArea.Thumb className="relative flex-1 rounded bg-black/40" />
          </ScrollArea.Scrollbar>
          <ScrollArea.Scrollbar
            orientation="horizontal"
            className="flex select-none touch-none p-0.5 bg-transparent hover:bg-black/5 transition"
          >
            <ScrollArea.Thumb className="relative flex-1 rounded bg-black/40" />
          </ScrollArea.Scrollbar>
          <ScrollArea.Corner className="bg-transparent" />
        </ScrollArea.Root>

        {/* Пагинация управляет собой и отдаёт срез */}
        <Pagination
          total={sortedData.length}
          initialPageSize={25}
          pageSizeOptions={[25, 50, 100]}
          windowSize={3}
          resetKey={`${sort.key ?? ""}:${sort.dir}`}
          onChange={setSlice}
        />
      </div>
    </div>
  );
}

export { DataTable };
