export type Course = {
  slug: string;
  title: string;
  price: string;
  duration: string;
  shortDescription: string;
  fullDescription: string;
  program: string[];
  features: string[];
};

export const courses: Course[] = [
  {
    slug: "manicura-desde-cero",
    title: "Manicura desde cero",
    price: "590 €",
    duration: "3 días",
    shortDescription: "Para principiantes absolutas y para quienes ya han hecho varios cursos pero no saben cómo seguir.",
    fullDescription: "Curso 100% individual. Puedo empezar desde cero o adaptar el curso a tu nivel. Práctica en 3 modelos reales. Incluye: teoría, técnica rusa, preparación de uña, torno, limpieza de cutícula, nivelación, esmaltado cerca de cutícula, higiene, certificado, manual, 3 meses de soporte, ayuda con CV y fotos para Instagram.",
    program: [
      "Teoría y fundamentos de la manicura profesional",
      "Técnica rusa paso a paso",
      "Preparación correcta de la uña natural",
      "Trabajo con torno y elección correcta de fresas",
      "Limpieza profunda de la zona de cutícula",
      "Refuerzo y nivelación con base",
      "Esmaltado perfecto cerca de la cutícula",
      "Higiene, desinfección y esterilización",
      "Práctica con 3 modelos reales",
      "Ayuda con CV y fotos para Instagram"
    ],
    features: [
      "3 días de formación intensiva",
      "Práctica con 3 modelos reales",
      "3 meses de soporte online",
      "Ayuda con CV y fotos para Instagram",
      "Certificado + Manual de formación"
    ]
  },
  {
    slug: "pedicura-profesional",
    title: "Pedicura profesional",
    price: "450 €",
    duration: "2 días",
    shortDescription: "Para principiantes y maestras con experiencia. Pedicura seca con disco.",
    fullDescription: "2 días intensivos de práctica en 4 modelos. Pedicura seca con disco (sin agua). Trabajo con diferentes casos, materiales incluidos.",
    program: [
      "Pedicura seca con disco (sin agua)",
      "Trabajo con diferentes casos",
      "Limpieza y tratamiento de cutículas",
      "Eliminación de durezas y trabajo con talones",
      "Nivelación y aplicación del color",
      "Higiene y esterilización",
      "Práctica con 4 modelos reales"
    ],
    features: [
      "2 días intensivos",
      "Práctica con 4 modelos reales",
      "Materiales incluidos",
      "Certificado al finalizar"
    ]
  },
  {
    slug: "perfeccionamiento",
    title: "Curso de Perfeccionamiento",
    price: "290 €",
    duration: "1 día",
    shortDescription: "Elige una de las 3 técnicas y la trabajas a fondo.",
    fullDescription: "Formación de 1 día para maestras con experiencia. Elige una técnica: Manicura rusa limpia, Nivelación con base o Esmaltado bajo cutícula. Práctica en 1 modelo.",
    program: [
      "Técnicas a elegir: Manicura rusa, Nivelación con base o Esmaltado bajo cutícula",
      "Práctica intensiva en 1 modelo",
      "Corrección de errores específicos"
    ],
    features: [
      "1 día de formación",
      "Práctica con 1 modelo real",
      "Feedback inmediato",
      "Certificado de asistencia"
    ]
  },
  {
    slug: "fino-y-resistente",
    title: "Fino y Resistente — Fortalecimiento con gel",
    price: "390 €",
    duration: "1 día",
    shortDescription: "Técnica de autor sobre fortalecimiento con gel, forma y arquitectura.",
    fullDescription: "Para maestras con experiencia. Solo fortalecimiento con gel, forma y arquitectura. No tocamos temas de cutícula. Técnica de autor. Práctica en modelos.",
    program: [
      "Arquitectura y forma de la uña",
      "Fortalecimiento con gel",
      "Técnica de autor",
      "Práctica en modelos"
    ],
    features: [
      "1 día de formación",
      "Técnica de autor",
      "Práctica en modelos",
      "Certificado de asistencia"
    ]
  },
  {
    slug: "extensiones-propias-manos",
    title: "Extensiones (Tus propias manos)",
    price: "550 €",
    duration: "1 día",
    shortDescription: "Teoría completa y práctica en tus propias manos con diferentes formas.",
    fullDescription: "Teoría completa, elección de formas superiores, cómo instalar, diferencia de materiales. Práctica en tus propias manos con diferentes formas.",
    program: [
      "Teoría completa de formas superiores",
      "Elección de formas superiores",
      "Técnica de instalación",
      "Diferencia de materiales",
      "Práctica en tus propias manos"
    ],
    features: [
      "1 día de formación",
      "Práctica en tus propias manos",
      "Certificado de asistencia"
    ]
  },
  {
    slug: "extensiones-modelo",
    title: "Extensiones (En modelo)",
    price: "750 €",
    duration: "1 día",
    shortDescription: "Curso práctico de extensiones con formas superiores en modelo real.",
    fullDescription: "Eliges una forma y la practicas intensivamente en modelo real.",
    program: [
      "Selección de forma",
      "Técnica de instalación en modelo",
      "Práctica intensiva"
    ],
    features: [
      "1 día de formación",
      "Práctica en modelo real",
      "Certificado de asistencia"
    ]
  }
];
