const Features = ({ items = [] }) => {
  
  return (
        <section className="mx-auto mt-8 grid max-w-7xl sm:grid-cols-2 lg:grid-cols-4 rounded-xl border border-stone-200 bg-white dark:border-gray-700 dark:bg-gray-900">
      {items.map(({ id,title, description, icon: Icon }) => (
  <div key={id} className="flex items-center gap-3 border-b border-stone-200 p-5 last:border-b-0 lg:border-b-0 lg:border-s lg:first:border-s-0 dark:border-gray-700">
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-stone-100 text-gray-900 dark:bg-gray-800 dark:text-white">
              <Icon className="h-5 w-5" />
            </span>
    <div>
        <p className="font-bold text-gray-900 dark:text-white">
              {title}
            </p>
            <p className="mt-0.5 text-sm text-stone-500 dark:text-gray-400">
              {description}
            </p>
    </div>
  </div>
))}
    </section>
  )
}

export default Features