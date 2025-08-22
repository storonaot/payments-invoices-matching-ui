import { KeyValueRow } from "./KeyValueRow";
import { CheckCircle2 } from "lucide-react";

function DetailCard({ payment, invoice }) {
  if (!payment && !invoice)
    return (
      <div className="text-sm text-gray-500">
        Выберите платёж слева и счёт справа, чтобы сравнить поля и подтвердить
        сопоставление.
      </div>
    );

  const normStr = (v) =>
    typeof v === "string" ? v.trim().replace(/\s+/g, " ").toLowerCase() : v;

  const both = (a, b) => a != null && b != null;

  // локальные флаги для красной подсветки (как и было)
  const diffAmount =
    both(payment?.amount, invoice?.amount) && payment.amount !== invoice.amount;

  const diffCustomerInn =
    both(payment?.customerInn, invoice?.customerInn) &&
    payment.customerInn !== invoice.customerInn;

  const diffVendorInn =
    both(payment?.vendorInn, invoice?.vendorInn) &&
    payment.vendorInn !== invoice.vendorInn;

  // дополнительные сравнения (без влияния на строки KeyValueRow)
  const cmpCustomer = both(payment?.customer, invoice?.customer)
    ? normStr(payment.customer) === normStr(invoice.customer)
    : null;

  const cmpVendor = both(payment?.vendor, invoice?.vendor)
    ? normStr(payment.vendor) === normStr(invoice.vendor)
    : null;

  const cmpFio = both(payment?.fio, invoice?.fio)
    ? normStr(payment.fio) === normStr(invoice.fio)
    : null;

  // соберём результаты, учитывая только пары, где обе стороны есть
  const results = [
    both(payment?.amount, invoice?.amount) ? !diffAmount : null,
    both(payment?.customerInn, invoice?.customerInn) ? !diffCustomerInn : null,
    both(payment?.vendorInn, invoice?.vendorInn) ? !diffVendorInn : null,
    cmpCustomer,
    cmpVendor,
    cmpFio,
  ].filter((x) => x !== null);

  const allMatched = results.length > 0 && results.every(Boolean);

  const hasPayment = !!payment;
  const hasInvoice = !!invoice;

  return (
    <div className="space-y-3">
      {/* Плашка "всё ок" — показываем только если все сравниваемые поля совпали */}
      {hasPayment && hasInvoice && allMatched && (
        <div className="flex items-start gap-2 rounded-lg border px-3 py-2 text-sm bg-blue-50 border-blue-200 text-blue-800">
          <CheckCircle2 className="mt-0.5 h-4 w-4" />
          <div className="font-medium">Полное совпадение!</div>
        </div>
      )}

      <div className="grid grid-cols-2 gap-6">
        {/* ПЛАТЁЖ — зелёный акцент */}
        <div
          className={[
            "rounded-xl border",
            "bg-emerald-50/60 border-emerald-200",
            "shadow-sm overflow-hidden",
            hasPayment ? "" : "opacity-70",
          ].join(" ")}
        >
          <div className="flex items-center justify-between gap-3 px-3 py-2 border-b bg-emerald-100/80 border-emerald-200">
            <div className="flex items-center gap-2">
              <span className="uppercase text-[10px] tracking-wide font-semibold text-white bg-emerald-600 rounded-full px-2 py-0.5">
                Платёж
              </span>
              <span className="text-emerald-900 font-semibold">
                № {payment?.id ?? "—"}
              </span>
            </div>
            <div className="text-emerald-800 font-medium">
              {payment?.amount != null
                ? `${payment.amount.toLocaleString("ru-RU")} ₽`
                : "—"}
            </div>
          </div>

          <div className="p-3 space-y-1 text-sm">
            <KeyValueRow k="Дата" v={payment?.date} />
            <KeyValueRow k="Тип" v={payment?.type} />
            <KeyValueRow
              k="Сумма"
              v={payment?.amount?.toLocaleString("ru-RU")}
              diff={diffAmount}
            />
            <KeyValueRow k="Заказчик" v={payment?.customer} />
            <KeyValueRow
              k="ИНН заказчика"
              v={payment?.customerInn}
              diff={diffCustomerInn}
            />
            <KeyValueRow k="Исполнитель" v={payment?.vendor} />
            <KeyValueRow
              k="ИНН исполнителя"
              v={payment?.vendorInn}
              diff={diffVendorInn}
            />
            <KeyValueRow k="ФИО экз." v={payment?.fio} />
            <KeyValueRow k="Комментарий пл." v={payment?.comment} />
          </div>
        </div>

        {/* СЧЁТ — янтарный акцент */}
        <div
          className={[
            "rounded-xl border",
            "bg-amber-50/60 border-amber-200",
            "shadow-sm overflow-hidden",
            hasInvoice ? "" : "opacity-70",
          ].join(" ")}
        >
          <div className="flex items-center justify-between gap-3 px-3 py-2 border-b bg-amber-100/80 border-amber-200">
            <div className="flex items-center gap-2">
              <span className="uppercase text-[10px] tracking-wide font-semibold text-white bg-amber-600 rounded-full px-2 py-0.5">
                Счёт
              </span>
              <span className="text-amber-900 font-semibold">
                № {invoice?.id ?? "—"}
              </span>
            </div>
            <div className="text-amber-800 font-medium">
              {invoice?.amount != null
                ? `${invoice.amount.toLocaleString("ru-RU")} ₽`
                : "—"}
            </div>
          </div>

          <div className="p-3 space-y-1 text-sm">
            <KeyValueRow k="Тип" v={invoice?.kind} />
            <KeyValueRow k="ФИО экз." v={invoice?.fio} />
            <KeyValueRow k="Квалификация" v={invoice?.qualification} />
            <KeyValueRow
              k="Сумма"
              v={invoice?.amount?.toLocaleString("ru-RU")}
              diff={diffAmount}
            />
            <KeyValueRow k="Заказчик" v={invoice?.customer} />
            <KeyValueRow
              k="ИНН заказчика"
              v={invoice?.customerInn}
              diff={diffCustomerInn}
            />
            <KeyValueRow k="Исполнитель" v={invoice?.vendor} />
            <KeyValueRow
              k="ИНН исполнителя"
              v={invoice?.vendorInn}
              diff={diffVendorInn}
            />
            <KeyValueRow k="Назначение" v={invoice?.purpose} />
          </div>
        </div>
      </div>
    </div>
  );
}

export { DetailCard };
