import {
  PhoneIcon,
  ChatBubbleLeftIcon,
  EnvelopeIcon,
  MapPinIcon,
  ClockIcon,
} from "@heroicons/react/24/outline";
import { useLanguage } from "../../context/LanguageContext";

const StoreContactTab = () => {
  const { t } = useLanguage();

  const contactCards = [
    { id: "phone", label: t.phone, Icon: PhoneIcon },
    { id: "whatsapp", label: t.whatsapp, Icon: ChatBubbleLeftIcon },
    { id: "email", label: t.email, Icon: EnvelopeIcon },
    { id: "address", label: t.address, Icon: MapPinIcon },
    { id: "hours", label: t.openingHours, Icon: ClockIcon },
  ];

  return (
    <section className="mx-auto w-full max-w-7xl py-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-brand dark:text-primary">
            {t.contact}
          </p>
          <h2 className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
            {t.contactDetails}
          </h2>
        </div>

        <p className="text-sm text-stone-500 dark:text-gray-400">
          {t.contactIntro}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {contactCards.map(({ id, label, Icon }) => (
          <article
            key={id}
            className="min-h-48 rounded-xl border border-stone-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-900"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10 text-brand dark:text-primary">
              <Icon className="h-5 w-5" />
            </span>

            <h3 className="mt-4 text-sm text-stone-500 dark:text-gray-400">
              {label}
            </h3>

            {/* نضيف قيمة التواصل هنا لاحقاً */}
          </article>
        ))}
      </div>
    </section>
  );
};

export default StoreContactTab;
