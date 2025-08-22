import { invoices } from "../data/invoices";
import { DataTable } from "./DataTable";

const invoicesColumns = [
  { key: "id", header: "№", className: "w-16" },
  { key: "kind", header: "Тип", className: "w-32" },
  { key: "fio", header: "ФИО экз.", className: "min-w-48" },
  { key: "qualification", header: "Квалификация", className: "w-40" },
  { key: "amount", header: "Сумма", className: "w-32 text-right" },
  { key: "customer", header: "Заказчик", className: "min-w-56" },
  { key: "customerInn", header: "ИНН заказчика", className: "w-40" },
  { key: "vendor", header: "Исполнитель", className: "min-w-56" },
  { key: "vendorInn", header: "ИНН исполнителя", className: "w-40" },
  { key: "purpose", header: "Назначение платежа", className: "min-w-72" },
];

const InvoicesDataTable = ({ selectedInvoice, onSelect }) => {
  return (
    <DataTable
      columns={invoicesColumns}
      data={invoices}
      selectedId={selectedInvoice?.id}
      onSelect={onSelect}
      title="Счета"
    />
  );
};

export { InvoicesDataTable };
