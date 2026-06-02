import { processSteps } from "@/lib/content";

export function Process() {
  return (
    <section className="py-20" id="process">
      <div className="mx-auto grid w-[min(1180px,calc(100%_-_32px))] gap-9 lg:grid-cols-[0.86fr_1.14fr] lg:items-center">
        <div className="rounded-[8px] bg-teal p-8 text-white shadow-soft">
          <p className="mb-3 text-xs font-black uppercase text-sun">PROCESS</p>
          <h2 className="mb-5 text-3xl font-black leading-tight md:text-5xl">每一步都让宠物更放松</h2>
          <p className="mb-7 leading-8 text-white/84">
            我们不赶时间，不粗暴处理。洗护前先了解宠物状态，过程中持续观察，让护理体验更安心。
          </p>
          <a className="inline-flex min-h-12 items-center rounded-[8px] bg-coral px-6 font-bold text-white shadow-soft transition hover:-translate-y-0.5" href="#booking">
            咨询适合方案
          </a>
        </div>

        <ol className="space-y-4">
          {processSteps.map((step) => (
            <li className="grid grid-cols-[56px_minmax(0,1fr)] gap-4 rounded-[8px] border border-line bg-white p-5 shadow-soft" key={step.number}>
              <span className="text-2xl font-black text-coral">{step.number}</span>
              <span>
                <strong className="mb-1 block text-lg text-ink">{step.title}</strong>
                <span className="text-sm leading-7 text-muted">{step.description}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
