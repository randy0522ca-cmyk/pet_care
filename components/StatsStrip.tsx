import { stats } from "@/lib/content";

export function StatsStrip() {
  return (
    <aside className="bg-teal text-white" aria-label="门店数据">
      <div className="mx-auto grid w-[min(1180px,calc(100%_-_32px))] grid-cols-2 gap-3 py-5 lg:grid-cols-4">
        {stats.map((item) => (
          <div className="rounded-[8px] border border-white/20 bg-white/10 px-5 py-4 text-center" key={item.label}>
            <strong className="block text-3xl font-black">{item.value}</strong>
            <span className="text-sm text-white/82">{item.label}</span>
          </div>
        ))}
      </div>
    </aside>
  );
}
