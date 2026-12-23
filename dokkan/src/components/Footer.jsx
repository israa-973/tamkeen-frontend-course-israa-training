import {
  ArrowRightIcon,
  HandRaisedIcon,
  KeyIcon,
  MapPinIcon,
} from "@heroicons/react/24/outline";

const Footer = ({ t, onLanguageChange, logoLight,
  logoDark,brand }) => {
  const shopLinks = [
    { label: t.footerDepartments, href: "#departments" },
    { label: t.footerDeals, href: "#deals" },
    { label: t.footerNewArrivals, href: "#new-arrivals" },
    { label: t.footerStores, href: "#stores" },
  ];

  const accountLinks = [
    { label: t.footerLogin, href: "#login" },
    { label: t.footerSignup, href: "#signup" },
    { label: t.footerMyAccount, href: "#account" },
    { label: t.footerCart, href: "#cart" },
  ];

  const sellerLinks = [
    { label: t.footerOpenStore, href: "#open-store" },
    { label: t.footerVendorDashboard, href: "#vendor-dashboard" },
  ];

  const LinkList = ({ title, links }) => (
    <div>
      <h3 className="mb-3 text-sm font-bold text-gray-900 dark:text-white">
        {title}
      </h3>

      <ul className="space-y-2.5">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className="text-sm text-gray-600 transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand dark:text-gray-300 dark:hover:text-primary"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <footer className="mt-16 border-t border-gray-200 bg-white py-8 dark:border-gray-800 dark:bg-gray-950">
      <div className="mx-auto max-w-7xl p-6">
        <div className="mb-10 flex flex-col items-start justify-between gap-5 rounded-xl bg-cream px-6 py-5 dark:bg-gray-900 sm:flex-row sm:items-center">
          <p className="font-bold text-gray-900 dark:text-white">
            {t.footerSellerMessage}
          </p>

          <a
            href="#open-store"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-gray-950 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-gray-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand dark:bg-white dark:text-gray-950 dark:hover:bg-gray-200"
          >
            {t.footerOpenStore}
            <ArrowRightIcon className="h-4 w-4 rtl:rotate-180" />
          </a>
        </div>
        <div className="grid lg:grid-cols-3">
         <div className="mb-8 lg:col-span-1 md:col-span-3">
            <a href="/" aria-label={t.brand} className="flex items-center">
        <img src={t.logoLight} alt={t.brand} className="h-9 w-auto dark:hidden" />
        <img
          src={t.logoDark}
          alt={t.brand}
          className="hidden h-9 w-auto dark:inline"
        />
      </a>

            <p className="mt-3 text-gray-600 dark:text-gray-300">
              {t.footerTagline}
            </p>

            <ul className="mt-4 space-y-2.5">
              <li className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                <HandRaisedIcon className="h-4 w-4 shrink-0 text-brand dark:text-primary" />
                {t.footerCashOnDelivery}
              </li>

              <li className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                <MapPinIcon className="h-4 w-4 shrink-0 text-brand dark:text-primary" />
                {t.footerDeliveryAreas}
              </li>

              <li className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                <KeyIcon className="h-4 w-4 shrink-0 text-brand dark:text-primary" />
                {t.footerSecureLogin}
              </li>
            </ul>
          </div>
        <div className="grid pb-10  lg:col-span-2 md:grid-cols-3 grid-cols-2">

          <span className="mb-8"><LinkList title={t.footerShop} links={shopLinks} /></span>
          <LinkList title={t.footerAccount} links={accountLinks} />
          <LinkList title={t.footerSellOnDokkan} links={sellerLinks} />
        </div>
        </div>

        
      </div>
      <div className="border-t border-gray-200 text-xs text-gray-500 dark:border-gray-800 dark:text-gray-400">
        <div className="lg:flex justify-between pt-5 max-w-7xl mx-auto p-6 md:grid-cols-2 md:grid md:items-center md:justify-between">
          <p className="mb-4">{t.footerCopyright}</p>

          <div className="mb-4 flex flex-wrap items-center gap-4">
            <a href="#privacy" className="hover:text-brand">
              {t.footerPrivacy}
            </a>
            <a href="#terms" className="hover:text-brand">
              {t.footerTerms}
            </a>
          </div>

          <div className="flex items-center gap-3">
            <span>{t.footerMadeIn}</span>
            <button
              type="button"
              onClick={onLanguageChange}
              className="rounded border border-gray-200 px-3 py-1.5 font-semibold text-gray-700 hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand dark:border-gray-700 dark:text-gray-200"
            >
              {t.lang}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;