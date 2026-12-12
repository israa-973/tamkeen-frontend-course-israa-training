import { Container } from "react-bootstrap";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "./BrandSlider.css";

const logos = [
  { id: 1, src: "/src/assets/images/brand-8.png", alt: "Brand 1" },
  { id: 2, src: "/src/assets/images/brand-4.png", alt: "Brand 2" },
  { id: 3, src: "/src/assets/images/brand-5.png", alt: "Brand 3" },
  { id: 4, src: "/src/assets/images/brand-6.png", alt: "Brand 4" },
  { id: 5, src: "/src/assets/images/brand-7.png", alt: "Brand 5" },
];

const BrandSlider = () => {
  return (
    <Container className="py-4">
      <Swiper
        className="brand-swiper"
        modules={[Pagination, Autoplay]}
        autoplay={{
          delay: 1000,
          disableOnInteraction: false,
        }}
        loop
        spaceBetween={24}
        slidesPerView={2}
        breakpoints={{
          576: { slidesPerView: 3 },
          768: { slidesPerView: 4 },
          992: { slidesPerView: 5 },
        }}
      >
        {logos.map((logo) => (
          <SwiperSlide key={logo.id}>
            <div className="brand-logo-wrap">
              <img src={logo.src} alt={logo.alt} className="brand-logo" />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </Container>
  );
};

export default BrandSlider;