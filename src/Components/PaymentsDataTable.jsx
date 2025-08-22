import { payments } from "../data/payments";
import { DataTable } from "./DataTable";

const paymentsColumns = [
  { key: "id", header: "№", className: "w-16" },
  { key: "date", header: "Дата", className: "w-28" },
  { key: "type", header: "Тип", className: "w-28" },
  { key: "amount", header: "Сумма", className: "w-32 text-right" },
  { key: "customer", header: "Заказчик", className: "min-w-56" },
  { key: "customerInn", header: "ИНН заказчика", className: "w-40" },
  { key: "vendor", header: "Исполнитель", className: "min-w-56" },
  { key: "vendorInn", header: "ИНН исполнителя", className: "w-40" },
  { key: "fio", header: "ФИО экз.", className: "min-w-48" },
  { key: "comment", header: "Коммент пл.", className: "min-w-60" },
  { key: "accountantComment", header: "Коммент бух.", className: "min-w-60" },
];

export const PaymentsDataTable = ({ selectedPayment, onSelect }) => {
  return (
    <DataTable
      columns={paymentsColumns}
      data={payments}
      selectedId={selectedPayment?.id}
      onSelect={onSelect}
      title="Платежи"
    />
  );
};
