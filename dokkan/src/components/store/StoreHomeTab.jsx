import Features from "../Features";
import Deals from "../Deals";
import StoreInfo from "../StoreInfo";
import { useLanguage } from "../../context/LanguageContext";

const StoreHomeTab = ({ store }) => {
  const { t } = useLanguage();

  return (
    <>
      <p className="text-gray-600 dark:text-gray-300">
        {store.description || t.noStoresFound}
      </p>

      <Features />

      <Deals
        title={t.storeDeals}
        description={t.storeDealsDescription}
        products={store.products ?? []}
      />

      <StoreInfo store={store} />
    </>
  );
};

export default StoreHomeTab;
