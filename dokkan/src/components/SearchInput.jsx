import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";

const SearchInput = ({
  value,
  onChange,
  placeholder,
  ariaLabel,
  className = "",
}) => {
  return (
    <label
      className={`flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 dark:border-gray-700 dark:bg-gray-900 ${className}`}
    >
      <MagnifyingGlassIcon className="h-5 w-5 shrink-0 text-gray-400" />

      <input
        type="search"
        value={value}
        onInput={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel || placeholder}
        className="min-w-0 flex-1 bg-transparent text-sm text-gray-900 outline-none placeholder:text-gray-400 dark:text-white"
      />
    </label>
  );
};

export default SearchInput;