import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Cpu,
  Globe,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import { ContactForm } from "./components/ContactForm";
import { CopyButton } from "./components/CopyButton";
import { EchoNowShowcase } from "./components/EchoNowShowcase";
import { ExperienceSection } from "./components/ExperienceSection";
import { GsapAnimator } from "./components/GsapAnimator";
import { Navbar } from "./components/Navbar";
import {
  EDUCATION,
  PROFILE,
  SKILL_GROUPS,
  SOFT_SKILLS,
} from "./data/cv";
import Image from "next/image";

function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div data-gsap="section-header" className="max-w-2xl mb-10">
      <p className="font-mono text-xs font-semibold uppercase tracking-widest text-(--accent)">
        {eyebrow}
      </p>
      <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
        {title}
      </h2>
      <p className="mt-3 text-sm sm:text-base leading-relaxed text-(--text-secondary)">
        {description}
      </p>
    </div>
  );
}

export default function Home() {
  return (
    <div id="inicio" className="min-h-screen flex flex-col">
      <Navbar />

      <GsapAnimator>
        <main className="flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 pt-10 pb-24 space-y-24 sm:space-y-28">
          {/* HERO SECTION */}
          <section className="grid gap-6 lg:grid-cols-12 items-stretch pt-4">
            <div
              data-gsap="hero-card"
              className="lg:col-span-8 flex flex-col justify-between rounded-3xl border border-(--border) bg-(--surface) p-7 sm:p-10 relative overflow-hidden"
            >
              <div
                data-gsap="hero-orb"
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-(--accent-soft) blur-3xl"
              />

              <div className="relative">
                <div
                  data-gsap="hero-item"
                  className="inline-flex items-center gap-2 rounded-full border border-(--border) bg-(--surface-muted) px-3.5 py-1.5 text-xs font-medium text-(--text-secondary)"
                >
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Disponible para oportunidades · {PROFILE.location}</span>
                </div>

                <h1
                  data-gsap="hero-item"
                  className="mt-6 text-3xl sm:text-5xl font-bold tracking-tight text-foreground leading-[1.12]"
                >
                  {PROFILE.name}
                </h1>

                <p
                  data-gsap="hero-item"
                  className="mt-3 text-lg sm:text-xl font-semibold text-(--accent)"
                >
                  {PROFILE.headline}
                </p>

                <p
                  data-gsap="hero-item"
                  className="mt-5 max-w-2xl text-sm sm:text-base leading-relaxed text-(--text-secondary)"
                >
                  {PROFILE.summary}
                </p>
              </div>

              <div
                data-gsap="hero-item"
                className="relative mt-8 flex flex-wrap items-center gap-3"
              >
              <a
                href="#proyecto"
                className="inline-flex items-center gap-2 rounded-xl bg-(--accent) px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                Ver proyecto EchoNow
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#contacto"
                className="inline-flex items-center gap-2 rounded-xl border border-(--border) bg-(--surface-muted) px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-(--accent)"
              >
                Contactar
              </a>

              <CopyButton value={PROFILE.email} label={PROFILE.email} />
            </div>
          </div>

          {/* RIGHT SUMMARY CARD */}
          <aside
            data-gsap="hero-card"
            className="lg:col-span-4 flex flex-col justify-between gap-4 rounded-3xl border border-(--border) bg-(--surface) p-7"
          >
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <div className="relative shrink-0">
                    <Image
                      src={`/${PROFILE.avatar}`}
                      width={128}
                      height={128}
                      alt={PROFILE.name}
                      className="h-16 w-16 rounded-2xl border border-(--accent-soft-border) object-cover shadow-sm"
                    />
                    <span
                      title="Disponible"
                      className="absolute -bottom-1 -right-1 h-3.5 w-3.5 rounded-full border-2 border-(--surface) bg-emerald-500"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground leading-tight">
                      Antonio Blázquez
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-(--accent)">
                      Full-Stack &amp; .NET
                    </p>
                  </div>
                </div>

                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-(--border) bg-(--surface-muted) px-2.5 py-1 text-xs font-medium text-(--text-secondary)">
                  <MapPin className="h-3.5 w-3.5 text-(--accent)" />
                  Salamanca
                </span>
              </div>

              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-(--text-muted)">
                  Foco tecnológico
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {[".NET", "React", "TypeScript", "Vue.js", "Laravel", "Docker"].map(
                    (item) => (
                      <span
                        key={item}
                        data-gsap="hero-tag"
                        className="rounded-lg border border-(--border) bg-(--surface-muted) px-2.5 py-1 font-mono text-xs text-foreground"
                      >
                        {item}
                      </span>
                    )
                  )}
                </div>
              </div>

              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-(--text-muted)">
                  Itinerario técnico
                </p>
                <p className="mt-1.5 text-sm font-medium text-foreground">
                  SMR → DAM → DAW
                </p>
                <p className="text-xs text-(--text-muted)">
                  Base sólida desde redes y sistemas hasta desarrollo web y multiplataforma.
                </p>
              </div>

              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-(--text-muted)">
                  Idiomas
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {PROFILE.languages.map((lang) => (
                    <span
                      key={lang.name}
                      data-gsap="hero-tag"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-(--border) bg-(--surface-muted) px-2.5 py-1 text-xs text-(--text-secondary)"
                    >
                      <Globe className="h-3 w-3 text-(--accent)" />
                      <strong className="text-foreground">
                        {lang.name}
                      </strong>
                      <span>({lang.level})</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-(--border) flex items-center justify-between text-xs">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-foreground hover:text-(--accent) transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8" />
                </svg>
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <span className="font-mono text-(--text-muted)">2020–2026</span>
            </div>
          </aside>
        </section>

        {/* FEATURED PROJECT */}
        <section id="proyecto">
          <SectionHeader
            eyebrow="Proyecto principal"
            title="Comunicación en tiempo real de principio a fin"
            description="EchoNow combina una interfaz moderna en React y TypeScript con una API REST en Laravel, WebSockets y despliegue contenedorizado."
          />
          <EchoNowShowcase />
        </section>

        {/* EXPERIENCE */}
        <section id="experiencia">
          <SectionHeader
            eyebrow="Experiencia profesional"
            title="Trayectoria en desarrollo y sistemas"
            description="Experiencia práctica en entornos corporativos .NET, desarrollo Full-Stack para aplicaciones web y mantenimiento de infraestructura IT."
          />
          <ExperienceSection />
        </section>

        {/* STACK & SKILLS */}
        <section id="stack">
          <SectionHeader
            eyebrow="Stack & Competencias"
            title="Herramientas y capacidades técnicas"
            description="Tecnologías empleadas en producción y proyectos propios junto a competencias clave para el trabajo en equipo."
          />

          <div data-gsap="card-grid" className="grid gap-6 md:grid-cols-3">
            {SKILL_GROUPS.map((group, idx) => {
              const Icon = idx === 0 ? Code2 : idx === 1 ? Cpu : Layers;
              return (
                <div
                  key={group.id}
                  data-gsap="card-item"
                  className="rounded-3xl border border-(--border) bg-(--surface) p-6"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-(--accent-soft-border) bg-(--accent-soft) text-(--accent)">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-bold text-foreground">
                      {group.title}
                    </h3>
                  </div>

                  <div data-gsap="pill-group" className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        data-gsap="pill"
                        className="rounded-xl border border-(--border) bg-(--surface-muted) px-3 py-1.5 font-mono text-xs text-(--text-secondary)"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div
            data-gsap="reveal"
            className="mt-6 rounded-3xl border border-(--border) bg-(--surface) p-6 sm:p-8"
          >
            <div className="flex items-center gap-2.5 text-sm font-bold text-foreground">
              <Sparkles className="h-4 w-4 text-(--accent)" />
              <span>Competencias profesionales</span>
            </div>
            <div data-gsap="pill-group" className="mt-4 flex flex-wrap gap-2">
              {SOFT_SKILLS.map((skill) => (
                <span
                  key={skill}
                  data-gsap="pill"
                  className="rounded-full border border-(--border) bg-(--surface-muted) px-3.5 py-1.5 text-xs font-medium text-(--text-secondary)"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* EDUCATION */}
        <section id="formacion">
          <SectionHeader
            eyebrow="Formación académica"
            title="Especialización progresiva en tecnología"
            description="Recorrido formativo oficial desde sistemas y redes hasta desarrollo multiplataforma y aplicaciones web."
          />

          <div data-gsap="card-grid" className="grid gap-6 md:grid-cols-3">
            {EDUCATION.map((edu, index) => (
              <article
                key={edu.id}
                data-gsap="card-item"
                className="flex flex-col justify-between rounded-3xl border border-(--border) bg-(--surface) p-6 transition-colors hover:border-(--accent-soft-border)"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-(--accent-soft) text-(--accent)">
                      <GraduationCap className="h-4 w-4" />
                    </span>
                    <span className="font-mono text-xs text-(--text-muted)">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-4 text-base font-bold leading-snug text-foreground">
                    {edu.degree}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-(--accent)">
                    {edu.institution}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-(--text-secondary)">
                    {edu.focus}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-(--border) flex flex-col gap-1 text-xs text-(--text-muted)">
                  <span className="font-mono text-(--text-secondary)">
                    {edu.period}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {edu.location}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contacto">
          <SectionHeader
            eyebrow="Contacto"
            title="¿Hablamos sobre tu próximo proyecto o equipo?"
            description="Puedes escribirme directamente por correo, llamarme o revisar el código de EchoNow en GitHub."
          />

          <div data-gsap="card-grid" className="grid gap-6 lg:grid-cols-12 items-start">
            <div data-gsap="card-item" className="lg:col-span-5 space-y-4">
              <div className="rounded-3xl border border-(--border) bg-(--surface) p-6 space-y-5">
                <div className="flex items-center gap-3.5 pb-4 border-b border-(--border)">
                  <Image
                    src={`/${PROFILE.avatar}`}
                    width={96}
                    height={96}
                    alt={PROFILE.name}
                    className="h-12 w-12 shrink-0 rounded-full border border-(--accent-soft-border) object-cover"
                  />
                  <div>
                    <p className="text-sm font-bold text-foreground">
                      {PROFILE.name}
                    </p>
                    <p className="text-xs text-(--text-muted)">
                      {PROFILE.headline} · {PROFILE.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-(--accent-soft) text-(--accent)">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs text-(--text-muted)">Email</p>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="text-sm font-semibold text-foreground hover:text-(--accent) transition-colors break-all"
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                  </div>
                  <CopyButton value={PROFILE.email} label="Copiar" />
                </div>

                <div className="flex items-start justify-between gap-3 pt-4 border-t border-(--border)">
                  <div className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-(--accent-soft) text-(--accent)">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs text-(--text-muted)">Teléfono</p>
                      <a
                        href={PROFILE.phoneHref}
                        className="text-sm font-semibold text-foreground hover:text-(--accent) transition-colors"
                      >
                        {PROFILE.phone}
                      </a>
                    </div>
                  </div>
                  <CopyButton value="+34694420542" label="Copiar" />
                </div>

                <div className="flex items-center justify-between gap-3 pt-4 border-t border-(--border)">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-(--accent-soft) text-(--accent)">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs text-(--text-muted)">Ubicación</p>
                      <p className="text-sm font-semibold text-foreground">
                        {PROFILE.location}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={PROFILE.echoNowProject}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl border border-(--border) bg-(--surface) px-4 py-3 text-xs font-semibold text-foreground transition-colors hover:border-(--accent)"
                >
                  GitHub · EchoNowProject
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div data-gsap="card-item" className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      </GsapAnimator>

      <footer className="border-t border-(--border) bg-(--surface) py-8">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6 text-xs text-(--text-muted)">
          <p>
            © 2026 {PROFILE.name} · {PROFILE.location}
          </p>
          <p className="font-mono">Next.js · TypeScript · Tailwind CSS</p>
        </div>
      </footer>
    </div>
  );
}
