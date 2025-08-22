import * as Dialog from "@radix-ui/react-dialog";

function Drawer({ title, children, open, onOpenChange }) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/20" />
        <Dialog.Content className="fixed right-0 top-0 h-screen w-[360px] bg-white shadow-xl border-l p-4 flex flex-col">
          <div className="text-base mb-2">{title}</div>
          <div className="flex-1 overflow-auto pr-1">{children}</div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button className="h-9 border rounded hover:bg-gray-50">
              Сбросить
            </button>
            <button className="h-9 border rounded bg-gray-900 text-white">
              Применить
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export { Drawer };
