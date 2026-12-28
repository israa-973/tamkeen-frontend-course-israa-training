import {
  BuildingStorefrontIcon,
  GlobeAltIcon,
  MagnifyingGlassIcon,
  MoonIcon,
  ShoppingCartIcon,
  SunIcon,
} from "@heroicons/react/24/outline";
import { useLanguage } from "../context/LanguageContext";
import { useThemeContext } from "../context/ThemeContext";

const Header = ({
  brand,
  logoLight,
  logoDark,
  searchPlaceholder,
  storesLink,
  themeButton,
  languageButton,
  cartLabel,
  loginButton,
  signupButton,
}) => {
  const { toggleLanguage } = useLanguage();
  const { toggleTheme, isDark } = useThemeContext();


  return (
    <header className="border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 dark:text-white">
      <div className="flex flex-wrap items-center gap-3 mx-auto max-w-7xl  bg-white px-4 py-3 dark:bg-gray-900 dark:text-white">
        <a href="/" aria-label={brand} className="flex items-center">
        <img src={logoLight} alt={brand} className="h-9 w-auto dark:hidden" />
        <img
          src={logoDark}
          alt={brand}
          className="hidden h-9 w-auto dark:inline"
        />
      </a>

      <div className="hidden md:flex w-full gap-2 rounded-lg bg-gray-100 px-3 py-2 dark:bg-gray-800 order-none md:mx-auto md:w-auto md:max-w-md md:flex-1">
        <MagnifyingGlassIcon className="h-5 w-5 shrink-0 text-stone-400 dark:text-stone-400" />
        <input
          type="search"
          placeholder={searchPlaceholder}
          aria-label={searchPlaceholder}
          className="w-full bg-transparent text-sm outline-none text-stone-600 dark:text-stone-200"
        />
      </div>

      <div className="ms-auto flex gap-2 md:ms-0">
        <a
          href="#"
          className="flex items-center gap-1 px-2 text-sm font-semibold"
        >
          <BuildingStorefrontIcon className="h-5 w-5" />
          <span className="hidden md:flex">{storesLink}</span>
        </a>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={themeButton}
          className="rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          {isDark ? (
            <SunIcon className="h-5 w-5" />
          ) : (
            <MoonIcon className="h-5 w-5" />
          )}
        </button>

        <button
          type="button"
          onClick={toggleLanguage}
          className="flex items-center gap-1 rounded-lg p-2 text-sm font-semibold hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          <GlobeAltIcon className="h-5 w-5 hidden md:flex" />
          {languageButton}
        </button>

        <button
          type="button"
          aria-label={cartLabel}
          className="rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-gray-800 md:w-full"
        >
          <ShoppingCartIcon className="h-5 w-5" />
        </button>

        <a
          href="/login"
          className="rounded-lg text-nowrap px-2 py-2 text-sm font-semibold hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          {loginButton}
        </a>
        <a
          href="/signup"
          className="hidden text-nowrap md:flex rounded-lg bg-gray-900 px-4 py-2 text-sm font-semibold text-white hover:bg-gray-700 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
        >
          {signupButton}
        </a>
      </div>
      </div>
    </header>
  );
};

export default Header;
