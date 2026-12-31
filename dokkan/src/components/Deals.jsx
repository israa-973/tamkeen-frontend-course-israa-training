import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  HeartIcon,
} from "@heroicons/react/24/outline";
import { HeartIcon as HeartSolidIcon } from "@heroicons/react/24/solid";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import AddToCartButton from "./AddToCartButton";
import { useLanguage } from "../context/LanguageContext";
import { useCart } from "../context/CartContext";
import { imageURL } from "../services/storesApi";

const Deals = ({ title, description, products = [] }) => {
  const { t, dir } = useLanguage();
  const { addToCart, removeFromCart, getCartQuantity } = useCart();

  const [favoriteIds, setFavoriteIds] = useState([]);

  const toggleFavorite = (productId) => {
    setFavoriteIds((currentIds) =>
      currentIds.includes(productId)
        ? currentIds.filter((id) => id !== productId)
        : [...currentIds, productId],
    );
  };
  return (
    <section
      id="deals"
      className="mx-auto mt-12 max-w-7xl w-full bg-cream dark:bg-gray-900 py-8 px-4 rounded-2xl"
    >
      <h2 className="text-brand dark:text-primary">{title}</h2>
      <p className="text-2xl font-bold my-5 text-gray-900 dark:text-white">
        {description}
      </p>

      <Swiper
        className="deals-swiper mb-8"
        key={dir}
        dir={dir}
        modules={[Navigation, Pagination]}
        navigation={{
          prevEl: ".deals-prev",
          nextEl: ".deals-next",
        }}
        spaceBetween={16}
        slidesPerView={2.3}
        pagination={{
          el: ".deals-pagination",
          clickable: true,
          bulletClass:
            "swiper-pagination-bullet !mx-1 !h-1.5 !w-1.5 !rounded-full !bg-gray-300 !opacity-100",
          bulletActiveClass:
            "swiper-pagination-bullet-active !w-6 !bg-gray-900 dark:!bg-white",
        }}
        breakpoints={{
          640: { slidesPerView: 2 },
          768: { slidesPerView: 3 },
          1024: { slidesPerView: 4 },
          1280: { slidesPerView: 5 },
        }}
      >
        {products.length > 0 ? (
          products.map((product) => (
            <SwiperSlide key={product.id ?? product.name} className="h-auto">
              <div className="flex h-full flex-col overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900">
                <div className="relative">
                  <img
                    src={imageURL(product.image)}
                    alt={product.name}
                    className="h-48 w-full object-cover"
                  />
                  <div className="absolute bottom-3 inset-e-3">
                    <AddToCartButton
                      quantity={getCartQuantity(product.id)}
                      addLabel={t.addToCart}
                      removeLabel={t.removeFromCart}
                      onAdd={() => addToCart(product)}
                      onRemove={() => removeFromCart(product.id)}
                    />
                  </div>

                  {product.hasOffer && (
                    <span className="absolute inset-s-3 top-3 rounded-lg bg-red-500 px-3 py-1 text-xs font-bold text-white">
                      {product.discountPercent
                              ? t.discountPercent.replace("{percent}", String(product.discountPercent))
                        : t.specialOffer}
                    </span>
                  )}

                  {product.stock === 0 && (
                    <span className="absolute inset-0 flex items-center justify-center bg-white/50 text-sm font-bold dark:bg-black/50">
                      <span className="rounded-lg bg-black p-2 text-white dark:bg-white/80 dark:text-black">
                        {t.soldOut}
                      </span>
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => toggleFavorite(product.id)}
                    aria-label={
                      favoriteIds.includes(product.id)
                        ? "Remove from favorites"
                        : "Add to favorites"
                    }
                    aria-pressed={favoriteIds.includes(product.id)}
                    className="absolute inset-e-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-gray-700 shadow-sm transition hover:scale-105 hover:text-red-500"
                  >
                    {favoriteIds.includes(product.id) ? (
                      <HeartSolidIcon className="h-5 w-5 text-red-500" />
                    ) : (
                      <HeartIcon className="h-5 w-5" />
                    )}
                  </button>
                </div>

                <div className="flex flex-1 flex-col p-4">
                  <div>
                    <div className="mb-2 flex items-center gap-2">
                      {product.store?.logo ? (
                        <img
                          src={imageURL(product.store.logo)}
                          alt=""
                          className="h-7 w-7 rounded-full border border-gray-200 object-cover dark:border-gray-700"
                        />
                      ) : (
                        <span
                          className="flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold text-white"
                          style={{
                            backgroundColor:
                              product.store?.primaryColor || "#96603C",
                          }}
                        >
                          {" "}
                          {product.store?.name?.charAt(0) ?? "?"}
                        </span>
                      )}

                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {product.store?.name}
                      </p>
                    </div>

                    <h3 className="mt-1 font-semibold text-gray-900 dark:text-white">
                      {product.name}
                    </h3>
                  </div>

                  <div className="mt-auto pt-4">
                    <p className="font-bold text-gray-900 dark:text-white">
                      SP{" "}
                      {Number(product.finalPrice ?? product.price).toFixed(2)}
                      {product.hasOffer && (
                        <span className="ms-2 text-sm font-normal text-gray-500 line-through">
                          SP {Number(product.price).toFixed(2)}
                        </span>
                      )}
                    </p>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span
                        key={star}
                        className={
                          star <= (product.ratingAvg ?? 0)
                            ? "text-amber-400"
                            : "text-gray-300"
                        }
                      >
                        ★
                      </span>
                    ))}
                    <span className="ms-2 text-sm text-gray-500 dark:text-gray-400">
                      ({product.ratingCount ?? 0})
                    </span>
                    <div
                      className="flex"
                      aria-label={`Rating: ${product.ratingAvg ?? 0} out of 5`}
                    ></div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))
        ) : (
          <p className="py-6 text-sm text-stone-600 dark:text-gray-300">
            {t.noProducts}
          </p>
        )}
      </Swiper>
      <div className="mt-4 flex items-center justify-between">
        <div className="deals-pagination swiper-pagination static! w-auto!" />
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="deals-prev flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 text-gray-800 hover:bg-gray-100 dark:border-gray-700 dark:text-white dark:hover:bg-gray-800"
            aria-label="Previous products"
          >
            <ArrowLeftIcon className="h-5 w-5 rtl:rotate-180" />
          </button>

          <button
            type="button"
            className="deals-next flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 text-gray-800 hover:bg-gray-100 dark:border-gray-700 dark:text-white dark:hover:bg-gray-800"
            aria-label="Next products"
          >
            <ArrowRightIcon className="h-5 w-5 rtl:rotate-180" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Deals;
