import { ArrowRightIcon } from '@heroicons/react/24/outline'
import { useLanguage } from '../context/LanguageContext'
import { imageURL } from '../services/storesApi'

const Departments = ({ items }) => {
  const { t } = useLanguage()
  const title = t.departmentsTitle
  const linkLabel = t.departmentsLink
  const countLabel = t.departmentsLabel
  return (
    <section className="mx-auto mt-12 max-w-7xl">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">
          {title}
        </h2>

        <a
          href="#"
          className="flex items-center gap-1 text-sm font-semibold text-gray-900 hover:text-brand dark:text-white dark:hover:text-primary"
        >
          {linkLabel}
          <ArrowRightIcon className="h-4 w-4 rtl:rotate-180" />
        </a>
      </div>

      <div className="mt-4 grid gap-4 grid-cols-2 lg:grid-cols-4 ">
        {items.map(({ title, count, icon: Icon, image }) => (
          <a
            key={title}
            href="#"
            className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900 hover:border-gray-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
          >
            {image ? (
              <img src={imageURL(image)} alt="" className="h-40 w-full object-cover" />
            ) : (
              <div className="flex h-40 items-center justify-center bg-cream dark:bg-gray-800">
                <Icon className="h-20 w-20 text-brand dark:text-primary" />
              </div>
            )}

            <div className="border-t border-gray-200 p-4 text-center dark:border-gray-700">
              <p className="text-sm font-bold text-gray-900 dark:text-white">
                {title}
              </p>
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                {count} {countLabel}
              </p>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}

export default Departments