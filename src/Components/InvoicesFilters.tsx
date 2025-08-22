import { Field } from "./Field";
import { CounterTextarea, InnInput, TextCounterInput } from "./FormFields";

function InvoicesFilters() {
  return (
    <div className="space-y-3 text-sm">
      <Field label="Тип">
        <div className="flex gap-3 text-xs">
          <label className="flex items-center gap-1">
            <input type="checkbox" /> обучение
          </label>
          <label className="flex items-center gap-1">
            <input type="checkbox" /> пошлина
          </label>
        </div>
      </Field>

      <Field label="№ счета">
        <input
          className="h-9 w-full border rounded px-2"
          placeholder="равно / начинается с"
          inputMode="numeric"
          pattern="\d*"
        />
      </Field>

      <Field label="ФИО экзаменуемого">
        {/* лимит не задан — просто счётчик символов */}
        <TextCounterInput placeholder="содержит" />
      </Field>

      <Field label="Квалификация">
        <TextCounterInput placeholder="равно / содержит" maxLength={10} />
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

      <Field label="Заказчик">
        <TextCounterInput placeholder="содержит" maxLength={150} />
      </Field>

      <Field label="ИНН заказчика" hint="ИНН (10/12 цифр)">
        <InnInput />
      </Field>

      <Field label="Исполнитель">
        <TextCounterInput placeholder="содержит" maxLength={150} />
      </Field>

      <Field label="ИНН исполнителя" hint="ИНН (10/12 цифр)">
        <InnInput />
      </Field>

      <Field label="Назначение платежа">
        <CounterTextarea placeholder="содержит" maxLength={500} />
      </Field>
    </div>
  );
}

export { InvoicesFilters };
