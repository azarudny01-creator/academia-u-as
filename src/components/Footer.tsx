"use client";

import Link from "next/link";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="relative bg-background border-t border-border/50">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-accent/30 to-secondary/40" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,oklch(0.94_0.05_30_/_0.15),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_100%_100%,oklch(0.91_0.06_45_/_0.12),transparent)]" />

      <div className="relative container-narrow section-px py-16 md:py-24 lg:py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-14">
          {/* Brand */}
          <div className="space-y-6 lg:col-span-1">
            <Link href="/" className="flex items-center gap-3" aria-label="Creo.Nails - Inicio">
              <img
                src="/images/100.jpg"
                alt="Creo.Nails logo"
                width={44}
                height={44}
                className="rounded-xl shadow-sm"
              />
              <span className="font-heading text-2xl font-semibold text-foreground tracking-tight">
                Creo<span className="text-primary">.Nails</span>
              </span>
            </Link>
            <p className="text-body-sm text-muted-foreground/80 leading-relaxed max-w-xs">
              Escuela de manicura y pedicura profesional. Formación individual con práctica en modelos reales.
            </p>
            <div className="flex items-center gap-5 pt-2">
              <a
                href="https://www.instagram.com/creo.nails"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-secondary/50 border border-border/50 flex items-center justify-center text-muted-foreground hover:bg-primary/10 hover:border-primary/30 hover:text-primary hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-1 transition-all duration-300"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a
                href="https://wa.me/34613410663"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-secondary/50 border border-border/50 flex items-center justify-center text-muted-foreground hover:bg-green-500/10 hover:border-green-500/30 hover:text-green-500 hover:shadow-lg hover:shadow-green-500/10 hover:-translate-y-1 transition-all duration-300"
                aria-label="WhatsApp"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-5">
            <h3 className="font-heading text-lg font-semibold text-foreground">Enlaces rápidos</h3>
            <nav className="space-y-3.5">
              <Link href="/cursos" className="flex items-center gap-3 text-body-sm text-muted-foreground/80 hover:text-foreground hover:gap-4 transition-all duration-300 group">
                <svg className="w-4.5 h-4.5 text-primary/60 group-hover:text-primary transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
                <span>Catálogo de cursos</span>
              </Link>
              <Link href="/contacto" className="flex items-center gap-3 text-body-sm text-muted-foreground/80 hover:text-foreground hover:gap-4 transition-all duration-300 group">
                <svg className="w-4.5 h-4.5 text-primary/60 group-hover:text-primary transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
                <span>Contacto y reservas</span>
              </Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-5">
            <h3 className="font-heading text-lg font-semibold text-foreground">Contacto</h3>
            <address className="not-italic space-y-4">
              <a
                href="https://wa.me/34613410663"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-body-sm text-muted-foreground/80 hover:text-primary hover:gap-4 transition-all duration-300 group"
              >
                <div className="w-9 h-9 rounded-xl bg-green-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-green-500/20 group-hover:scale-105 transition-all duration-300">
                  <svg className="w-4.5 h-4.5 text-green-500" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
                  </svg>
                </div>
                <div className="pt-1 leading-normal">
                  <p className="font-medium text-foreground">WhatsApp</p>
                  <p className="text-primary font-medium">+34 613 41 06 63</p>
                </div>
              </a>

              <a
                href="https://www.instagram.com/creo.nails"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-body-sm text-muted-foreground/80 hover:text-primary hover:gap-4 transition-all duration-300 group"
              >
                <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 group-hover:scale-105 transition-all duration-300">
                  <svg className="w-4.5 h-4.5 text-primary" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </div>
                <div className="pt-1 leading-normal">
                  <p className="font-medium text-foreground">Instagram</p>
                  <p className="text-primary font-medium">@creo.nails</p>
                </div>
              </a>

              <div className="flex items-start gap-3 text-body-sm text-muted-foreground/80">
                <div className="w-9 h-9 rounded-xl bg-secondary/50 border border-border/50 flex items-center justify-center flex-shrink-0">
                  <svg className="w-4.5 h-4.5 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div className="pt-1 leading-normal">
                  <p className="font-medium text-foreground">Ubicación</p>
                  <p>Ourense, España</p>
                </div>
              </div>
            </address>
          </div>

          {/* Hours - Unified to 10:00-16:00 */}
          <div className="space-y-5">
            <h3 className="font-heading text-lg font-semibold text-foreground">Horario</h3>
            <dl className="space-y-3.5">
              <div className="flex items-center justify-between gap-4 text-body-sm">
                <dt className="text-muted-foreground/80">Lunes – Viernes</dt>
                <dd className="font-medium text-foreground whitespace-nowrap">10:00 – 16:00</dd>
              </div>
              <div className="flex items-center justify-between gap-4 text-body-sm">
                <dt className="text-muted-foreground/80">Sábados</dt>
                <dd className="font-medium text-foreground whitespace-nowrap">10:00 – 16:00</dd>
              </div>
              <div className="flex items-center justify-between gap-4 text-body-sm">
                <dt className="text-muted-foreground/80">Domingos</dt>
                <dd className="text-muted-foreground/60 whitespace-nowrap">Cerrado</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-10 border-t border-border/30">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-body-sm text-muted-foreground/70 text-center md:text-left">
              © {currentYear} Creo.Nails. Todos los derechos reservados.
            </p>
            <div className="flex items-center gap-6 text-body-sm text-muted-foreground/60">
              <a href="#" className="hover:text-primary transition-colors">Política de privacidad</a>
              <span aria-hidden="true">·</span>
              <a href="#" className="hover:text-primary transition-colors">Términos y condiciones</a>
              <span aria-hidden="true">·</span>
              <a href="#" className="hover:text-primary transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}