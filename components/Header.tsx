import { navItems } from "@/lib/content";

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-line/90 bg-paper/90 backdrop-blur">
      <nav
        className="mx-auto flex min-h-18 w-[min(1180px,calc(100%_-_32px))] items-center justify-between gap-6 py-3"
        aria-label="主导航"
      >
        <a className="inline-flex items-center gap-3 font-extrabold text-ink" href="#top" aria-label="暖爪宠物洗护首页">
          <span className="grid size-11 place-items-center rounded-[8px] bg-teal text-xl font-black text-white shadow-soft">
            爪
          </span>
          <span className="text-lg">暖爪宠物洗护</span>
        </a>

        <div className="hidden items-center gap-7 text-sm font-semibold text-muted md:flex">
          {navItems.map((item) => (
            <a className="transition hover:text-teal" href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </div>

        <a
          className="inline-flex min-h-11 items-center justify-center rounded-[8px] bg-coral px-5 text-sm font-bold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-[#df6a51]"
          href="#booking"
        >
          预约洗护
        </a>
      </nav>
    </header>
  );
}
