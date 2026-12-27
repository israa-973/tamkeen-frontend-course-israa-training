import { MinusIcon, PlusIcon } from "@heroicons/react/24/outline";

const AddToCartButton = ({
  quantity = 0,
  onAdd,
  onRemove,
  addLabel,
  removeLabel,
}) => {
  if (quantity === 0) {
    return (
      <button
        type="button"
        aria-label={addLabel}
        onClick={onAdd}
        className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-gray-900 shadow ring-1 ring-stone-200 transition-colors hover:bg-brand hover:text-white dark:bg-gray-900 dark:text-white dark:ring-gray-700"
      >
        <PlusIcon className="h-5 w-5" />
      </button>
    );
  }

  return (
    <div className="flex h-10 items-center gap-3 rounded-full bg-white px-2 shadow ring-1 ring-stone-200 dark:bg-gray-900 dark:ring-gray-700">
      <button
        type="button"
        aria-label={removeLabel}
        onClick={onRemove}
        className="flex h-7 w-7 items-center justify-center rounded-full text-gray-800 hover:bg-stone-100 dark:text-white dark:hover:bg-gray-800"
      >
        <MinusIcon className="h-4 w-4" />
      </button>

      <span className="min-w-4 text-center text-sm font-semibold text-gray-900 dark:text-white">
        {quantity}
      </span>

      <button
        type="button"
        aria-label={addLabel}
        onClick={onAdd}
        className="flex h-7 w-7 items-center justify-center rounded-full text-gray-800 hover:bg-stone-100 dark:text-white dark:hover:bg-gray-800"
      >
        <PlusIcon className="h-4 w-4" />
      </button>
    </div>
  );
};

export default AddToCartButton;