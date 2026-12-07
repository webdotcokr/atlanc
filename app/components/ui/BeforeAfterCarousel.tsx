"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import BeforeAfterSlider from "./BeforeAfterSlider";

const PAIRS = Array.from({ length: 8 }, (_, i) => ({
  before: `ba/ba-${i + 1}-before.webp`,
  after: `ba/ba-${i + 1}-after.webp`,
}));

export default function BeforeAfterCarousel() {
  return (
    <div className="relative max-md:px-5">
      <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={16}
        slidesPerView={1}
        breakpoints={{ 768: { slidesPerView: 3, spaceBetween: 24 } }}
        navigation={{ prevEl: ".ba-swiper-prev", nextEl: ".ba-swiper-next" }}
        pagination={{ clickable: true, el: ".ba-swiper-pagination" }}
        noSwipingClass="ba-no-swipe"
      >
        {PAIRS.map((p, i) => (
          <SwiperSlide key={i}>
            {/* 비포/애프터 드래그가 슬라이드 넘김과 겹치지 않게 스와이프 제외 */}
            <div className="ba-no-swipe">
              <BeforeAfterSlider
                beforeImage={p.before}
                afterImage={p.after}
                beforeLabel="BEFORE"
                afterLabel="AFTER"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="ba-swiper-prev absolute left-2 min-[1600px]:left-[-60px] top-1/2 -translate-y-1/2 cursor-pointer z-10 max-md:left-[-2px]">
        <img src="/slide-arrow-1.svg" alt="이전" className="w-[21px] max-md:w-4" />
      </div>
      <div className="ba-swiper-next absolute right-2 min-[1600px]:right-[-60px] top-1/2 -translate-y-1/2 cursor-pointer z-10 max-md:right-[-2px]">
        <img src="/slide-arrow-1.svg" alt="다음" className="w-[21px] rotate-180 max-md:w-4" />
      </div>
      <div
        className="ba-swiper-pagination !static mt-6 flex justify-center"
        style={{
          ["--swiper-pagination-color" as string]: "#26E45C",
          ["--swiper-pagination-bullet-inactive-color" as string]: "#ffffff",
          ["--swiper-pagination-bullet-inactive-opacity" as string]: "0.4",
        }}
      />
    </div>
  );
}
