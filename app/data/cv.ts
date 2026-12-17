export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  type: "dotnet" | "fullstack" | "systems";
  highlights: string[];
  stack: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  location: string;
  focus: string;
}

export interface ProjectLayer {
  id: string;
  label: string;
  title: string;
  description: string;
  tech: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  items: string[];
}

export const PROFILE = {
  avatar: "author.webp",
  name: "Antonio Blázquez Jiménez",
  initials: "AB",
  headline: "Desarrollador Full-Stack & .NET",
  location: "Salamanca, España",
  email: "antblajim@gmail.com",
  phone: "+34 694 420 542",
  phoneHref: "tel:+34694420542",
  github: "https://github.com/antonii05",
  echoNowProject: "https://github.com/EchoNowProject",
  summary:
    "Desarrollador de software con experiencia en entornos .NET, desarrollo web Full-Stack (React, Vue.js, TypeScript y Laravel) y despliegue con Docker y Linux. Formación continua desde Sistemas Microinformáticos y Redes hasta Desarrollo de Aplicaciones Multiplataforma y Web.",
  languages: [
    { name: "Castellano", level: "Lengua materna" },
    { name: "Inglés", level: "B1" },
  ],
} as const;

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "mecalux",
    role: "Desarrollador .NET",
    company: "Mecalux S.A",
    period: "02/02/2026 – 10/06/2026",
    location: "Salamanca, España",
    type: "dotnet",
    highlights: [
      "Desarrollo de soluciones de software con .NET y Workflows.",
      "Trabajo diario con Azure DevOps, entornos virtualizados Hyper-V y modelado técnico en Draw.io.",
    ],
    stack: [".NET", "C#", "Workflows", "Azure DevOps", "Hyper-V", "Draw.io"],
  },
  {
    id: "garcia-perez",
    role: "Desarrollador Full-Stack",
    company: "García Perez Consulting S.L",
    period: "01/06/2024 – 01/06/2025",
    location: "Salamanca, España",
    type: "fullstack",
    highlights: [
      "Desarrollo frontend con HTML, CSS, JavaScript, Vue.js, TypeScript y Bootstrap para elementos visibles e interactivos.",
      "Desarrollo, mantenimiento y optimización de aplicaciones web existentes tanto en frontend como en backend.",
      "Desarrollo backend con PHP y Laravel.",
      "Trabajo con contenedores Docker y entornos Linux.",
    ],
    stack: [
      "Vue.js",
      "TypeScript",
      "JavaScript",
      "HTML / CSS",
      "Bootstrap",
      "PHP",
      "Laravel",
      "Docker",
      "Linux",
    ],
  },
  {
    id: "blazquez-joyeros",
    role: "Mantenimiento Informático",
    company: "A. Blázquez Joyeros",
    period: "01/06/2023 – 30/09/2023",
    location: "Peñaranda de Bracamonte, España",
    type: "systems",
    highlights: [
      "Mantenimiento preventivo y correctivo de equipos informáticos.",
      "Administración de redes sociales corporativas.",
      "Administración y soporte de red local.",
    ],
    stack: ["Hardware", "Red Local", "Redes Sociales", "Soporte IT"],
  },
];

export const FEATURED_PROJECT = {
  name: "EchoNow",
  subtitle: "Aplicación web de comunicación en tiempo real",
  period: "02/10/2025 – 01/06/2026",
  repoUrl: "https://github.com/EchoNowProject",
  summary:
    "Plataforma web orientada a la comunicación instantánea, diseñada con una arquitectura desacoplada entre SPA reactiva en React + TypeScript y API REST en Laravel con mensajería en tiempo real mediante WebSockets.",
  highlights: [
    "Frontend con React y TypeScript, desarrollando funcionalidades interactivas y gestionando el estado global con Context API.",
    "Backend con Laravel y API REST.",
    "Comunicación en tiempo real mediante WebSockets.",
    "Contenedorización con Docker y administración en Ubuntu Server.",
    "Despliegue en producción con Vercel.",
  ],
  stack: [
    "React",
    "TypeScript",
    "Context API",
    "Laravel",
    "API REST",
    "WebSockets",
    "Docker",
    "Ubuntu Server",
    "Vercel",
  ],
  layers: [
    {
      id: "frontend",
      label: "Frontend",
      title: "Interfaz Reactiva & Estado Global",
      description:
        "Componentes interactivos tipados con TypeScript y React, manteniendo el estado de sesión, salas y mensajes sincronizados mediante Context API.",
      tech: ["React", "TypeScript", "Context API", "Vercel"],
    },
    {
      id: "realtime",
      label: "Tiempo Real",
      title: "Mensajería Instantánea Bidireccional",
      description:
        "Canal de eventos persistente sobre WebSockets para entregar mensajes y actualizaciones de estado al instante sin recargas.",
      tech: ["WebSockets", "Eventos en vivo", "Baja latencia"],
    },
    {
      id: "backend",
      label: "Backend & Infra",
      title: "API REST + Contenedores Linux",
      description:
        "Lógica de negocio y endpoints REST desarrollados en Laravel, empaquetados con Docker y ejecutados sobre Ubuntu Server.",
      tech: ["Laravel", "API REST", "Docker", "Ubuntu Server"],
    },
  ] satisfies ProjectLayer[],
};

export const EDUCATION: EducationItem[] = [
  {
    id: "daw",
    degree: "Grado en Desarrollo de Aplicaciones Web",
    institution: "IES Venancio Blanco",
    period: "16/09/2025 – 01/06/2026",
    location: "Salamanca, España",
    focus: "Arquitectura web moderna, frontend interactivo, APIs y despliegue.",
  },
  {
    id: "dam",
    degree: "Grado en Desarrollo de Aplicaciones Multiplataforma",
    institution: "Colegio Santísima Trinidad",
    period: "24/09/2022 – 28/05/2024",
    location: "Salamanca, España",
    focus: "Programación orientada a objetos, bases de datos y software multiplataforma.",
  },
  {
    id: "smr",
    degree: "Grado en Sistemas Microinformáticos y Redes",
    institution: "IES Germán Sanchez Ruiperez",
    period: "24/09/2020 – 01/06/2022",
    location: "Peñaranda de Bracamonte, España",
    focus: "Sistemas operativos, redes locales, hardware y administración básica.",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend",
    items: [
      "React",
      "Vue.js",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Bootstrap",
      "Context API",
    ],
  },
  {
    id: "backend",
    title: "Backend & Tiempo Real",
    items: [".NET", "C#", "Workflows", "PHP", "Laravel", "API REST", "WebSockets"],
  },
  {
    id: "infra",
    title: "DevOps, Sistemas & Herramientas",
    items: [
      "Docker",
      "Ubuntu Server",
      "Linux",
      "Azure DevOps",
      "Hyper-V",
      "Vercel",
      "Draw.io",
      "Redes Locales",
    ],
  },
];

export const SOFT_SKILLS: string[] = [
  "Trabajo en equipo",
  "Comunicación",
  "Resolución de problemas",
  "Organización",
  "Responsabilidad laboral",
  "Capacidad de aprendizaje rápido",
  "Pruebas manuales y depuración",
];
