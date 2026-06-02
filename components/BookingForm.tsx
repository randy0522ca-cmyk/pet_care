"use client";

import { FormEvent, useState } from "react";
import { contactItems } from "@/lib/content";

export function BookingForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <section className="bg-soft py-20" id="booking">
      <div className="mx-auto grid w-[min(1180px,calc(100%_-_32px))] gap-9 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
        <div>
          <p className="mb-3 text-xs font-black uppercase text-coral">BOOKING</p>
          <h2 className="mb-5 text-3xl font-black leading-tight text-ink md:text-5xl">预约一个舒服的洗护时段</h2>
          <p className="mb-7 leading-8 text-muted">
            留下宠物信息和希望到店时间，我们会尽快确认可预约档期。急需洗护可直接拨打门店电话。
          </p>
          <ul className="space-y-3">
            {contactItems.map((item) => (
              <li className="flex items-center justify-between gap-5 rounded-[8px] border border-line bg-white px-5 py-4 shadow-soft" key={item.label}>
                <span className="text-sm text-muted">{item.label}</span>
                <strong className="text-right text-ink">{item.value}</strong>
              </li>
            ))}
          </ul>
        </div>

        <form className="grid gap-4 rounded-[8px] border border-line bg-white p-7 shadow-soft sm:grid-cols-2" onSubmit={handleSubmit}>
          <div>
            <label className="mb-2 block text-sm font-bold text-ink" htmlFor="name">
              主人姓名
            </label>
            <input
              className="min-h-12 w-full rounded-[8px] border border-line bg-paper px-4 text-ink outline-none transition focus:border-teal focus:ring-4 focus:ring-teal/10"
              id="name"
              name="name"
              placeholder="例如：王女士"
              required
              type="text"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-bold text-ink" htmlFor="phone">
              联系电话
            </label>
            <input
              className="min-h-12 w-full rounded-[8px] border border-line bg-paper px-4 text-ink outline-none transition focus:border-teal focus:ring-4 focus:ring-teal/10"
              id="phone"
              name="phone"
              placeholder="例如：138 0000 0000"
              required
              type="tel"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-bold text-ink" htmlFor="pet">
              宠物类型
            </label>
            <select className="min-h-12 w-full rounded-[8px] border border-line bg-paper px-4 text-ink outline-none transition focus:border-teal focus:ring-4 focus:ring-teal/10" id="pet" name="pet" required>
              <option value="">请选择</option>
              <option>小型犬</option>
              <option>中大型犬</option>
              <option>猫咪</option>
              <option>幼宠</option>
            </select>
          </div>
          <div>
            <label className="mb-2 block text-sm font-bold text-ink" htmlFor="service">
              预约服务
            </label>
            <select className="min-h-12 w-full rounded-[8px] border border-line bg-paper px-4 text-ink outline-none transition focus:border-teal focus:ring-4 focus:ring-teal/10" id="service" name="service" required>
              <option value="">请选择</option>
              <option>基础香波洗护</option>
              <option>轻奢全护理</option>
              <option>造型美容精修</option>
              <option>皮毛舒缓护理</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="mb-2 block text-sm font-bold text-ink" htmlFor="time">
              希望到店时间
            </label>
            <input
              className="min-h-12 w-full rounded-[8px] border border-line bg-paper px-4 text-ink outline-none transition focus:border-teal focus:ring-4 focus:ring-teal/10"
              id="time"
              name="time"
              placeholder="例如：本周六下午 3 点"
              required
              type="text"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-2 block text-sm font-bold text-ink" htmlFor="note">
              宠物情况
            </label>
            <textarea
              className="min-h-28 w-full resize-y rounded-[8px] border border-line bg-paper px-4 py-3 text-ink outline-none transition focus:border-teal focus:ring-4 focus:ring-teal/10"
              id="note"
              name="note"
              placeholder="例如：怕吹风、皮肤敏感、毛结较多、需要修脚型"
            />
          </div>

          {submitted ? (
            <div className="sm:col-span-2 rounded-[8px] border border-leaf/35 bg-leaf/12 px-4 py-3 text-sm font-bold text-[#3e7139]">
              预约信息已记录，请等待门店联系确认。
            </div>
          ) : null}

          <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
            <button className="inline-flex min-h-12 items-center rounded-[8px] bg-coral px-6 font-bold text-white shadow-soft transition hover:-translate-y-0.5" type="submit">
              提交预约
            </button>
            <p className="text-sm text-muted">表单为静态演示，可接入真实预约系统或客服二维码。</p>
          </div>
        </form>
      </div>
    </section>
  );
}
