import { WhatsAppButton } from '@/components/WhatsAppButton';
import { CourseCard } from '@/components/CourseCard';
import { courses } from '@/data/courses';

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="relative section-py section-px overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary/12 via-primary/6 via-accent/8 to-background" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/18 rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-accent/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-secondary/30 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-transparent to-accent/8" />

        <div className="relative container-narrow">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            {/* Фото девушки (Слева) */}
            <div className="w-full lg:w-1/3 animate-fade-in animate-slide-up -ml-16 lg:ml-0">
              <img src="/images/anastasia-nobg.png" alt="Anastasia" className="relative z-10 w-full" />
            </div>

            {/* Речевой пузырь (Справа) */}
            <div className="w-full lg:w-2/3 animate-fade-in animate-slide-up delay-1 -mt-32 sm:-mt-40 ml-16 sm:ml-24 lg:mt-0 lg:ml-0 relative z-20">
              <div className="relative bg-white/80 p-6 md:p-10 rounded-3xl border border-primary/20 shadow-lg speech-bubble-mobile">
                <div className="absolute -left-3 top-1/2 -mt-3 w-6 h-6 bg-white/80 border-l border-b border-primary/20 transform rotate-45 lg:hidden" />
                <p className="text-body-md md:text-body-lg text-foreground font-medium mb-6 text-balance leading-relaxed">
                  "Hola, soy Anastasiia. Profesora de manicura y pedicura con más de 5 años de experiencia. Desde hace más de un año formo a chicas con mi propia metodología exclusiva."
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-start gap-4">
                  <a href="https://wa.me/34613410663?text=Hola%2C%20me%20gustar%C3%ADa%20reservar%20mi%20curso" target="_blank" rel="noopener noreferrer">
                    <button className="btn-premium-primary w-full sm:w-auto">
                      Reservar tu plaza
                    </button>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10 pt-12 animate-fade-in animate-slide-up delay-2">
            <div className="flex items-center gap-2 text-body-sm text-muted-foreground/70">
              <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>Formación 100% individual</span>
            </div>
            <div className="flex items-center gap-2 text-body-sm text-muted-foreground/70">
              <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>Prácticas con modelos reales</span>
            </div>
            <div className="flex items-center gap-2 text-body-sm text-muted-foreground/70">
              <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>Certificado incluido</span>
            </div>
            <div className="flex items-center gap-2 text-body-sm text-muted-foreground/70">
              <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>Soporte post-curso 3 meses</span>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="relative pb-16 md:pb-24 lg:pb-32 section-px">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/30 via-secondary/40 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_40%_at_50%_0%,oklch(0.94_0.05_30_/_0.2),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_30%_at_100%_100%,oklch(0.91_0.06_45_/_0.18),transparent)]" />

        <div className="container-narrow relative">
          <header className="text-center mb-10 md:mb-14">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-body-sm font-medium border border-primary/20 mb-4 animate-fade-in">
              Nuestros programas
            </div>
            <h2 className="text-h1 text-foreground mb-4 animate-fade-in animate-slide-up">
              Cursos diseñados<br />para tu excelencia
            </h2>
            <p className="text-body-lg text-muted-foreground/70 max-w-2xl mx-auto animate-fade-in animate-slide-up delay-1 text-balance">
              Elige el curso que mejor se adapta a tus necesidades. Todos son individuales (solo tú y la profesora).
            </p>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {courses.map((course, index) => (
              <CourseCard key={course.slug} course={course} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="relative py-12 md:py-16 lg:py-20 section-px">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/25 via-secondary/35 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_35%_at_50%_0%,oklch(0.94_0.05_30_/_0.18),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_25%_at_0%_100%,oklch(0.91_0.06_45_/_0.15),transparent)]" />
        <div className="relative container-narrow">
          <header className="text-center mb-10 md:mb-14">
            <h2 className="text-h1 text-foreground mb-4 animate-fade-in animate-slide-up">
              ¿Por qué elegir<br />Creo<span className="text-primary">.Nails</span>?
            </h2>
            <p className="text-body-lg text-muted-foreground/70 max-w-2xl mx-auto animate-fade-in animate-slide-up delay-1">
              No solo enseñamos técnicas, formamos profesionales con confianza y criterio propio.
            </p>
          </header>

          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {[
              { title: "Formato 100% individual", desc: "Solo tú y la profesora. Avanzas a tu ritmo sin presión ni distracciones." },
              { title: "Prácticas con modelos reales", desc: "Aprendes en situación real desde el primer día." },
              { title: "Soporte post-curso 3 meses", desc: "Te acompañamos 3 meses resolviendo dudas." },
              { title: "Horarios flexibles", desc: "Tú eliges las fechas que mejor se adapten a tu agenda." },
              { title: "Certificado + Portfolio", desc: "Recibes certificado oficial y ayuda para crear tu portfolio." },
              { title: "Materiales incluidos", desc: "No traigas nada. Ponemos a tu disposición todos los productos." }
            ].map((benefit, index) => (
              <li key={index} className="card-premium p-7 md:p-8 animate-fade-in animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                <h3 className="text-h3 text-foreground mb-3">{benefit.title}</h3>
                <p className="text-body-sm text-muted-foreground/80 leading-relaxed">{benefit.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative section-py section-px">
        <div className="container-narrow">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-primary/15 via-accent/20 to-secondary/30 border border-primary/10 shadow-xl shadow-primary/5 p-8 md:p-16 text-center">
             <h2 className="text-h1 text-foreground mb-4">¿Lista para transformar tu carrera?</h2>
             <a href="https://wa.me/34613410663" className="btn-premium-primary text-lg mt-6">Reservar mi plaza por WhatsApp</a>
          </div>
        </div>
      </section>

      <WhatsAppButton />
    </main>
  );
}
