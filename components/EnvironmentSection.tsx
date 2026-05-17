"use client";

import { useEffect, useState } from "react";

const slides = [
  {
    src: "/assets/shop-reception.png",
    alt: "茸茸小屋高端接待与宠物用品陈列区",
    title: "接待与精品零售区",
    description:
      "温润木饰面、石材柜台和柔和灯带，营造干净、克制、有质感的到店第一印象。",
  },
  {
    src: "/assets/shop-washroom.png",
    alt: "茸茸小屋独立宠物洗护区",
    title: "独立洗护清洁区",
    description:
      "防滑地面、玻璃隔断和专业洗护设备，减少交叉干扰，让洗护流程更稳定。",
  },
  {
    src: "/assets/shop-styling.png",
    alt: "茸茸小屋宠物造型精修区",
    title: "造型精修护理区",
    description:
      "低噪吹干、可调节美容台和分区工具收纳，适合长时间精修与皮毛护理。",
  },
];

export function EnvironmentSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const showSlide = (index: number) => {
    setCurrentSlide((index + slides.length) % slides.length);
  };

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentSlide((slide) => (slide + 1) % slides.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, [currentSlide]);

  return (
    <section className="environment" id="environment">
      <div className="section-inner">
        <div className="section-head">
          <h2>店内环境</h2>
          <p>
            以中国高端宠物洗护店的空间标准打造，分区清晰、动线安静，兼顾展示、清洁和宠物情绪舒缓。
          </p>
        </div>
        <div className="env-carousel" aria-label="店内环境轮播图">
          <div
            className="env-track"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {slides.map((slide) => (
              <article className="env-slide" key={slide.src}>
                <img src={slide.src} alt={slide.alt} />
                <div className="env-caption">
                  <h3>{slide.title}</h3>
                  <p>{slide.description}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="env-controls" aria-label="轮播控制">
            <button
              className="env-arrow"
              type="button"
              onClick={() => showSlide(currentSlide - 1)}
              aria-label="上一张"
            >
              ‹
            </button>
            <button
              className="env-arrow"
              type="button"
              onClick={() => showSlide(currentSlide + 1)}
              aria-label="下一张"
            >
              ›
            </button>
          </div>
          <div className="env-dots" aria-label="选择环境图片">
            {slides.map((slide, index) => (
              <button
                className={`env-dot${index === currentSlide ? " is-active" : ""}`}
                type="button"
                onClick={() => showSlide(index)}
                aria-label={slide.title}
                key={slide.src}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
