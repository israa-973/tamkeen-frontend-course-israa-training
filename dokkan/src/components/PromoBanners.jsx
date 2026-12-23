import { ArrowLeftIcon, ArrowRightIcon } from "@heroicons/react/24/outline";
const PromoBanners = ({
  familyDesc,
  familyTitle,
  familyText,
  familyButton,
  familyImage,
  sellerDesc,
  sellerTitle,
  sellerText,
  sellerButton,
  sellerImage,
}) => {
  return (
    <section className="mx-auto mt-12 grid w-full max-w-7xl gap-4 md:grid-cols-1 lg:grid-cols-2">
      <article className="overflow-hidden md:grid-cols-2 rounded-2xl bg-cream dark:bg-gray-800">
        <div className="grid grid-cols-2 h-full">
          <div
        className="flex h-full flex-col p-6"
      >
        <p className="text-brand dark:text-primary mb-2">{familyDesc}</p>
        <h2 className="text-2xl text-gray-900 dark:text-white font-semibold">
          {familyTitle}
        </h2>

        <p className="mt-3 leading-7 text-gray-800 dark:text-gray-300">
          {familyText}
        </p>

<a
  href="#"
  className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-gray-900 hover:text-brand dark:text-white dark:hover:text-primary"
>
  {familyButton}
  <ArrowRightIcon className="h-5 w-5 shrink-0 rtl:rotate-180" />
</a>
      </div>
            <img
          src={familyImage}
          alt={familyTitle}
          className="h-full w-[90%] ms-auto object-cover"
        /> 
        </div>
      </article>

      <article className="overflow-hidden md:grid-cols-2 rounded-2xl bg-stone-100 dark:bg-gray-800">
        <div className="grid grid-cols-2 h-full">
          <div
        className="flex h-full flex-col p-6"
      >
        <p className="text-brand dark:text-primary mb-2">{sellerDesc}</p>
        <h2 className="text-2xl text-gray-900 dark:text-white font-semibold">
          {sellerTitle}
        </h2>

        <p className="mt-3 leading-7 text-gray-800 dark:text-gray-300">
          {sellerText}
        </p>

        <a
  href="#"
  className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-gray-900 hover:text-brand dark:text-white dark:hover:text-primary"
>
  {sellerButton}
  <ArrowRightIcon className="h-5 w-5 shrink-0 rtl:rotate-180" />
</a>
      </div>
        <img
          src={sellerImage}
          alt={sellerTitle}
          className="h-full w-[90%] ms-auto object-cover"
        />
        </div>
      </article>
    </section>
  )
}

export default PromoBanners