import { Container, Row, Col, Button } from "react-bootstrap";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import './HeroSection.css';

const slides = [
  {
    id: 1,
    title: "Canon camera",
    description: "Capture your favorite moments",
    image: "src/assets/images/camera-hero.png",
  },
  {
    id: 2,
    title: "Laptop deals",
    description: "Find the right laptop for your work",
    image: "src/assets/images/electro3.png",
  },
  {
    id: 3,
    title: "Gaming accessories",
    description: "Upgrade your gaming setup",
    image: "src/assets/images/electro2.png",
  },
];

const HeroSection = () => {
  return (
  <section className="hero-slider py-4">
      <Container>
        <Swiper
          modules={[Pagination, Autoplay]}
          pagination={{ clickable: true }}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          loop
        >
          {slides.map((slide) => (
            <SwiperSlide key={slide.id}>
              <Row className="align-items-center g-4 py-4">
                <Col md={6}>
                  <h1 className="fw-bold">{slide.title}</h1>
                  <p className="text-secondary">{slide.description}</p>
                  <div className="d-flex gap-2">
                    <Button variant="warning">Shop now</Button>
                    <Button variant="outline-secondary">View more</Button>
                  </div>
                </Col>

                <Col md={6} className="text-center">
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="img-fluid hero-slider__image"
                  />
                </Col>
              </Row>
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </section>
  );
};

export default HeroSection;