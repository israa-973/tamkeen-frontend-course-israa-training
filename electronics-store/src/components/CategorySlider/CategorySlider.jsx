import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { Container } from 'react-bootstrap';

import 'swiper/css';
import 'swiper/css/navigation';
import './CategorySlider.css';

function CategorySlider() {
  return (
    <section className="category-slider">
      <Container>
        <Swiper
        modules={[Navigation]}
        navigation
        spaceBetween={30}
        slidesPerView={1}
        breakpoints={{
          740: { slidesPerView: 2 },
          990: { slidesPerView: 3 },
        }}
      >
        <SwiperSlide>
          <div className="category-card">
            <img src="src/assets/images/electro3.png" alt="Desktop and laptop" className="category-img" />
            <div className="category-info">
              <h3>Desktop laptop</h3>
              <span>(6 items)</span>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="category-card">
            <img src="src/assets/images/camera-hero.png" alt="DSLR camera" className="category-img" />
            <div className="category-info">
              <h3>DSLR camera</h3>
              <span>(6 items)</span>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="category-card">
            <img src="src/assets/images/electro4.png" alt="Speaker" className="category-img" />
            <div className="category-info">
              <h3>Speaker</h3>
              <span>(6 items)</span>
            </div>
          </div>
        </SwiperSlide>

<SwiperSlide>
          <div className="category-card">
            <img src="src/assets/images/electro3.png" alt="Desktop and laptop" className="category-img" />
            <div className="category-info">
              <h3>Desktop laptop</h3>
              <span>(6 items)</span>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="category-card">
            <img src="src/assets/images/camera-hero.png" alt="DSLR camera" className="category-img" />
            <div className="category-info">
              <h3>DSLR camera</h3>
              <span>(6 items)</span>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="category-card">
            <img src="src/assets/images/electro4.png" alt="Speaker" className="category-img" />
            <div className="category-info">
              <h3>Speaker</h3>
              <span>(6 items)</span>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
      </Container>
    </section>
  );
}

export default CategorySlider;
