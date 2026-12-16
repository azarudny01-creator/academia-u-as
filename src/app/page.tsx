import { WhatsAppButton } from '@/components/WhatsAppButton';
import { CourseCard } from '@/components/CourseCard';
import { courses } from '@/data/courses';

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="relative section-py section-px overflow-hidden">
        {/* Enhanced warm gradient from header down - stronger & warmer */}
        <div className="absolute inset-0 bg-gradient-to-b
          from-primary/12 via-primary/6
          via-accent/8
          to-background" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/18 rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-accent/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-secondary/30 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-transparent to-accent/8" />

        <div className="relative container-narrow text-center">
          <div className="max-w-4xl mx-auto space-y-8">
            <h1 className="text-display text-foreground animate-fade-in animate-slide-up">
              Hola, soy Anastasia.
            </h1>

            <p className="text-body-lg text-muted-foreground/80 max-w-3xl mx-auto animate-fade-in animate-slide-up delay-1 text-balance">
              Maestra de manicura y pedicura con más de 5 años de experiencia.
              Desde hace más de un año formo a chicas con mi propia metodología exclusiva.
            </p>

            <p className="text-body-lg text-muted-foreground/70 max-w-3xl mx-auto animate-fade-in animate-slide-up delay-2 text-balance">
              Todos mis cursos son 100% individuales: resuelves todas tus dudas directamente conmigo, sin grupo.
              Mis cursos están llenos de práctica en modelos reales. Después del curso podrás trabajar de forma independiente.
            </p>

            <p className="text-body text-muted-foreground/70 max-w-3xl mx-auto animate-fade-in animate-slide-up delay-3 text-balance">
              Proporciono todos los materiales, herramientas y equipo. Tú solo tienes que aprender y disfrutar.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in animate-slide-up delay-4">
              <a href="https://wa.me/34613410663?text=Hola%2C%20me%20gustar%C3%ADa%20reservar%20mi%20curso" target="_blank" rel="noopener noreferrer">
                <button className="btn-premium-primary w-full sm:w-auto">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
                  </svg>
                  Reservar tu plaza
                </button>
              </a>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10 pt-4 animate-fade-in animate-slide-up delay-5">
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
        </div>
      </section>

      {/* Courses Section - reduced top gap */}
      <section className="relative pb-16 md:pb-24 lg:pb-32 section-px">
        {/* Stronger warm gradient for courses section */}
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
              Elige el curso que mejor se adapta a tus necesidades. Todos son individuales
              (solo tú y la profesora), tú eliges las fechas y practicas con modelos reales.
            </p>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {courses.map((course, index) => (
              <CourseCard key={course.slug} course={course} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section - reduced top gap */}
      <section className="relative py-12 md:py-16 lg:py-20 section-px">
        {/* Stronger warm gradient for benefits section */}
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
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                ),
                title: "Formato 100% individual",
                desc: "Solo tú y la profesora. Avanzas a tu ritmo sin presión ni distracciones, con atención total a tus necesidades."
              },
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                  </svg>
                ),
                title: "Prácticas con modelos reales",
                desc: "Aprendes en situación real desde el primer día. No solo manos de práctica: clientes reales, casos reales, resultados reales."
              },
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                ),
                title: "Soporte post-curso 3 meses",
                desc: "Tu formación no termina el último día. Te acompañamos 3 meses resolviendo dudas, revisando trabajos y guiando tus primeros pasos."
              },
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                title: "Horarios flexibles",
                desc: "Tú eliges las fechas que mejor se adapten a tu agenda. Formación a tu medida, sin horarios rígidos ni grupos."
              },
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </svg>
                ),
                title: "Certificado + Portfolio",
                desc: "Recibes certificado oficial y ayuda para crear tu portfolio profesional con fotos de calidad para Instagram y CV."
              },
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                title: "Materiales incluidos",
                desc: "No traigas nada. Ponemos a tu disposición todos los productos, herramientas y materiales profesionales durante el curso."
              }
            ].map((benefit, index) => (
              <li key={index} className="card-premium p-7 md:p-8 animate-fade-in animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-5 transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-105">
                  {benefit.icon}
                </div>
                <h3 className="text-h3 text-foreground mb-3">{benefit.title}</h3>
                <p className="text-body-sm text-muted-foreground/80 leading-relaxed">{benefit.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA Section - blends with page gradient, card is independent */}
      <section className="relative section-py section-px">
        {/* Section background continues the page's soft gradient - no harsh transition */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/25 via-secondary/35 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_45%_at_50%_0%,oklch(0.94_0.05_30_/_0.18),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_35%_at_100%_100%,oklch(0.91_0.06_45_/_0.15),transparent)]" />

        <div className="container-narrow">
          {/* Card with its own soft warm color - independent of page gradient */}
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-primary/15 via-accent/20 to-secondary/30 border border-primary/10 shadow-xl shadow-primary/5">
            <div className="relative p-8 md:p-12 lg:p-16 text-center">
              <div className="max-w-2xl mx-auto space-y-6">
                <h2 className="text-h1 text-foreground mb-4 animate-fade-in animate-slide-up">
                  ¿Lista para transformar tu carrera?
                </h2>
                <p className="text-body-lg text-muted-foreground/80 animate-fade-in animate-slide-up delay-1 text-balance">
                  Las plazas son limitadas para garantizar la calidad de la formación individual.
                  Reserva la tuya hoy y empieza cuando tú quieras.
                </p>
                <a
                  href="https://wa.me/34613410663?text=Hola%2C%20me%20gustar%C3%ADa%20reservar%20mi%20curso"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex animate-fade-in animate-slide-up delay-2"
                >
                  <button className="btn-premium-primary px-8 py-4 text-lg">
                    <svg className="w-5.5 h-5.5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
                    </svg>
                    Reservar mi plaza por WhatsApp
                  </button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WhatsAppButton />
    </main>
  );
}