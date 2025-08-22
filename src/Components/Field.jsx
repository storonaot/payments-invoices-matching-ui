function Field({
  label,
  children,
  hint = null, // строка: всплывающая подсказка рядом с заголовком
  required = false, // поставить * к метке
  aside = null, // правый блок в шапке (например, внешний счётчик "12/150")
  error = null, // строка ошибки — покрасим подпись
  help = null, // серый help-текст под полем
  className = "",
  labelClassName = "",
}) {
  return (
    <div className={`space-y-1 ${className}`}>
      <div className="flex items-center justify-between">
        <div
          className={`text-xs text-gray-600 flex items-center gap-1 ${labelClassName}`}
        >
          <span className="font-medium">{label}</span>
          {required && (
            <span className="text-red-500" aria-hidden="true">
              *
            </span>
          )}
          {hint && (
            <span
              className="text-gray-400 cursor-help"
              title={hint}
              aria-label={hint}
            >
              ⓘ
            </span>
          )}
        </div>
        {aside != null && (
          <div className="text-[11px] text-gray-500">{aside}</div>
        )}
      </div>

      {children}

      {(error || help) && (
        <div
          className={`text-[11px] ${error ? "text-red-600" : "text-gray-500"}`}
        >
          {error || help}
        </div>
      )}
    </div>
  );
}

export { Field };
