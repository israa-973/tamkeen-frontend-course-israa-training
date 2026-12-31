import ButtonLink from "../components/ButtonLink";
import { useLanguage } from "../context/LanguageContext";

const NotFound = () => {
  const { t } = useLanguage();

  return (
    <section className="mx-auto flex max-w-7xl flex-col items-center py-24 text-center">
      <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
        {t.pageNotFoundTitle}
      </h1>

      <p className="mt-3 text-stone-500 dark:text-gray-400">
        {t.pageNotFoundText}
      </p>

      <ButtonLink to="/" className="mt-8">
        {t.backToHome}
      </ButtonLink>
    </section>
  );
};

export default NotFound;
