import * as React from "react";
import { DetailCard } from "./Components/DetailCard";
import { Drawer } from "./Components/Drawer";
import { PaymentsFilters } from "./Components/PaymentsFilters";
import { InvoicesFilters } from "./Components/InvoicesFilters";
import { PaymentsDataTable } from "./Components/PaymentsDataTable";
import { InvoicesDataTable } from "./Components/InvoicesDataTable";
import { Link2 } from "lucide-react";

export default function App() {
  const [selectedPayment, setSelectedPayment] = React.useState(null);
  const [selectedInvoice, setSelectedInvoice] = React.useState(null);
  const [openFilters, setOpenFilters] = React.useState(null); // "payments" | "invoices" | null

  const left = (
    <PaymentsDataTable
      selectedPayment={selectedPayment}
      onSelect={(row) => {
        if (row === "open-filters") setOpenFilters("payments");
        else setSelectedPayment(row);
      }}
    />
  );

  const right = (
    <InvoicesDataTable
      selectedInvoice={selectedInvoice}
      onSelect={(row) => {
        if (row === "open-filters") setOpenFilters("invoices");
        else setSelectedInvoice(row);
      }}
    />
  );

  return (
    <div className="min-h-screen w-full bg-gray-25 text-gray-900">
      <header className="px-6 py-4 border-b">
        <div className="text-xl">Сопоставление счетов и платежей</div>
      </header>
      <main className="px-6 py-4 grid grid-rows-[1fr_auto] gap-4 h-[calc(100vh-96px)]">
        <section className="grid grid-cols-[1fr_72px_1fr] gap-4 overflow-hidden">
          <div className="overflow-hidden">{left}</div>
          <div className="flex flex-col items-center justify-center gap-3">
            <button className="h-10 w-10 rounded-full border flex justify-center items-center">
              <Link2 />
            </button>
            <div className="text-center text-xs text-gray-600">Связать</div>
          </div>
          <div className="overflow-hidden">{right}</div>
        </section>

        <section className="border rounded-lg p-4">
          <div className="mb-3 text-sm">Карточка сравнения</div>
          <DetailCard payment={selectedPayment} invoice={selectedInvoice} />
          <div className="mt-4 flex items-center gap-2">
            <button
              className="h-9 px-3 border rounded bg-gray-900 text-white disabled:opacity-50"
              disabled={!selectedPayment || !selectedInvoice}
            >
              Связать выбранные
            </button>
            <button
              className="h-9 px-3 border rounded"
              onClick={() => {
                setSelectedPayment(null);
                setSelectedInvoice(null);
              }}
            >
              Очистить выбор
            </button>
          </div>
        </section>
      </main>

      <Drawer
        title={
          openFilters === "payments"
            ? "Фильтры: Платежи"
            : openFilters === "invoices"
            ? "Фильтры: Счета"
            : ""
        }
        open={!!openFilters}
        onOpenChange={(v) => setOpenFilters(v ? openFilters : null)}
      >
        {openFilters === "payments" && <PaymentsFilters />}
        {openFilters === "invoices" && <InvoicesFilters />}
      </Drawer>
    </div>
  );
}
