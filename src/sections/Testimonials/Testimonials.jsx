import clsx from 'clsx'
import Reveal from '@/components/ui/Reveal'
import { StarIcon } from '@/components/icons'
import { testimonials } from '@/data/testimonials'
import styles from './Testimonials.module.css'

function TestimonialCard({ testimonial, hidden }) {
  return (
    <figure className={styles.card} aria-hidden={hidden || undefined}>
      <div className={styles.stars}>
        {Array.from({ length: 5 }, (_, i) => (
          <StarIcon key={i} />
        ))}
      </div>
      <blockquote className={styles.quote}>“{testimonial.quote}”</blockquote>
      <figcaption className={styles.author}>
        <img src={testimonial.avatar} alt="" />
        <div>
          <p className={styles.name}>{testimonial.name}</p>
          <p className={styles.meta}>{testimonial.meta}</p>
        </div>
      </figcaption>
    </figure>
  )
}

export default function Testimonials() {
  return (
    <section className={styles.section}>
      <Reveal as="h2" className={clsx('container', styles.title)}>
        What our members say
      </Reveal>

      <Reveal className={styles.marquee} delay={0.1}>
        <div className={styles.track}>
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.name} testimonial={testimonial} />
          ))}
          {testimonials.map((testimonial) => (
            <TestimonialCard key={`${testimonial.name}-clone`} testimonial={testimonial} hidden />
          ))}
        </div>
      </Reveal>
    </section>
  )
}
