"use client";

import { useState } from 'react';
import { courses } from '@/data/courses';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    course: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const message = `Hola, me llamo ${formData.name}. Teléfono: ${formData.phone}. Me interesa el curso: ${formData.course}.`;
    window.open(`https://wa.me/34613410663?text=${encodeURIComponent(message)}`, '_blank');
    setIsSubmitting(false);
  };

  return (
    <form onSubmit={handleSubmit} className="card-elevated p-6 md:p-8 space-y-6">
      <div>
        <label htmlFor="name" className="block text-body-sm font-medium text-foreground mb-2">
          Nombre *
        </label>
        <Input
          id="name"
          required
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="Tu nombre"
          className="input-premium"
        />
      </div>

      <div>
        <label htmlFor="phone" className="block text-body-sm font-medium text-foreground mb-2">
          Teléfono (WhatsApp) *
        </label>
        <Input
          id="phone"
          type="tel"
          required
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          placeholder="+34 6XX XXX XXX"
          className="input-premium"
        />
      </div>

      <div>
        <label htmlFor="course" className="block text-body-sm font-medium text-foreground mb-2">
          Curso de interés
        </label>
        <Select
          value={formData.course}
          onValueChange={(value) => setFormData({ ...formData, course: value || '' })}
        >
          <SelectTrigger className="input-premium h-[52px]">
            <SelectValue placeholder="Selecciona un curso (opcional)" />
          </SelectTrigger>
          <SelectContent className="card-elevated p-2">
            {courses.map((course) => (
              <SelectItem key={course.slug} value={course.title} className="px-3 py-2.5 rounded-xl text-body-sm focus:bg-primary/10 focus:text-primary">
                {course.title} — {course.price}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-premium-whatsapp w-full justify-center group"
      >
        {isSubmitting ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            Enviando...
          </>
        ) : (
          <>
            <svg className="w-5.5 h-5.5 mr-2" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
            </svg>
            Enviar por WhatsApp
          </>
        )}
      </button>

      <p className="text-center text-body-sm text-muted-foreground/60">
        Te responderemos en pocos minutos. Sin compromiso.
      </p>
    </form>
  );
}