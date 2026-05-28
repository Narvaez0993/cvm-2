import type { Testimonial as TestimonialEntity } from '../../domain/entities/Testimonial';

export function Testimonial({ testimonial }: { testimonial: TestimonialEntity }) {
  return (
    <section className="section testimonio">
      <div className="wrap">
        <div className="testi-card">
          <div className="testi-avatar">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={testimonial.avatarSrc} alt={testimonial.avatarAlt} />
          </div>
          <div>
            <blockquote className="testi-quote">{testimonial.quote}</blockquote>
            <div className="testi-author">{testimonial.author}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
