import FAQ from '@/components/FAQ'

// ─── Data ────────────────────────────────────────────────────────────────────

const speakers = [
  { initials: 'SK', name: 'Sarah Kim', role: 'Lead Designer', company: 'DesignLab', color: '#FF6B2B', tag: 'Design Systems', tagColor: '#FFD60A' },
  { initials: 'MR', name: 'Marcus Reid', role: 'Founder', company: 'FlowAgency', color: '#E8186D', tag: 'Freelancing', tagColor: '#AADB1E' },
  { initials: 'AL', name: 'Aisha Lowe', role: 'Dev Advocate', company: 'Webflow', color: '#9747FF', tag: 'No-Code', tagColor: '#FF6B2B' },
  { initials: 'TO', name: 'Tom Okoro', role: 'Creative Director', company: 'Studio88', color: '#00BFA6', tag: 'Branding', tagColor: '#E8186D' },
  { initials: 'JP', name: 'Julia Park', role: 'UX Engineer', company: 'Novu', color: '#FFD60A', tag: 'Interactions', tagColor: '#9747FF' },
  { initials: 'DS', name: 'David Singh', role: 'Growth Lead', company: 'LaunchPad', color: '#AADB1E', tag: 'Growth', tagColor: '#FF6B2B' },
  { initials: 'CR', name: 'Cleo Rivers', role: 'Accessibility Lead', company: 'A11yFirst', color: '#FF6B2B', tag: 'Accessibility', tagColor: '#00BFA6' },
  { initials: 'NW', name: 'Nate Walsh', role: 'Animation Dev', company: 'MotionHQ', color: '#E8186D', tag: 'Motion Design', tagColor: '#FFD60A' },
]

const testimonials = [
  {
    quote: "FlowFest completely changed the way I think about community. I left with 10 new collaborators and a ton of inspiration.",
    name: 'Priya Mehta',
    role: 'Freelance Designer',
    initials: 'PM',
    color: '#FF6B2B',
  },
  {
    quote: "The energy at FlowFest is unreal. It's not just a conference — it's a movement. Can't wait for the next one.",
    name: 'Jake Torres',
    role: 'Agency Owner',
    initials: 'JT',
    color: '#E8186D',
  },
  {
    quote: "I came as an attendee, spoke the following year, and now I'm a sponsor. FlowFest is genuinely the best in the space.",
    name: 'Lena Fischer',
    role: 'Design Lead at Craft',
    initials: 'LF',
    color: '#9747FF',
  },
  {
    quote: "Every talk was packed with real insights, not fluff. The workshops alone were worth the ticket price.",
    name: 'Omar Hussain',
    role: 'No-Code Developer',
    initials: 'OH',
    color: '#00BFA6',
  },
  {
    quote: "The vibe is festival, the content is world-class. FlowFest nails the balance between fun and learning.",
    name: 'Zara Thompson',
    role: 'Creative Director',
    initials: 'ZT',
    color: '#AADB1E',
  },
  {
    quote: "Honestly felt like a family reunion for web builders. I've been to dozens of conferences — none compare.",
    name: 'Ben Nakamura',
    role: 'Product Designer',
    initials: 'BN',
    color: '#FFD60A',
  },
]

const stats = [
  { value: '2,400+', label: 'Attendees' },
  { value: '40+', label: 'Speakers' },
  { value: '12', label: 'Cities' },
  { value: '5', label: 'Years Running' },
]

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Speakers', href: '#speakers' },
  { label: 'Community', href: '#community' },
  { label: 'FAQ', href: '#faq' },
]

const tickerItems = [
  { label: '✦ WebFlow Conf', bg: '#FF6B2B', fg: '#1A1A1A' },
  { label: '✦ FlowFest 2025', bg: '#FFD60A', fg: '#1A1A1A' },
  { label: '✦ Get Tickets',   bg: '#AADB1E', fg: '#1A1A1A' },
  { label: '✦ Meet Speakers', bg: '#00BFA6', fg: '#1A1A1A' },
  { label: '✦ Join the Fest', bg: '#9747FF', fg: '#ffffff' },
  { label: '✦ Spring 2025',   bg: '#E8186D', fg: '#ffffff' },
]

// ─── Hero Rainbow Arcs ───────────────────────────────────────────────────────

function RainbowArcs() {
  const arcs = [
    { r: 320, stroke: '#1A1A1A', width: 38 },
    { r: 282, stroke: '#FF6B2B', width: 38 },
    { r: 244, stroke: '#FFD60A', width: 38 },
    { r: 206, stroke: '#AADB1E', width: 38 },
    { r: 168, stroke: '#00BFA6', width: 38 },
    { r: 130, stroke: '#9747FF', width: 38 },
    { r: 92,  stroke: '#E8186D', width: 38 },
    { r: 54,  stroke: '#FF6B2B', width: 38 },
  ]

  return (
    <svg
      viewBox="0 0 640 340"
      width="640"
      height="340"
      className="absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none"
      style={{ zIndex: 0 }}
      aria-hidden="true"
    >
      {arcs.map((arc, i) => (
        <circle
          key={i}
          cx="320"
          cy="0"
          r={arc.r}
          fill="none"
          stroke={arc.stroke}
          strokeWidth={arc.width}
        />
      ))}
    </svg>
  )
}

// ─── Speaker Card ─────────────────────────────────────────────────────────────

function SpeakerCard({
  initials, name, role, company, color, tag, tagColor,
}: {
  initials: string; name: string; role: string; company: string;
  color: string; tag: string; tagColor: string;
}) {
  return (
    <div className="bg-white border-2 border-[#1A1A1A] rounded-3xl p-6 flex flex-col items-center text-center shadow-[4px_4px_0px_#1A1A1A] hover:shadow-[6px_6px_0px_#1A1A1A] hover:-translate-y-1 hover:scale-[1.02] transition-all duration-200 scroll-reveal">
      <div
        className="w-20 h-20 rounded-full flex items-center justify-center text-white text-2xl font-black mb-4 border-4 border-[#1A1A1A]"
        style={{ backgroundColor: color }}
      >
        {initials}
      </div>
      <h3 className="font-black text-[#1A1A1A] text-lg leading-tight">{name}</h3>
      <p className="text-sm text-[#666] font-medium mt-1">{role}</p>
      <p className="text-sm text-[#888] mb-4">{company}</p>
      <span
        className="text-xs font-black px-3 py-1.5 rounded-full border-2 border-[#1A1A1A] uppercase tracking-wide"
        style={{ backgroundColor: tagColor }}
      >
        {tag}
      </span>
    </div>
  )
}

// ─── Testimonial Card ─────────────────────────────────────────────────────────

function TestimonialCard({
  quote, name, role, initials, color,
}: {
  quote: string; name: string; role: string; initials: string; color: string;
}) {
  return (
    <div className="bg-white border-2 border-[#1A1A1A] rounded-3xl p-6 shadow-[4px_4px_0px_#1A1A1A] flex flex-col gap-4 hover:shadow-[6px_6px_0px_#1A1A1A] hover:-translate-y-1 hover:scale-[1.01] transition-all duration-200 scroll-reveal">
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <span key={i} className="text-[#FFD60A] text-xl">★</span>
        ))}
      </div>
      <p className="text-[#1A1A1A] leading-relaxed flex-1">&ldquo;{quote}&rdquo;</p>
      <div className="flex items-center gap-3 mt-2">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-black border-2 border-[#1A1A1A]"
          style={{ backgroundColor: color }}
        >
          {initials}
        </div>
        <div>
          <p className="font-bold text-[#1A1A1A] text-sm">{name}</p>
          <p className="text-[#888] text-xs">{role}</p>
        </div>
      </div>
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <main className="flex-1">

      {/* ── Scroll Progress Bar ───────────────────────────────────────────── */}
      <div id="progress-bar" aria-hidden="true" />

      {/* ── Navigation ───────────────────────────────────────────────────── */}
      <nav className="sticky top-0 z-50 bg-white border-b-2 border-[#1A1A1A]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#FF6B2B] border-2 border-[#1A1A1A] flex items-center justify-center">
              <span className="text-white font-black text-xs">F!</span>
            </div>
            <span className="font-black text-[#1A1A1A] text-xl tracking-tight">
              Flow<span className="text-[#FF6B2B]">Fest</span>
            </span>
          </a>

          {/* Desktop nav links */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="font-semibold text-[#1A1A1A] text-sm hover:text-[#FF6B2B] transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right side: CTA + hamburger */}
          <div className="flex items-center gap-3">
            <a
              href="#tickets"
              className="bg-[#FF6B2B] text-white font-black text-sm px-6 py-2.5 rounded-full border-2 border-[#1A1A1A] shadow-[3px_3px_0px_#1A1A1A] hover:shadow-[5px_5px_0px_#1A1A1A] hover:-translate-y-0.5 transition-all"
            >
              Get Tickets
            </a>

            {/* Hamburger — mobile only */}
            <label
              htmlFor="nav-toggle"
              className="md:hidden cursor-pointer flex flex-col gap-1.5 w-10 h-10 items-center justify-center"
              aria-label="Toggle navigation menu"
            >
              <span className="ham-line ham-line-1" />
              <span className="ham-line ham-line-2" />
              <span className="ham-line ham-line-3" />
            </label>
            <input type="checkbox" id="nav-toggle" className="sr-only" />
          </div>
        </div>

        {/* Mobile dropdown menu */}
        <div className="mobile-menu border-t-2 border-[#1A1A1A] bg-white px-6 py-4">
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="font-semibold text-[#1A1A1A] text-base hover:text-[#FF6B2B] transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section id="home" className="relative bg-[#FFF8EE] pt-8 pb-0 overflow-hidden min-h-[680px] flex flex-col">
        {/* Rainbow arcs — slowly rotating decoration */}
        <RainbowArcs />

        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 pt-56 pb-12 text-center flex flex-col items-center">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-[#FFD60A] border-2 border-[#1A1A1A] rounded-full px-5 py-2 mb-8 shadow-[3px_3px_0px_#1A1A1A] animate-hero animate-hero-d1">
            <span className="text-xs font-black uppercase tracking-widest text-[#1A1A1A]">
              ★ The Next Fest Tour — 2025
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-black text-[#1A1A1A] text-5xl md:text-7xl leading-[1.05] tracking-tight mb-6 animate-hero animate-hero-d2">
            <span className="text-[#FF6B2B]">WebFlow chat,</span>
            <br />
            festival vibes,
            <br />
            <span className="text-[#E8186D]">good times,</span>
            <br />
            launch friends!
          </h1>

          {/* Sub-text */}
          <p className="text-[#444] text-lg md:text-xl max-w-xl mb-3 leading-relaxed animate-hero animate-hero-d3">
            The community event for web builders, no-code creators, and everyone who ships beautiful things on the internet.
          </p>
          <p className="text-[#888] font-semibold text-sm mb-10 tracking-wide uppercase animate-hero animate-hero-d3">
            Multiple cities · Spring &amp; Summer 2025
          </p>

          {/* CTA buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-16 animate-hero animate-hero-d4">
            <a
              href="#tickets"
              className="bg-[#FF6B2B] text-white font-black text-base px-10 py-4 rounded-full border-2 border-[#1A1A1A] shadow-[4px_4px_0px_#1A1A1A] hover:shadow-[6px_6px_0px_#1A1A1A] hover:-translate-y-0.5 transition-all animate-pulse-glow"
            >
              Get Your Ticket →
            </a>
            <a
              href="#speakers"
              className="bg-white text-[#1A1A1A] font-bold text-base px-10 py-4 rounded-full border-2 border-[#1A1A1A] shadow-[4px_4px_0px_#1A1A1A] hover:shadow-[6px_6px_0px_#1A1A1A] hover:-translate-y-0.5 transition-all"
            >
              Meet the Speakers
            </a>
          </div>

          {/* Attendee avatar row */}
          <div className="flex items-center justify-center gap-3 flex-wrap animate-hero animate-hero-d5">
            <div className="flex -space-x-3">
              {(['#FF6B2B','#E8186D','#9747FF','#00BFA6','#FFD60A','#AADB1E'] as const).map((c, i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-black"
                  style={{ backgroundColor: c, zIndex: 6 - i }}
                >
                  {['SK','MR','AL','TO','JP','DS'][i]}
                </div>
              ))}
            </div>
            <p className="text-sm text-[#666] font-semibold">
              <span className="text-[#1A1A1A] font-black">2,400+</span> community members
            </p>
          </div>
        </div>

        {/* Marquee ticker */}
        <div className="mt-auto overflow-hidden border-t-2 border-[#1A1A1A] h-10" aria-hidden="true">
          <div className="animate-marquee flex items-center h-10" style={{ width: 'max-content' }}>
            {[0, 1].map((copy) => (
              <div key={copy} className="flex items-center h-10">
                {tickerItems.map((item, i) => (
                  <span
                    key={i}
                    className="px-8 h-full flex items-center font-black text-sm whitespace-nowrap"
                    style={{ backgroundColor: item.bg, color: item.fg }}
                  >
                    {item.label}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Speakers ─────────────────────────────────────────────────────── */}
      <section id="speakers" className="py-20 px-6 bg-[#FFF8EE]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <span className="inline-block bg-[#E8186D] text-white text-sm font-black px-4 py-1 rounded-full mb-4 border-2 border-[#1A1A1A] shadow-[2px_2px_0px_#1A1A1A] uppercase tracking-wide">
              2025 Lineup
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-[#1A1A1A] leading-tight">
              Meet the <span className="text-[#FF6B2B]">Speakers</span>
            </h2>
            <p className="text-[#666] mt-4 text-lg max-w-xl mx-auto">
              World-class creators, builders, and community leaders sharing what&apos;s working right now.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {speakers.map((s) => (
              <SpeakerCard key={s.name} {...s} />
            ))}
          </div>

          <div className="text-center mt-10">
            <a
              href="#"
              className="inline-flex items-center gap-2 bg-white font-bold text-[#1A1A1A] px-8 py-3 rounded-full border-2 border-[#1A1A1A] shadow-[3px_3px_0px_#1A1A1A] hover:shadow-[5px_5px_0px_#1A1A1A] hover:-translate-y-0.5 transition-all"
            >
              View all speakers →
            </a>
          </div>
        </div>
      </section>

      {/* ── Flo! Mascot Section ───────────────────────────────────────────── */}
      <section id="community" className="py-20 px-6 bg-[#FF6B2B] border-y-2 border-[#1A1A1A]">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Text side */}
          <div>
            <span className="inline-block bg-[#FFD60A] text-[#1A1A1A] text-sm font-black px-4 py-1 rounded-full mb-6 border-2 border-[#1A1A1A] shadow-[2px_2px_0px_#1A1A1A] uppercase tracking-wide">
              Our Community
            </span>
            <h2
              className="text-7xl md:text-9xl font-black text-white leading-none tracking-tighter mb-6"
              style={{ textShadow: '6px 6px 0px #1A1A1A' }}
            >
              Flo!
            </h2>
            <p className="text-white text-xl font-semibold leading-relaxed mb-4">
              Flo is the heart of FlowFest — our vibrant community mascot and spirit guide for everything web-build.
            </p>
            <p className="text-[#FFE8DC] text-lg leading-relaxed mb-8">
              She represents the energy, curiosity, and creativity that every FlowFest attendee brings to the table. Whether you&apos;re a seasoned pro or just starting out, Flo&apos;s got your back.
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-2 bg-[#1A1A1A] text-white font-black px-8 py-4 rounded-full border-2 border-[#1A1A1A] shadow-[4px_4px_0px_white] hover:shadow-[6px_6px_0px_white] hover:-translate-y-0.5 transition-all"
            >
              Join the community
            </a>
          </div>

          {/* Mascot illustration */}
          <div className="flex justify-center">
            <div className="relative animate-float">
              <div className="w-72 h-72 md:w-96 md:h-96 rounded-full bg-[#FFD60A] border-4 border-[#1A1A1A] shadow-[8px_8px_0px_#1A1A1A] flex items-center justify-center overflow-hidden">
                <div className="flex flex-col items-center gap-2">
                  {/* Head */}
                  <div className="w-36 h-36 rounded-full bg-[#F5C090] border-[3px] border-[#1A1A1A] flex items-center justify-center relative">
                    {/* Eyes */}
                    <div className="absolute top-8 flex gap-7">
                      <div className="w-4 h-5 rounded-full bg-[#1A1A1A]" />
                      <div className="w-4 h-5 rounded-full bg-[#1A1A1A]" />
                    </div>
                    {/* Smile */}
                    <div
                      className="absolute bottom-7 w-14 h-6 border-[#1A1A1A]"
                      style={{
                        borderBottom: '3px solid #1A1A1A',
                        borderLeft: '3px solid #1A1A1A',
                        borderRight: '3px solid #1A1A1A',
                        borderRadius: '0 0 50px 50px',
                      }}
                    />
                  </div>
                  {/* Name tag */}
                  <div className="bg-[#1A1A1A] text-[#FFD60A] font-black text-2xl px-6 py-2 rounded-full">
                    Flo!
                  </div>
                </div>
              </div>
              {/* Decorative dots */}
              <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-[#E8186D] border-2 border-[#1A1A1A]" />
              <div className="absolute -bottom-4 -left-4 w-10 h-10 rounded-full bg-[#9747FF] border-2 border-[#1A1A1A]" />
              <div className="absolute top-1/2 -right-6 w-8 h-8 rounded-full bg-[#AADB1E] border-2 border-[#1A1A1A]" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats ─────────────────────────────────────────────────────────── */}
      <section className="py-20 px-6 bg-[#1A1A1A]">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => {
              const colors = ['#FF6B2B', '#FFD60A', '#E8186D', '#AADB1E']
              return (
                <div
                  key={stat.label}
                  className="text-center border-2 border-white/10 rounded-3xl p-8 scroll-reveal"
                >
                  <div className="text-5xl md:text-6xl font-black mb-2 stat-pop" style={{ color: colors[i] }}>
                    {stat.value}
                  </div>
                  <div className="text-white/60 font-semibold text-sm uppercase tracking-widest">
                    {stat.label}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────────────────────────────── */}
      <section className="py-20 px-6 bg-[#FFF8EE]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <span className="inline-block bg-[#9747FF] text-white text-sm font-black px-4 py-1 rounded-full mb-4 border-2 border-[#1A1A1A] shadow-[2px_2px_0px_#1A1A1A] uppercase tracking-wide">
              The Community Speaks
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-[#1A1A1A] leading-tight">
              What people <span className="text-[#E8186D]">are saying</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <TestimonialCard key={t.name} {...t} />
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────────────────────────────── */}
      <div id="faq">
        <FAQ />
      </div>

      {/* ── Ticket CTA ───────────────────────────────────────────────────── */}
      <section id="tickets" className="py-24 px-6 bg-[#FFD60A] border-t-2 border-b-2 border-[#1A1A1A]">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block bg-[#1A1A1A] text-white text-sm font-black px-4 py-1 rounded-full mb-6 uppercase tracking-wide">
            Limited Spots Available
          </div>
          <h2
            className="text-5xl md:text-7xl font-black text-[#1A1A1A] leading-tight mb-6"
            style={{ textShadow: '4px 4px 0px rgba(0,0,0,0.1)' }}
          >
            Get your ticket
            <br />
            <span className="text-[#FF6B2B]">here!</span>
          </h2>
          <p className="text-[#444] text-xl max-w-xl mx-auto mb-10">
            Join thousands of web builders for the most energetic design and development festival of the year.
          </p>

          {/* Email form */}
          <form className="flex flex-col sm:flex-row items-stretch gap-3 max-w-md mx-auto mb-8">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 px-6 py-4 rounded-full border-2 border-[#1A1A1A] font-semibold text-[#1A1A1A] bg-white shadow-[3px_3px_0px_#1A1A1A] outline-none focus:shadow-[5px_5px_0px_#1A1A1A] transition-all placeholder:text-[#999]"
            />
            <button
              type="submit"
              className="bg-[#FF6B2B] text-white font-black px-8 py-4 rounded-full border-2 border-[#1A1A1A] shadow-[3px_3px_0px_#1A1A1A] hover:shadow-[5px_5px_0px_#1A1A1A] hover:-translate-y-0.5 transition-all whitespace-nowrap"
            >
              Reserve My Spot →
            </button>
          </form>

          <p className="text-sm text-[#666] font-medium">
            No spam, ever. Cancel anytime. Early bird pricing ends soon.
          </p>
        </div>
      </section>

      {/* ── Footer ────────────────────────────────────────────────────────── */}
      <footer className="bg-[#1A1A1A] text-white px-6 pt-16 pb-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div className="md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-full bg-[#FF6B2B] border-2 border-white/20 flex items-center justify-center">
                  <span className="text-white font-black text-xs">F!</span>
                </div>
                <span className="font-black text-white text-xl tracking-tight">
                  Flow<span className="text-[#FF6B2B]">Fest</span>
                </span>
              </div>
              <p className="text-white/50 text-sm leading-relaxed mb-6">
                The community festival for web builders. Festival vibes, world-class content.
              </p>
              {/* Social icons */}
              <div className="flex gap-3">
                {['X', 'IG', 'YT', 'IN'].map((icon) => (
                  <a
                    key={icon}
                    href="#"
                    className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/60 transition-colors text-xs font-bold"
                  >
                    {icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Event links */}
            <div>
              <h4 className="font-black text-white text-sm uppercase tracking-widest mb-5">Event</h4>
              <ul className="space-y-3">
                {['Speakers', 'Schedule', 'Workshops', 'Sponsors', 'Venue'].map((l) => (
                  <li key={l}>
                    <a href="#" className="text-white/50 text-sm hover:text-white transition-colors">{l}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Community links */}
            <div>
              <h4 className="font-black text-white text-sm uppercase tracking-widest mb-5">Community</h4>
              <ul className="space-y-3">
                {['About Flo!', 'Discord', 'Newsletter', 'Blog', 'Podcast'].map((l) => (
                  <li key={l}>
                    <a href="#" className="text-white/50 text-sm hover:text-white transition-colors">{l}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="font-black text-white text-sm uppercase tracking-widest mb-5">Resources</h4>
              <ul className="space-y-3">
                {['Speaker Applications', 'Volunteer', 'Press Kit', 'Contact Us', 'FAQ'].map((l) => (
                  <li key={l}>
                    <a href="#" className="text-white/50 text-sm hover:text-white transition-colors">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/30 text-sm">© 2025 FlowFest. All rights reserved.</p>
            <div className="flex gap-6">
              {['Privacy Policy', 'Terms of Service', 'Code of Conduct'].map((l) => (
                <a key={l} href="#" className="text-white/30 text-xs hover:text-white/60 transition-colors">
                  {l}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>

    </main>
  )
}
