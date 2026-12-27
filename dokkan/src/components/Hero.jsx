import Button from './Button'
import ButtonLink from './ButtonLink'
import heroIllustration from '../assets/images/heroIllustration.svg'
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline'

const Hero = ({ eyebrow, title, description, dealsButton, storesButton, stats, searchPlaceholder }) => {
  return (
    <section className="mx-auto grid max-w-7xl gap-10 rounded-2xl bg-cream p-8 md:grid-cols-2 md:p-16 dark:bg-gray-900">
      <img
        src={heroIllustration}
        alt=""
        className="mx-auto w-full max-w-md order-1 md:order-2"
      />
      <div className="text-start order-2 md:order-1">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand dark:text-primary">
          {eyebrow}
        </p>

        <h1 className="mt-4 text-4xl font-bold text-gray-900 dark:text-white md:text-6xl">
          {title}
        </h1>

        <p className="my-4 text-lg text-stone-600 dark:text-gray-300">
          {description}
        </p>

<div className="flex md:hidden w-full gap-2 rounded-lg bg-white px-3 py-3 dark:bg-gray-800 ">
        <MagnifyingGlassIcon className="h-5 shrink-0 text-stone-400 dark:text-stone-400" />
        <input
          type="search"
          placeholder={searchPlaceholder}
          aria-label={searchPlaceholder}
          className="w-full bg-transparent outline-none text-stone-600 dark:text-stone-200"
        />
      </div>
      
        <div className="mt-8 flex text-center flex-wrap gap-3">
          <Button
  type="button"
  onClick={() =>
    document.getElementById("deals")?.scrollIntoView({
      behavior: "smooth",
    })
  }
>
  {dealsButton}
</Button>
          
          <ButtonLink to="/stores" variant="secondary">
   {storesButton}
</ButtonLink>
        </div>

        <div className="mt-10 flex flex-wrap gap-10 md:justify-start">
      {stats.map(({label, value}) => (
        <div key={label}>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            {value}
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            {label}
          </p>
        </div>
      ))}
    </div>
      </div>
    </section>
  )
}

export default Hero