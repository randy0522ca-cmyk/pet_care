import { reviews } from "@/lib/content";
import { SectionHeading } from "./SectionHeading";

export function Reviews() {
  return (
    <section className="bg-[#fff8ec] py-20" id="reviews">
      <div className="mx-auto w-[min(1180px,calc(100%_-_32px))]">
        <SectionHeading
          description="真实体验来自宠物回家后的状态：干净、轻松、愿意下次再来。"
          label="REVIEWS"
          title="主人们喜欢的，是温柔和细致"
        />

        <div className="grid gap-5 md:grid-cols-3">
          {reviews.map((review) => (
            <article className="rounded-[8px] border border-line bg-white p-6 shadow-soft" key={review.name}>
              <div className="mb-4 text-lg text-sun" aria-label="五星评价">
                ★★★★★
              </div>
              <p className="mb-5 leading-8 text-muted">“{review.text}”</p>
              <strong className="text-ink">{review.name}</strong>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
