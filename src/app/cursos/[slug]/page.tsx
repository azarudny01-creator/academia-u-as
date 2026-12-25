import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { courses, Course } from '@/data/courses';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import Image from 'next/image';

const courseImages: Record<string, string> = {
  "manicura-desde-cero": "/images/logo.png",
  "pedicura-profesional": "/images/pedicura.png",
  "perfeccionamiento": "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=1200&h=600&fit=crop",
  "fino-y-resistente": "/images/fino.png",
  "extensiones-propias-manos": "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=1200&h=600&fit=crop",
  "extensiones-modelo": "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=1200&h=600&fit=crop",
};

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return courses.map((course) => ({
    slug: course.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const course = courses.find((c) => c.slug === resolvedParams.slug);

  if (!course) {
    return {
      title: 'Curso no encontrado',
    };
  }

  return {
    title: `${course.title} | Creo.Nails`,
    description: course.shortDescription,
    openGraph: {
      title: course.title,
      description: course.shortDescription,
      images: [courseImages[course.slug]],
    },
  };
}

export default async function CoursePage({ params }: PageProps) {
  const resolvedParams = await params;
  const course = courses.find((c) => c.slug === resolvedParams.slug);

  if (!course) {
    notFound();
  }

  const imageSrc = courseImages[course.slug] || "/images/manicura.jpg";

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Hero Image */}
      <div className="relative h-72 md:h-96 lg:h-[500px] w-full overflow-hidden">
        <Image
          src={imageSrc}
          alt={course.title}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 lg:p-10">
          <div className="container-narrow">
            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm text-primary text-body-sm font-medium border border-primary/20 shadow-lg mb-4 animate-fade-in animate-slide-up">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                Individual · Fechas a elegir
              </div>
              <h1 className="text-display text-white drop-shadow-lg mb-4 animate-fade-in animate-slide-up delay-1">
                {course.title}
              </h1>
              <div className="flex flex-wrap items-center gap-3 md:gap-4 animate-fade-in animate-slide-up delay-2">
                <span className="px-4 py-2 rounded-full bg-primary/90 backdrop-blur-sm text-white font-semibold text-body-sm shadow-lg">
                  {course.price}
                </span>
                <span className="px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm text-body-sm font-medium text-foreground shadow-lg border border-border/30">
                  {course.duration}
                </span>
                <span className="px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm text-body-sm font-medium text-foreground shadow-lg border border-border/30">
                  100% Individual
                </span>
                <span className="px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm text-body-sm font-medium text-foreground shadow-lg border border-border/30">
                  10:00–16:00
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container-narrow section-px pt-8 md:pt-12 lg:pt-16 pb-16 md:pb-24 max-w-4xl">
        {/* Description */}
        <section className="mb-12 md:mb-16 animate-fade-in animate-slide-up">
          <div className="card-elevated p-6 md:p-8">
            <p className="text-body-lg text-muted-foreground/80 leading-relaxed">{course.fullDescription}</p>
          </div>
        </section>

        {/* Program */}
        <section className="mb-12 md:mb-16 animate-fade-in animate-slide-up delay-1">
          <header className="mb-8">
            <h2 className="text-h2 text-foreground mb-3">Programa del curso</h2>
            <p className="text-body text-muted-foreground/70">Cada tema se trabaja en profundidad con práctica supervisada.</p>
          </header>
          <ul className="space-y-3">
            {course.program.map((item, index) => (
              <li key={index} className="card-premium p-5 md:p-6 group">
                <div className="flex items-start gap-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-heading font-semibold text-base md:text-lg transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-105">
                    {index + 1}
                  </span>
                  <span className="pt-1 text-body leading-relaxed">{item}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* What's included */}
        <section className="mb-12 md:mb-16 animate-fade-in animate-slide-up delay-2">
          <header className="mb-8">
            <h2 className="text-h2 text-foreground mb-3">Qué incluye tu formación</h2>
            <p className="text-body text-muted-foreground/70">Todo lo necesario para que solo te preocupes de aprender.</p>
          </header>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {course.features.map((feature, index) => (
              <li key={index} className="card-premium p-5 md:p-6 group">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-105">
                    <svg className="w-5.5 h-5.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="pt-1 text-body leading-relaxed">{feature}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* CTA */}
        <section className="animate-fade-in animate-slide-up delay-3">
          <div className="card-elevated p-8 md:p-10 text-center">
            <h3 className="text-h2 text-foreground mb-3">¿Te apuntamos?</h3>
            <p className="text-body text-muted-foreground/70 mb-8 max-w-lg mx-auto">
              Las plazas son limitadas. Reserva la tuya hoy y elige las fechas que mejor te vengan.
            </p>
            <a
              href={`https://wa.me/34613410663?text=${encodeURIComponent(`Hola, me gustaría inscribirme en el curso "${course.title}".`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex"
            >
              <button className="btn-premium-whatsapp px-10 py-4 text-lg">
                <svg className="w-5.5 h-5.5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
                </svg>
                Reservar por WhatsApp
              </button>
            </a>
          </div>
        </section>
      </div>

      <WhatsAppButton
        message={`Hola, me gustaría inscribirme en el curso "${course.title}".`}
      />
    </main>
  );
}