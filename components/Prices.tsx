import { prices } from "@/lib/content";
import { SectionHeading } from "./SectionHeading";

export function Prices() {
  return (
    <section className="bg-soft py-20" id="prices">
      <div className="mx-auto w-[min(1180px,calc(100%_-_32px))]">
        <SectionHeading
          description="价格会根据体型、毛量、毛结程度和具体服务内容微调，到店前会先确认。"
          label="PRICE"
          title="清晰价目，先沟通再护理"
        />

        <div className="grid gap-5 md:grid-cols-3">
          {prices.map((plan) => (
            <article
              className={`rounded-[8px] border bg-white p-7 shadow-soft ${
                plan.featured ? "border-teal ring-2 ring-teal/12" : "border-line"
              }`}
              key={plan.title}
            >
              <span className="mb-5 inline-flex rounded-[8px] bg-teal px-3 py-1 text-xs font-bold text-white">
                {plan.badge}
              </span>
              <h3 className="mb-2 text-2xl font-black">{plan.title}</h3>
              <p className="mb-6 text-4xl font-black text-teal">
                {plan.price} <small className="text-base text-muted">起</small>
              </p>
              <ul className="space-y-3 text-sm text-muted">
                {plan.features.map((feature) => (
                  <li className="flex gap-3" key={feature}>
                    <span className="mt-1 size-2 rounded-full bg-coral" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
