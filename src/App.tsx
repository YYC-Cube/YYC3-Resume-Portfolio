import type { ReactNode } from 'react'

const email = 'ashishthengri@gmail.com'
const navigation = [
  ['Experience', '#experience'],
  ['Skills', '#skills'],
  ['Education', '#education'],
]

const roles = [
  {
    title: 'Team Lead',
    company: 'Fendahl Technology',
    period: 'Jul 2019 — Present',
    domain: 'CTRM & logistics',
    current: true,
    highlights: [
      'Lead product development from client sign-off through production, and identify project risks and plan mitigations.',
      'Build commodity trading and logistics workflows for trade creation, transfers and itineraries, invoicing, and payments.',
      'Optimize SQL stored procedures and refactor application code to improve controller performance.',
      'Implemented audit logging for changes in the CTRM system and resolved issues in end-of-day processing.',
    ],
  },
  {
    title: 'Software Developer',
    company: 'Excellon Software Pvt. Ltd.',
    period: 'Aug 2016 — Jul 2019',
    domain: 'Dealer management systems',
    current: false,
    highlights: [
      'Developed desktop features, utilities, and reports for client requests and internal production processes.',
      'Supported dealerships across India and configured new dealers and branches.',
      'Helped integrate GST into invoices and reports across projects including Mahindra and Bajaj.',
      'Automated bulk data corrections, helped maintain stock data integrity at year-end, and extracted data for audits.',
    ],
  },
]

const skills = [
  { title: 'Application development', icon: 'code', items: ['C#', '.NET Framework', 'Entity Framework', 'LINQ', 'Java', 'C', 'Object-oriented programming', 'HTML', 'CSS'] },
  { title: 'Databases', icon: 'database', items: ['SQL Server', 'PL/SQL', 'Oracle 11g', 'Stored procedures'] },
  { title: 'Delivery & operations', icon: 'layers', items: ['IIS deployments', 'Visual Studio', 'Production support', 'Performance tuning', 'Team leadership'] },
] as const

const symbols = {
  arrow: 'M5 12h14m-6-6 6 6-6 6',
  diagonal: 'M6 18 18 6M8 6h10v10',
  down: 'M12 5v14m-6-6 6 6 6-6',
  up: 'M12 19V5m-6 6 6-6 6 6',
  pin: 'M20 10c0 5-8 10-8 10S4 15 4 10a8 8 0 1 1 16 0Z M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  code: 'm8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18',
  database: 'M20 6c0 2-3.6 4-8 4S4 8 4 6s3.6-4 8-4 8 2 8 4Zm0 0v12c0 2-3.6 4-8 4s-8-2-8-4V6m0 6c0 2 3.6 4 8 4s8-2 8-4',
  layers: 'm12 2 10 6-10 6L2 8l10-6Zm10 10-10 6-10-6m20 4-10 6-10-6',
}

function Icon({ name, className = 'size-4' }: { name: keyof typeof symbols; className?: string }) {
  return <svg className={className} aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={symbols[name]} /></svg>
}

function SystemsIllustration() {
  return (
    <figure className="overflow-hidden rounded-xl border border-line bg-panel">
      <div aria-hidden="true" className="flex items-center justify-between gap-3 border-b border-line px-4 py-3.5 font-mono text-sm tracking-wide text-muted sm:px-5">
        <span className="flex items-center gap-2"><span className="size-2 rounded-full bg-accent" /> SYSTEMS MAP</span>
        <span>FIG. 01</span>
      </div>
      <svg aria-hidden="true" className="block w-full" viewBox="0 0 480 325" fill="none">
        <defs>
          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0v20" stroke="#a096ee" strokeOpacity=".13" /></pattern>
          <radialGradient id="halo"><stop stopColor="#835aff" stopOpacity=".32" /><stop offset="1" stopColor="#835aff" stopOpacity="0" /></radialGradient>
          <linearGradient id="top" x1="135" y1="76" x2="337" y2="178" gradientUnits="userSpaceOnUse"><stop stopColor="#5b41a2" /><stop offset="1" stopColor="#221b43" /></linearGradient>
          <linearGradient id="side" x1="100" y1="135" x2="370" y2="240" gradientUnits="userSpaceOnUse"><stop stopColor="#332859" /><stop offset="1" stopColor="#141226" /></linearGradient>
        </defs>
        <rect width="480" height="325" fill="url(#grid)" />
        <ellipse cx="240" cy="155" rx="224" ry="157" fill="url(#halo)" />
        <path d="M21 35V20h15m408 0h15v15M21 290v15h15m408 0h15v-15" stroke="#766a9e" />
        <path d="M105 83H68l-22 22v31m311-29h36l34-34h23M113 212H59l-17 17v26m307-17h33l34 34h28" stroke="#7865ad" strokeDasharray="4 5" />
        <g fill="#bca9ff"><circle cx="46" cy="136" r="3" /><circle cx="450" cy="73" r="3" /><circle cx="42" cy="255" r="3" /><circle cx="444" cy="272" r="3" /></g>
        {[108, 61, 14].map((y, i) => (
          <g key={y} transform={`translate(0 ${y})`} stroke={['#694fc2', '#8668dc', '#bca8ff'][i]} strokeLinejoin="round">
            <path d="m105 140 135 63 135-63v18l-135 64-135-64z" fill="url(#side)" />
            <path d="m105 140 135-64 135 64-135 63z" fill={i === 2 ? 'url(#top)' : '#211a38'} />
            <path d="M240 203v19m-110-61 18 8m8 4 9 4m159-4 22-10" />
          </g>
        ))}
        <path d="m147 154 93-44 93 44-93 44z" stroke="#bca9ff" strokeOpacity=".55" strokeDasharray="3 5" />
        <path d="m205 143-20 11 20 11m70-22 20 11-20 11m-24-31-22 41" stroke="#eadfff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M240 90V64m0 266v-19" stroke="#bca9ff" strokeDasharray="3 4" />
        <circle cx="240" cy="59" r="4" fill="#141020" stroke="#c9b8ff" />
      </svg>
      <figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-line px-4 py-3 font-mono text-sm text-muted sm:px-5">
        <span>Enterprise applications</span><span className="text-accent">C# / .NET / SQL</span>
      </figcaption>
    </figure>
  )
}

function SectionTitle({ id, number, label, children }: { id: string; number: string; label: string; children: ReactNode }) {
  return (
    <div className="mb-8 sm:mb-10">
      <p className="mb-3 font-mono text-sm tracking-[.13em] text-accent">{number} / {label}</p>
      <h2 id={id} className="font-display text-4xl leading-tight font-semibold tracking-[-.055em] sm:text-5xl">{children}</h2>
    </div>
  )
}

export default function App() {
  const now = new Date()
  const years = now.getFullYear() - 2016 - (now.getMonth() < 7 ? 1 : 0)
  const facts = [
    [`${years}+ years`, 'Software development'],
    ['CTRM & DMS', 'Enterprise application domains'],
    ['C# / .NET / SQL', 'Core technology stack'],
  ]

  return (
    <div id="top">
      <a href="#main" className="fixed top-2 left-2 z-20 -translate-y-[150%] rounded bg-accent p-3 text-ink focus:translate-y-0">Skip to content</a>
      <header className="border-b border-line bg-ink">
        <div className="mx-auto flex max-w-300 flex-wrap items-center justify-between gap-x-5 px-5 py-3 sm:px-8">
          <a href="#top" className="inline-flex min-h-11 items-center gap-3 font-display text-[17px] font-semibold">
            <span aria-hidden="true" className="grid size-9 place-items-center rounded-md border border-[#695594] bg-[#251c3d] font-mono text-sm text-accent">AT</span>
            Ashish Thengari
          </a>
          <nav aria-label="Portfolio" className="order-last flex w-full items-center justify-between gap-3 sm:order-0 sm:w-auto sm:justify-center sm:gap-7">
            {navigation.map(([label, href]) => <a key={href} href={href} className="inline-flex min-h-11 items-center text-sm text-muted hover:text-white">{label}</a>)}
          </nav>
          <a href="#contact" className="inline-flex min-h-11 items-center gap-2 rounded-md border border-line px-3 text-sm font-semibold text-accent hover:border-accent sm:px-4">Contact <Icon name="diagonal" /></a>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section aria-labelledby="name" className="border-b border-line bg-[radial-gradient(ellipse_at_80%_30%,#251a40_0%,transparent_58%)]">
          <div className="mx-auto max-w-300 px-5 sm:px-8">
            <div className="grid items-center gap-10 pt-12 pb-12 md:grid-cols-[1.1fr_1fr] md:gap-12 md:pt-20 md:pb-16">
              <div>
                <p className="mb-5 flex items-center gap-3 font-mono text-sm tracking-[.15em] text-accent"><span className="h-px w-7 bg-accent" /> DEVELOPER PORTFOLIO</p>
                <h1 id="name" className="font-display text-[clamp(3.2rem,9vw,6.55rem)] leading-[.88] font-semibold tracking-[-.082em] md:text-[clamp(3.5rem,7.7vw,6.55rem)]">Ashish<br /><span className="text-accent">Thengari<span aria-hidden="true">.</span></span></h1>
                <p className="mt-6 font-display text-xl font-medium tracking-tight sm:text-2xl">Software Developer &amp; Team Lead</p>
                <p className="mt-3 max-w-md text-base leading-relaxed text-muted">I build and improve enterprise applications for commodity trading, logistics, and dealership operations, from client requirements through production support.</p>
                <p className="mt-4 flex items-center gap-2 text-sm text-muted"><Icon name="pin" className="size-4 text-accent" /> Ramtek, Maharashtra, India</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a href="#experience" className="inline-flex min-h-12 items-center gap-3 rounded-md bg-accent px-4 text-sm font-bold text-ink transition-colors hover:bg-[#e0d4ff]">View experience <Icon name="down" /></a>
                  <a href="#contact" className="inline-flex min-h-12 items-center gap-3 rounded-md border border-line bg-panel px-4 text-sm font-semibold transition-colors hover:border-accent">Get in touch <Icon name="diagonal" /></a>
                </div>
              </div>
              <SystemsIllustration />
            </div>

            <dl className="grid border-t border-line sm:grid-cols-3 sm:divide-x sm:divide-line">
              {facts.map(([value, label], i) => (
                <div key={label} className={`flex items-center gap-4 border-b border-line py-4 last:border-b-0 sm:border-b-0 sm:py-5 ${i ? 'sm:pl-5 lg:pl-8' : ''}`}>
                  <span aria-hidden="true" className="font-mono text-sm text-accent">0{i + 1}</span>
                  <div>
                    <dt className="font-display text-lg font-semibold tracking-tight sm:text-[21px]">{value}</dt>
                    <dd className="text-sm text-muted">{label}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="experience" aria-labelledby="experience-heading" className="mx-auto max-w-300 px-5 py-14 sm:px-8 sm:py-18">
          <SectionTitle id="experience-heading" number="01" label="CAREER">Professional experience</SectionTitle>
          <div className="space-y-4">
            {roles.map(role => (
              <article key={role.company} className="grid gap-5 rounded-xl border border-line bg-panel p-5 sm:p-7 md:grid-cols-[.85fr_1.35fr] md:gap-8">
                <div>
                  <p className="flex flex-wrap items-center gap-2 font-mono text-sm text-accent">
                    {role.current && <span aria-hidden="true" className="size-2 rounded-full bg-accent" />}{role.period}
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight">{role.title}</h3>
                  <p className="mt-1 text-base text-muted">{role.company} · Nagpur</p>
                  <span className="mt-4 inline-block rounded border border-[#594678] bg-[#211832] px-2.5 py-1 text-sm text-accent">{role.domain}</span>
                </div>
                <ul className="space-y-3 text-base leading-relaxed text-muted">
                  {role.highlights.map(point => <li key={point} className="flex gap-3"><span aria-hidden="true" className="mt-[.68em] size-1.5 shrink-0 rounded-full bg-accent" />{point}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" aria-labelledby="skills-heading" className="border-y border-line bg-[#100d19]">
          <div className="mx-auto max-w-300 px-5 py-14 sm:px-8 sm:py-18">
            <SectionTitle id="skills-heading" number="02" label="TOOLKIT">Technical skills</SectionTitle>
            <div className="grid gap-4 md:grid-cols-3">
              {skills.map(group => (
                <article key={group.title} className="rounded-xl border border-line bg-panel p-5 sm:p-6">
                  <Icon name={group.icon} className="mb-4 size-7 text-accent" />
                  <h3 className="mb-4 font-display text-xl font-semibold tracking-tight">{group.title}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map(item => <li key={item} className="rounded-md border border-line bg-ink px-2.5 py-1 text-sm text-muted">{item}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="education" aria-labelledby="education-heading" className="mx-auto max-w-300 px-5 py-14 sm:px-8 sm:py-18">
          <SectionTitle id="education-heading" number="03" label="BACKGROUND">Education &amp; certifications</SectionTitle>
          <div className="grid gap-4 md:grid-cols-2">
            <article className="rounded-xl border border-line bg-panel p-5 sm:p-7">
              <p className="font-mono text-sm text-accent">2012 — 2016</p>
              <h3 className="mt-3 font-display text-xl font-semibold tracking-tight">Bachelor of Engineering in Computer Technology</h3>
              <p className="mt-2 text-base text-muted">Kavikulguru Institute of Technology and Science, Ramtek</p>
            </article>
            <article className="rounded-xl border border-line bg-panel p-5 sm:p-7">
              <h3 className="font-display text-xl font-semibold tracking-tight">Certifications</h3>
              <ul className="mt-3 list-inside list-disc space-y-2 text-base text-muted marker:text-accent">
                <li>Foundational C# with Microsoft</li>
                <li>Java certification course</li>
              </ul>
            </article>
          </div>
          <p className="mt-6 text-base text-muted"><strong className="font-semibold text-white">Languages:</strong> English, Marathi, Hindi</p>
        </section>

        <section id="contact" aria-labelledby="contact-heading" className="mx-auto max-w-300 px-5 pb-14 sm:px-8 sm:pb-18">
          <div className="rounded-xl border border-[#624e86] bg-[linear-gradient(115deg,#241835,#151123)] p-5 sm:p-9">
            <SectionTitle id="contact-heading" number="04" label="CONTACT">Let’s get in touch.</SectionTitle>
            <a href={`mailto:${email}`} className="inline-flex min-h-12 max-w-full items-center gap-2 rounded-md bg-accent px-3 text-sm font-bold break-all text-ink hover:bg-[#e0d4ff] sm:px-4"><span>{email}</span><Icon name="diagonal" className="size-4 shrink-0" /></a>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-300 flex-wrap items-center justify-between gap-x-4 px-5 py-3 text-sm text-muted sm:px-8">
          <p>© {now.getFullYear()} Ashish Thengari</p>
          <a href="#top" className="inline-flex min-h-11 items-center gap-2 hover:text-accent">Back to top <Icon name="up" /></a>
        </div>
      </footer>
    </div>
  )
}
