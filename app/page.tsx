import Image from "next/image";

/** Swap `imageSrc` to e.g. `/profile.jpg` after adding your photo to `public/`. */
const author = {
  name: "Elaine (Yi-Han) Lin",
  role: "Founder & Lead Researcher, Teen Digital Behavior Lab",
  imageSrc: "/profile.jpg",
  imageAlt: "Portrait of the author",
  bio: "I’m a high school student interested in how peers use technology every day. I started this lab to combine careful research with thoughtful design—so findings are honest, respectful, and useful to students, teachers, and families.",
} as const;

const navLinks = [
  { href: "#research", label: "Research" },
  { href: "#ux-projects", label: "UX Projects" },
  { href: "#data-insights", label: "Data Insights" },
  { href: "#about", label: "About" },
] as const;

const heroMetrics = [
  { value: "50+", label: "Survey responses" },
  { value: "3", label: "UX prototypes" },
  { value: "4", label: "Research insights" },
] as const;

const researchCards = [
  {
    title: "Notification patterns",
    body: "When and why teens check their phones—and which defaults reduce stress without missing what matters.",
  },
  {
    title: "School–life balance",
    body: "How homework, extracurriculars, and always-on chat interact across a typical week.",
  },
  {
    title: "Sleep and late-night use",
    body: "Diary-informed findings on evening screen habits and next-day focus in academic settings.",
  },
] as const;

const uxProjectCards = [
  {
    name: "Focus timer companion",
    meta: "Prototype",
    detail: "Accessibility-first flows and usability tests with student participants.",
  },
  {
    name: "Family media agreement builder",
    meta: "Workshop kit",
    detail: "Co-designed templates that help families set shared expectations without conflict.",
  },
  {
    name: "Peer support chat guidelines",
    meta: "UX writing",
    detail: "Content patterns and guardrails for safer, clearer peer-to-peer messaging.",
  },
] as const;

const dataMetricCards = [
  { stat: "50+", label: "Survey responses", note: "Anonymized pilot cohort" },
  { stat: "3", label: "UX prototypes", note: "Iterated from research themes" },
  { stat: "4", label: "Research insights", note: "Synthesized for stakeholders" },
] as const;

function SectionDivider() {
  return (
    <div
      className="mx-auto max-w-6xl px-6 sm:px-10"
      aria-hidden
    >
      <div className="h-px w-full bg-gradient-to-r from-transparent via-zinc-300/90 to-transparent dark:via-zinc-600/80" />
    </div>
  );
}

function SectionHeader({
  id,
  kicker,
  title,
  description,
  index,
}: {
  id: string;
  kicker: string;
  title: string;
  description: string;
  index: string;
}) {
  return (
    <header className="mb-12 max-w-3xl sm:mb-16 lg:mb-20">
      <div className="flex items-baseline gap-4">
        <span
          className="font-mono text-[11px] font-medium tabular-nums text-zinc-400 dark:text-zinc-500"
          aria-hidden
        >
          {index}
        </span>
        <div className="min-h-[1px] min-w-8 flex-1 bg-zinc-200 dark:bg-zinc-800 sm:min-w-12" />
      </div>
      <p
        id={`${id}-kicker`}
        className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400"
      >
        {kicker}
      </p>
      <h2
        id={id}
        className="mt-3 text-balance text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50"
      >
        {title}
      </h2>
      <p className="mt-5 text-pretty text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400">
        {description}
      </p>
    </header>
  );
}

export default function Home() {
  return (
    <div className="flex min-h-full flex-col bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <header className="sticky top-0 z-20 border-b border-zinc-200/70 bg-zinc-50/85 backdrop-blur-xl dark:border-zinc-800/80 dark:bg-zinc-950/85">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4 sm:px-10">
          <a
            href="#top"
            className="group flex flex-col gap-0.5"
          >
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-zinc-500 transition-colors group-hover:text-zinc-800 dark:text-zinc-500 dark:group-hover:text-zinc-300">
              Teen Digital Behavior Lab
            </span>
            <span className="hidden text-xs font-medium text-zinc-800 sm:inline dark:text-zinc-200">
              Independent research · UX · data
            </span>
          </a>
          <nav
            className="flex flex-wrap items-center justify-end gap-x-6 gap-y-2 text-sm text-zinc-600 dark:text-zinc-400"
            aria-label="Page sections"
          >
            {navLinks.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero */}
        <section
          className="relative overflow-hidden border-b border-zinc-200/80 dark:border-zinc-800/80"
          aria-labelledby="hero-heading"
        >
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(24,24,27,0.06),transparent)] dark:bg-[radial-gradient(ellipse_80%_50%_at_50%_-30%,rgba(255,255,255,0.06),transparent)]"
            aria-hidden
          />
          <div className="relative mx-auto max-w-6xl px-6 pb-20 pt-16 sm:px-10 sm:pb-28 sm:pt-20 lg:pb-32 lg:pt-24">
            <div
              className="mb-12 border-b border-zinc-200/90 pb-12 dark:border-zinc-800/90 lg:mb-14 lg:pb-14"
              aria-labelledby="author-kicker"
            >
              <p
                id="author-kicker"
                className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400"
              >
                About the author
              </p>
              <div className="mt-6 flex flex-col gap-8 sm:flex-row sm:items-start sm:gap-10">
                <div className="shrink-0">
                  <Image
                    src={author.imageSrc}
                    alt={author.imageAlt}
                    width={132}
                    height={132}
                    priority
                    unoptimized={author.imageSrc.endsWith(".svg")}
                    className="h-[120px] w-[120px] rounded-lg object-cover object-top shadow-sm ring-1 ring-zinc-200/90 sm:h-[132px] sm:w-[132px] dark:ring-zinc-700/90"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                    {author.name}
                  </p>
                  <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                    {author.role}
                  </p>
                  <p className="mt-4 max-w-2xl text-pretty text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
                    {author.bio}
                  </p>
                </div>
              </div>
            </div>

            <p className="max-w-2xl text-xs font-semibold uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400">
              Student-led inquiry · digital wellbeing · responsible methods
            </p>
            <h1
              id="hero-heading"
              className="mt-8 max-w-4xl text-balance text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl sm:leading-[1.08] lg:text-6xl lg:leading-[1.06] dark:text-zinc-50"
            >
              Teen Digital Behavior Lab
            </h1>
            <p className="mt-8 max-w-2xl text-pretty text-lg leading-relaxed text-zinc-600 sm:text-xl dark:text-zinc-400">
              An independent research initiative examining how adolescents
              engage with technology—pairing qualitative inquiry, UX
              exploration, and careful data practice to produce findings that
              are clear, ethical, and useful to schools and families.
            </p>

            <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
              <a
                href="#research"
                className="inline-flex h-11 items-center justify-center rounded-md bg-zinc-900 px-6 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                View research program
              </a>
              <a
                href="#about"
                className="inline-flex h-11 items-center justify-center rounded-md border border-zinc-300 bg-white/60 px-6 text-sm font-medium text-zinc-800 transition-colors hover:border-zinc-400 hover:bg-white dark:border-zinc-700 dark:bg-zinc-950/50 dark:text-zinc-200 dark:hover:border-zinc-600 dark:hover:bg-zinc-900"
              >
                Mission &amp; methods
              </a>
            </div>

            <div className="mt-16 rounded-lg border border-zinc-200/90 bg-white/70 p-6 shadow-sm backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/40 dark:shadow-none sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
                Lab snapshot
              </p>
              <dl className="mt-6 grid gap-8 sm:grid-cols-3 sm:gap-6">
                {heroMetrics.map((item, i) => (
                  <div
                    key={item.label}
                    className={`relative ${i > 0 ? "sm:pl-6 sm:before:absolute sm:before:left-0 sm:before:top-1 sm:before:h-[calc(100%-0.25rem)] sm:before:w-px sm:before:bg-zinc-200 sm:dark:before:bg-zinc-700" : ""}`}
                  >
                    <dt className="font-mono text-3xl font-semibold tabular-nums tracking-tight text-zinc-900 dark:text-zinc-50">
                      {item.value}
                    </dt>
                    <dd className="mt-1.5 text-sm leading-snug text-zinc-600 dark:text-zinc-400">
                      {item.label}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <SectionDivider />

        {/* Research */}
        <section
          id="research"
          className="scroll-mt-24"
          aria-labelledby="research-heading"
          aria-describedby="research-heading-kicker"
        >
          <div className="mx-auto max-w-6xl px-6 py-20 sm:px-10 sm:py-24 lg:py-28">
            <SectionHeader
              id="research-heading"
              kicker="Research"
              title="Rigorous questions about screens, habits, and wellbeing"
              description="Mixed-methods studies—surveys, structured interviews, and short diary protocols—with peers. Work is designed for school contexts: feasible timelines, clear consent language, and reporting that protects individual privacy."
              index="01"
            />
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {researchCards.map((item) => (
                <li
                  key={item.title}
                  className="flex flex-col rounded-lg border border-zinc-200/90 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900/35 dark:hover:shadow-none dark:hover:ring-1 dark:hover:ring-zinc-700"
                >
                  <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
                    {item.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {item.body}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <SectionDivider />

        {/* UX Projects */}
        <section
          id="ux-projects"
          className="scroll-mt-24"
          aria-labelledby="ux-heading"
          aria-describedby="ux-heading-kicker"
        >
          <div className="mx-auto max-w-6xl px-6 py-20 sm:px-10 sm:py-24 lg:py-28">
            <SectionHeader
              id="ux-heading"
              kicker="UX projects"
              title="Design that respects attention, agency, and clarity"
              description="Low- and mid-fidelity prototypes with usability feedback from students. The aim is practical: calmer defaults, understandable controls, and flows that support intention rather than endless engagement."
              index="02"
            />
            <ul className="grid gap-5 lg:grid-cols-3 lg:gap-6">
              {uxProjectCards.map((project) => (
                <li
                  key={project.name}
                  className="flex flex-col rounded-lg border border-zinc-200/90 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900/35 dark:hover:shadow-none dark:hover:ring-1 dark:hover:ring-zinc-700"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-base font-semibold leading-snug text-zinc-900 dark:text-zinc-50">
                      {project.name}
                    </h3>
                    <span className="shrink-0 rounded border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-zinc-600 dark:border-zinc-700 dark:bg-zinc-800/80 dark:text-zinc-400">
                      {project.meta}
                    </span>
                  </div>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {project.detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <SectionDivider />

        {/* Data Insights */}
        <section
          id="data-insights"
          className="scroll-mt-24"
          aria-labelledby="data-heading"
          aria-describedby="data-heading-kicker"
        >
          <div className="mx-auto max-w-6xl px-6 py-20 sm:px-10 sm:py-24 lg:py-28">
            <SectionHeader
              id="data-heading"
              kicker="Data insights"
              title="From structured responses to narratives stakeholders trust"
              description="Data work emphasizes accuracy and restraint: careful cleaning, transparent limitations, and visualizations paired with plain-language interpretation so educators and families can act on findings responsibly."
              index="03"
            />
            <ul className="grid gap-5 sm:grid-cols-3 lg:gap-6">
              {dataMetricCards.map((item) => (
                <li
                  key={item.label}
                  className="flex flex-col rounded-lg border border-zinc-200/90 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/35"
                >
                  <p className="font-mono text-3xl font-semibold tabular-nums tracking-tight text-zinc-900 dark:text-zinc-50">
                    {item.stat}
                  </p>
                  <p className="mt-3 text-sm font-medium text-zinc-900 dark:text-zinc-100">
                    {item.label}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {item.note}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <SectionDivider />

        {/* About */}
        <section
          id="about"
          className="scroll-mt-24"
          aria-labelledby="about-heading"
          aria-describedby="about-heading-kicker"
        >
          <div className="mx-auto max-w-6xl px-6 py-20 sm:px-10 sm:py-24 lg:py-28">
            <SectionHeader
              id="about-heading"
              kicker="About"
              title="Student-led, ethics-forward, institution-ready"
              description="Teen Digital Behavior Lab is a high school research project team. We treat participants with respect, anonymize reporting, and frame recommendations to support young people—never to shame device use."
              index="04"
            />
            <div className="max-w-3xl rounded-lg border border-zinc-200/90 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/35 dark:shadow-none">
              <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                For collaboration inquiries, advisor contact, or supplementary
                materials (protocols, IRB-style documentation where
                applicable), add a dedicated line or email here when you are
                ready to publish publicly.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-500 dark:text-zinc-500">
            © {new Date().getFullYear()} Teen Digital Behavior Lab
          </p>
          <p className="text-xs text-zinc-500 dark:text-zinc-500">
            Academic-style portfolio · methods &amp; outcomes documented above.
          </p>
        </div>
      </footer>
    </div>
  );
}
