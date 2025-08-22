export const invoices = Array.from({ length: 5 }).map((_, i) => ({
  id: 9000 + i,
  kind: i % 2 ? "обучение" : "пошлина",
  fio: `Иванов Иван ${i}`,
  qualification: `QA-${(i % 9) + 1}`,
  amount: i % 5 === 0 ? 12000 : 10037,
  customer: `ООО Ромашка ${i}`,
  customerInn: `77${String(100000000 + i).slice(0, 8)}`,
  vendor: `ИП Петров ${i}`,
  vendorInn: `50${String(200000000 + i).slice(0, 8)}`,
  purpose: "Оплата экзаменационной пошлины",
}));
