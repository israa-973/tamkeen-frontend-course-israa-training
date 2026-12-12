import { Container } from "react-bootstrap";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import newsImage1 from "../../assets/images/news1.png";
import newsImage2 from "../../assets/images/news2.png";

import "swiper/css";
import "swiper/css/pagination";
import "./LatestNews.css";

const newsItems = [
  { id: 1, image: newsImage1 },
  { id: 2, image: newsImage2 },
  { id: 3, image: newsImage1 },
  { id: 4, image: newsImage2 },
  { id: 5, image: newsImage1 },
  { id: 6, image: newsImage2 },
];

const LatestNews = () => {
  return (
    <Container className="latest-news-section py-4">
      <div className="latest-news-header">
        <h2>Latest news</h2>

        <button type="button" className="latest-news-view-all">
          View all
        </button>
      </div>

      <Swiper
        className="latest-news-swiper"
        modules={[Pagination]}
        pagination={{ clickable: true }}
        spaceBetween={20}
        slidesPerView={1}
        slidesPerGroup={1}
        breakpoints={{
          992: {
            slidesPerView: 2,
          },
        }}
      >
        {newsItems.map((item) => (
          <SwiperSlide key={item.id}>
            <article className="news-card">
              <img
                src={item.image}
                alt="Electronic product"
                className="news-image"
              />

              <div className="news-content">
                <span className="news-date">22,oct,2021</span>

                <h3 className="news-title">
                  Who avoids a pain that produces?
                </h3>

                <p className="news-description">
                  Lorem ipsum dolor sit amet consectetur. Nec sit enim tellus
                  faucibus bibendum ullamcorper. Phasellus tristique aenean at
                  lorem sed scelerisque.
                </p>

                <p className="news-author">By spacing tech</p>
              </div>
            </article>
          </SwiperSlide>
        ))}
      </Swiper>
    </Container>
  );
};

export default LatestNews;