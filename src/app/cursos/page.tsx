import { Metadata } from 'next';
import { courses } from '@/data/courses';
import { CourseCard } from '@/components/CourseCard';
import { WhatsAppButton } from '@/components/WhatsAppButton';

export const metadata: Metadata = {
  title: 'Catálogo de Cursos | Creo.Nails',
  description: 'Descubre todos nuestros cursos de manicura y pedicura. Formación 100% individual con práctica en modelos reales. Eliges las fechas.',
};

export default function CoursesCatalog() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="section-py section-px">
        <div className="container-narrow">
          <header className="text-center mb-16 md:mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-body-sm font-medium border border-primary/20 mb-6 animate-fade-in">
              Catálogo completo
            </div>
            <h1 className="text-h1 text-foreground mb-6 animate-fade-in animate-slide-up">
              Todos nuestros<br />cursos
            </h1>
            <p className="text-body-lg text-muted-foreground/70 max-w-2xl mx-auto animate-fade-in animate-slide-up delay-1 text-balance">
              Elige el curso que mejor se adapta a tus necesidades. Todos son 100% individuales
              (solo tú y la profesora), tú eliges las fechas y practicas con modelos reales.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {courses.map((course, index) => (
              <CourseCard key={course.slug} course={course} index={index} />
            ))}
          </div>
        </div>
      </section>

      <WhatsAppButton />
    </main>
  );
}