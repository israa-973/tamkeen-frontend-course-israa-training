import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { useLanguage } from "../context/LanguageContext";
import familyBannerImage from "../assets/images/familyBannerImage.png"
import sellerBannerImage from "../assets/images/sellerBannerImage.png"

const PromoBanners = () => {
  const { t } = useLanguage();

return (
    <section className="mx-auto mt-12 grid w-full max-w-7xl gap-4 md:grid-cols-1 lg:grid-cols-2">
      <article className="overflow-hidden md:grid-cols-2 rounded-2xl bg-cream dark:bg-gray-800">
        <div className="grid grid-cols-2 h-full">
          <div
        className="flex h-full flex-col p-6"
      >
        <p className="text-brand dark:text-primary mb-2">{t.familyBannerDesc}</p>
        <h2 className="text-2xl text-gray-900 dark:text-white font-semibold">
          {t.familyBannerTitle}
        </h2>

        <p className="mt-3 leading-7 text-gray-800 dark:text-gray-300">
          {t.familyBannerText}
        </p>

<a
  href="#"
  className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-gray-900 hover:text-brand dark:text-white dark:hover:text-primary"
>
  {t.familyBannerButton}
  <ArrowRightIcon className="h-5 w-5 shrink-0 rtl:rotate-180" />
</a>
      </div>
            <img
          src={t.familyBannerImage}
          alt={t.familyBannerTitle}
          className="h-full w-[90%] ms-auto object-cover"
        /> 
        </div>
      </article>

      <article className="overflow-hidden md:grid-cols-2 rounded-2xl bg-stone-100 dark:bg-gray-800">
        <div className="grid grid-cols-2 h-full">
          <div
        className="flex h-full flex-col p-6"
      >
        <p className="text-brand dark:text-primary mb-2">{t.sellerBannerDesc}</p>
        <h2 className="text-2xl text-gray-900 dark:text-white font-semibold">
          {t.sellerBannerTitle}
        </h2>

        <p className="mt-3 leading-7 text-gray-800 dark:text-gray-300">
          {t.sellerBannerText}
        </p>

        <a
  href="#"
  className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-gray-900 hover:text-brand dark:text-white dark:hover:text-primary"
>
  {t.sellerBannerButton}
  <ArrowRightIcon className="h-5 w-5 shrink-0 rtl:rotate-180" />
</a>
      </div>
        <img
          src={t.sellerBannerImage}
          alt={t.sellerBannerTitle}
          className="h-full w-[90%] ms-auto object-cover"
        />
        </div>
      </article>
    </section>
  )
}

export default PromoBanners
