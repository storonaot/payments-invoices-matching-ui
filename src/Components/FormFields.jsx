import { useState } from "react";

const noop = (...args) => {
  console.log(args);
};

/** Универсальный текстовый инпут со счётчиком */
export function TextCounterInput({
  placeholder,
  maxLength = null, // число | undefined
  className = "",
  onChange = noop,
  defaultValue = "",
}) {
  const [val, setVal] = useState(String(defaultValue ?? ""));
  const limit = typeof maxLength === "number" ? maxLength : undefined;

  const handle = (e) => {
    let v = e.target.value ?? "";
    if (limit != null && v.length > limit) v = v.slice(0, limit);
    setVal(v);
    onChange?.(v);
  };

  return (
    <div className={`relative ${className}`}>
      <input
        className="h-9 w-full border rounded px-2 pr-14"
        placeholder={placeholder}
        value={val}
        onChange={handle}
        maxLength={limit}
      />
      <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[11px] text-gray-500">
        {limit != null ? `${val.length}/${limit}` : `${val.length}`}
      </span>
    </div>
  );
}

/** Textarea со счётчиком */
export function CounterTextarea({
  placeholder,
  maxLength = null,
  className = "",
  onChange = noop,

  defaultValue = "",
  minRows = 3,
}) {
  const [val, setVal] = useState(String(defaultValue ?? ""));
  const limit = typeof maxLength === "number" ? maxLength : undefined;

  const handle = (e) => {
    let v = e.target.value ?? "";
    if (limit != null && v.length > limit) v = v.slice(0, limit);
    setVal(v);
    onChange?.(v);
  };

  return (
    <div className={`relative ${className}`}>
      <textarea
        className="w-full border rounded p-2 pr-14"
        placeholder={placeholder}
        rows={minRows}
        value={val}
        onChange={handle}
        maxLength={limit}
      />
      <span className="pointer-events-none absolute right-2 bottom-1.5 text-[11px] text-gray-500">
        {limit != null ? `${val.length}/${limit}` : `${val.length}`}
      </span>
    </div>
  );
}

/** Инпут для ИНН: только цифры, длина 10 или 12, с валидацией */
export function InnInput({
  placeholder = "точное совпадение",
  onChange = noop,
}) {
  const [val, setVal] = useState("");
  const handle = (e) => {
    // пропускаем только цифры, максимум 12
    const digits = (e.target.value ?? "").replace(/\D+/g, "").slice(0, 12);
    setVal(digits);
    onChange?.(digits);
  };
  const isValid = val.length === 0 || val.length === 10 || val.length === 12;
  return (
    <div>
      <input
        className={`h-9 w-full border rounded px-2 ${
          isValid ? "" : "border-red-300"
        }`}
        inputMode="numeric"
        pattern="\d*"
        placeholder={placeholder}
        value={val}
        onChange={handle}
      />
      <div
        className={`mt-1 text-[11px] ${
          isValid ? "text-gray-500" : "text-red-600"
        }`}
      >
        {val && !isValid ? ` (сейчас ${val.length})` : ""}
      </div>
    </div>
  );
}
