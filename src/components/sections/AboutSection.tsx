import { PROFILE } from '@/data/portfolio';
import { FadeIn } from '@/components/motion';

export function AboutSection() {
  return (
    <section id="about" className="border-x border-line">
      <div className="border-b border-line px-4 py-3">
        <h2 className="text-2xl font-medium tracking-tight text-foreground sm:text-[26px]">
          About
        </h2>
      </div>

      <FadeIn>
        <div className="space-y-3 px-4 py-5">
          {PROFILE.aboutBullets.map((line, idx) => (
            <p
              key={idx}
              className="text-sm leading-relaxed text-muted-foreground"
            >
              {line}
            </p>
          ))}
        </div>
      </FadeIn>
    </section>
  );
}
