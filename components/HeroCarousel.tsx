"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { heroSlides } from "@/lib/content";

export function HeroCarousel() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 4800);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="relative isolate min-h-[calc(100vh-72px)] overflow-hidden bg-ink text-white" aria-label="暖爪宠物洗护首屏">
      {heroSlides.map((slide, index) => (
        <Image
          alt={slide.alt}
          className={`absolute inset-0 -z-20 size-full object-cover transition duration-700 ${
            activeSlide === index ? "scale-100 opacity-100" : "scale-105 opacity-0"
          }`}
          fill
          key={slide.src}
          priority={index === 0}
          sizes="100vw"
          src={slide.src}
        />
      ))}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(15,42,45,0.78),rgba(15,42,45,0.38),rgba(15,42,45,0.18))]" />

      <div className="mx-auto flex min-h-[calc(100vh-72px)] w-[min(1180px,calc(100%_-_32px))] items-center py-16">
        <div className="max-w-3xl">
          <p className="mb-4 inline-flex rounded-[8px] bg-white/15 px-4 py-2 text-sm font-bold text-white backdrop-blur">
            专业洗护 · 温柔美容 · 当日预约
          </p>
          <h1 className="mb-6 max-w-3xl text-5xl font-black leading-tight text-white md:text-7xl">
            把每一次洗护，变成宠物安心的小假期
          </h1>
          <p className="mb-8 max-w-2xl text-lg leading-8 text-white/86">
            暖爪宠物洗护为猫咪和小中大型犬提供温柔洗澡、造型美容、皮毛舒缓护理与一对一照看，让毛孩子干净、舒适、好心情回家。
          </p>

          <div className="mb-8 flex flex-wrap gap-3">
            <a className="inline-flex min-h-12 items-center rounded-[8px] bg-coral px-6 font-bold text-white shadow-soft transition hover:-translate-y-0.5" href="#booking">
              立即预约
            </a>
            <a className="inline-flex min-h-12 items-center rounded-[8px] border border-white/65 bg-white/12 px-6 font-bold text-white backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/20" href="#prices">
              查看价目
            </a>
          </div>

          <ul className="mb-8 grid max-w-3xl grid-cols-1 gap-3 text-sm font-semibold text-white/90 sm:grid-cols-3" aria-label="门店亮点">
            <li className="rounded-[8px] border border-white/18 bg-white/12 px-4 py-3 backdrop-blur">透明价目，无隐形消费</li>
            <li className="rounded-[8px] border border-white/18 bg-white/12 px-4 py-3 backdrop-blur">独立消毒工具与毛巾</li>
            <li className="rounded-[8px] border border-white/18 bg-white/12 px-4 py-3 backdrop-blur">洗护后护理建议</li>
          </ul>

          <div className="flex gap-3" aria-label="店内环境轮播控制">
            {heroSlides.map((slide, index) => (
              <button
                aria-label={`查看${slide.label}`}
                className={`h-3 rounded-full transition ${
                  activeSlide === index ? "w-9 bg-sun" : "w-3 bg-white/55 hover:bg-white"
                }`}
                key={slide.src}
                onClick={() => setActiveSlide(index)}
                type="button"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
