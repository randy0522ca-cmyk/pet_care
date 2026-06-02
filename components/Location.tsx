import Image from "next/image";
import { locationItems } from "@/lib/content";
import { SectionHeading } from "./SectionHeading";

export function Location() {
  return (
    <section className="py-20" id="location">
      <div className="mx-auto w-[min(1180px,calc(100%_-_32px))]">
        <SectionHeading
          description="门店位于 Mississauga，适合周边社区日常洗护、造型美容和临时护理预约。"
          label="LOCATION"
          title="到店方便，预约更安心"
        />

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.32fr)_minmax(280px,0.68fr)] lg:items-center">
          <figure className="overflow-hidden rounded-[8px] border border-line bg-white shadow-soft">
            <div className="relative aspect-[16/10]">
              <Image
                alt="暖爪宠物洗护位于 5280 Solar Drive, Mississauga 的可爱风格门店位置地图"
                className="object-cover"
                fill
                sizes="(min-width: 1024px) 66vw, 100vw"
                src="/assets/store-location-map.png"
              />
            </div>
            <figcaption className="border-t border-line px-5 py-3 text-sm text-muted">
              示意地图根据门店周边路网绘制，实际路线请以导航软件为准。
            </figcaption>
          </figure>

          <div className="rounded-[8px] bg-teal p-7 text-white shadow-soft">
            <p className="mb-3 text-xs font-black uppercase text-sun">VISIT US</p>
            <h3 className="mb-5 text-3xl font-black leading-tight">5280 Solar Drive, Mississauga</h3>
            <ul className="mb-7 space-y-4">
              {locationItems.map((item) => (
                <li className="grid grid-cols-[42px_minmax(0,1fr)] gap-3" key={item.title}>
                  <span className="grid size-10 place-items-center rounded-[8px] bg-white/14 font-black text-sun">
                    {item.title.slice(0, 1)}
                  </span>
                  <span>
                    <strong className="block">{item.title}</strong>
                    <span className="text-sm leading-7 text-white/82">{item.text}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              <a className="inline-flex min-h-12 items-center rounded-[8px] bg-coral px-6 font-bold text-white shadow-soft transition hover:-translate-y-0.5" href="#booking">
                预约到店
              </a>
              <a
                className="inline-flex min-h-12 items-center rounded-[8px] border border-white/55 bg-white/12 px-6 font-bold text-white transition hover:-translate-y-0.5 hover:bg-white/20"
                href="https://www.google.com/maps/search/?api=1&query=5280%20Solar%20Drive%2C%20Mississauga"
                rel="noopener"
                target="_blank"
              >
                打开导航
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
