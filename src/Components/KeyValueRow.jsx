function KeyValueRow({ k, v, diff = null }) {
  return (
    <div
      className={`grid grid-cols-3 gap-2 items-start ${
        diff ? "bg-red-50" : ""
      }`}
    >
      <div className="text-gray-500">{k}</div>
      <div className="col-span-2 break-words">{v ?? "—"}</div>
    </div>
  );
}

export { KeyValueRow };
