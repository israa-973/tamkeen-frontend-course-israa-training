import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import { Container } from "react-bootstrap";

import "swiper/css";
import "swiper/css/pagination";
import "./Testimonials.css";

const testimonials = [
  { id: 1, name: "Savannah Nguyen", image: "src/assets/images/person1.png" },
  { id: 2, name: "Esther Howard", image: "src/assets/images/person2.png" },
  { id: 3, name: "Esther Howard", image: "src/assets/images/person3.png" },
  { id: 4, name: "Savannah Nguyen", image: "src/assets/images/person1.png" },
  { id: 5, name: "Esther Howard", image: "src/assets/images/person2.png" },
];

const text =
  "Lorem ipsum dolor sit amet consectetur. Nec sit enim tellus faucibus bibendum ullamcorper. Phasellus tristique aenean at lorem sed scelerisque.";

const Testimonials = () => {
  return (
    <Container className="py-4">
      <Swiper
        className="testimonials-swiper"
        modules={[Pagination]}
        pagination={{ clickable: true }}
        spaceBetween={16}
        slidesPerView={1}
        breakpoints={{
          768: { slidesPerView: 2 },
          992: { slidesPerView: 3 },
        }}
      >
        {testimonials.map((item) => (
          <SwiperSlide key={item.id}>
            <div className="testimonial-card">
              <div className="testimonial-header">
                <span className="testimonial-avatar">
                  <img src={item.image} alt={item.name} />
                </span>
                <h3 className="testimonial-name">{item.name}</h3>
              </div>

              <p className="testimonial-text">{text}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </Container>
  );
};

export default Testimonials;