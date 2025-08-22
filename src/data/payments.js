export const payments = Array.from({ length: 105 }).map((_, i) => ({
  id: 1000 + i,
  date: `2025-06-${String((i % 28) + 1).padStart(2, "0")}`,
  type: i % 3 === 0 ? "наличный" : "электронный",
  amount: (i % 5 === 0 ? 12000 : 10000) + i * 37,
  customer: `ООО Ромашка ${i}`,
  customerInn: `77${String(100000000 + i).slice(0, 8)}`,
  vendor: `ИП Петров ${i}`,
  vendorInn: `50${String(200000000 + i).slice(0, 8)}`,
  fio: `Иванов Иван ${i}`,
  comment: i % 2 ? "Оплата за экзамен" : "-",
  accountantComment: "",
}));
