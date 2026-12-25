"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Course } from '@/data/courses';

const courseImages: Record<string, string> = {
  "manicura-desde-cero": "/images/Manicura desde cero.jpg",
  "pedicura-profesional": "/images/Pedicura profesional.jpg",
  "perfeccionamiento": "/images/Curso de Perfeccionamiento.jpg",
  "fino-y-resistente": "/images/Fino y Resistente — Fortalecimiento con gel.jpg",
  "extensiones-propias-manos": "/images/Extensiones (Tus propias manos).jpg",
  "extensiones-modelo": "/images/Extensiones (En modelo).jpg",
};

interface CourseCardProps {
  course: Course;
  index?: number;
}

export const CourseCard = ({ course, index = 0 }: CourseCardProps) => {
  const imageSrc = courseImages[course.slug] || "/images/logo.png";

  return (
    <div className="card-premium overflow-hidden group flex flex-col">
      <div className="relative h-56 md:h-60 w-full overflow-hidden">
        <Image
          src={imageSrc}
          alt={course.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 flex justify-between">
          <span className="px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-sm text-body-sm font-semibold text-foreground shadow-md">
            {course.duration}
          </span>
          <span className="px-3 py-1.5 rounded-full bg-primary/90 backdrop-blur-sm text-body-sm font-semibold text-primary-foreground shadow-md">
            {course.price}
          </span>
        </div>
      </div>

      <div className="p-6 md:p-7 flex flex-col flex-1">
        <h3 className="font-heading text-xl md:text-2xl font-semibold text-foreground mb-3 leading-snug group-hover:text-primary transition-colors">
          {course.title}
        </h3>
        <p className="text-body-sm text-muted-foreground/80 mb-5 flex-1 leading-relaxed">
          {course.shortDescription}
        </p>

        <Link href={`/cursos/${course.slug}`} className="group mt-auto">
          <button className="btn-premium-primary w-full justify-center group-hover:gap-3">
            Ver detalles
            <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </Link>
      </div>
    </div>
  );
};