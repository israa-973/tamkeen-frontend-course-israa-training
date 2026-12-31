import { useLanguage } from "../context/LanguageContext";

const HowItWorks = () => {
  const { t } = useLanguage();

  const steps = [
    {
      title: t.stepOneTitle,
      description: t.stepOneText,
    },
    {
      title: t.stepTwoTitle,
      description: t.stepTwoText,
    },
    {
      title: t.stepThreeTitle,
      description: t.stepThreeText,
    },
  ];

  return (
    <section className="mx-auto mt-12 w-full max-w-7xl">
      <div className="mb-5">
        <p className="text-xs font-bold uppercase tracking-widest text-brand dark:text-primary">
          {t.howItWorksEyebrow}
        </p>

        <h2 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
          {t.howItWorksTitle}
        </h2>
      </div>

      <ol className="grid overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700 md:grid-cols-3">
        {steps.map((step, index) => (
          <li
            key={step.title}
            className={`p-6 ${
              index > 0
                ? "border-t border-gray-200 md:border-t-0 md:border-s dark:border-gray-700"
                : ""
            }`}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-cream text-sm font-bold text-brand dark:bg-gray-800 dark:text-primary">
              {index + 1}
            </span>

            <h3 className="mt-4 font-bold text-gray-900 dark:text-white">
              {step.title}
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
              {step.description}
            </p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default HowItWorks
