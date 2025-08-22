import { Field } from "./Field";
import { CounterTextarea, InnInput, TextCounterInput } from "./FormFields";

function PaymentsFilters() {
  return (
    <div className="space-y-3 text-sm">
      <Field label="Дата создания">
        <div className="grid grid-cols-2 gap-2">
          <input
            type="date"
            className="h-9 border rounded px-2"
            placeholder="с"
          />
          <input
            type="date"
            className="h-9 border rounded px-2"
            placeholder="по"
          />
        </div>
      </Field>

      <Field label="Тип">
        <div className="flex gap-3 text-xs">
          <label className="flex items-center gap-1">
            <input type="checkbox" /> электронный
          </label>
          <label className="flex items-center gap-1">
            <input type="checkbox" /> наличный
          </label>
        </div>
      </Field>

      <Field label="Сумма">
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            min="0"
            step="0.01"
            className="h-9 border rounded px-2"
            placeholder="от"
          />
          <input
            type="number"
            min="0"
            step="0.01"
            className="h-9 border rounded px-2"
            placeholder="до"
          />
        </div>
      </Field>

      <Field label="№ платежа">
        <input
          className="h-9 w-full border rounded px-2"
          inputMode="numeric"
          pattern="\d*"
          placeholder="равно / начинается с"
        />
      </Field>

      <Field label="Заказчик">
        <TextCounterInput placeholder="содержит" maxLength={150} />
      </Field>

      <Field label="ИНН заказчика">
        <InnInput />
      </Field>

      <Field label="Исполнитель">
        <TextCounterInput placeholder="содержит" maxLength={150} />
      </Field>

      <Field label="ИНН исполнителя" hint="ИНН (10/12 цифр)">
        <InnInput />
      </Field>

      <Field label="ФИО экзаменуемого">
        {/* лимит не задан — просто счётчик без ограничения */}
        <TextCounterInput placeholder="содержит" />
      </Field>

      <Field label="Комментарий платежа">
        <CounterTextarea placeholder="содержит" maxLength={300} />
      </Field>

      <Field label="Комментарий бухгалтера">
        {/* лимит не задан — просто счётчик без ограничения */}
        <CounterTextarea placeholder="содержит" />
      </Field>
    </div>
  );
}

export { PaymentsFilters };
