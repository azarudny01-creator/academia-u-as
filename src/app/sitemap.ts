import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://creonails.es'
  const currentDate = new Date()

  const routes = [
    '',
    '/cursos',
    '/cursos/manicura-desde-cero',
    '/cursos/pedicura-profesional',
    '/cursos/perfeccionamiento',
    '/cursos/fino-resistente',
    '/cursos/extensiones',
    '/contacto',
  ]

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: currentDate,
    changeFrequency: 'weekly',
  }))
}