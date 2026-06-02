import { services } from "@/lib/content";
import { SectionHeading } from "./SectionHeading";

export function Services() {
  return (
    <section className="py-20" id="services">
      <div className="mx-auto w-[min(1180px,calc(100%_-_32px))]">
        <SectionHeading
          description="从基础清洁到造型美容，每一项都会根据宠物状态调整节奏，减少紧张感。"
          label="SERVICE"
          title="适合不同宠物状态的洗护服务"
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <article className="rounded-[8px] border border-line bg-white p-6 shadow-soft" key={service.title}>
              <span className="mb-5 grid size-13 place-items-center rounded-[8px] bg-soft text-xl font-black text-teal">
                {service.icon}
              </span>
              <h3 className="mb-3 text-xl font-black text-ink">{service.title}</h3>
              <p className="mb-5 text-sm leading-7 text-muted">{service.description}</p>
              <span className="inline-flex rounded-[8px] bg-[#fff2df] px-3 py-1 text-xs font-bold text-[#9b5a12]">
                {service.tag}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
