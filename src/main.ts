import './style.css'
import { trackPortfolioPageView } from './analytics'
import { visibleProjectsButton } from './project-rocket-viewport'
import { observeTextReveals } from './text-reveal'

const arrow = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13M10 4l6 6-6 6"/></svg>'
const projectShareButton = (slug: string, title: string) => `<button class="project-share-button" type="button" data-project-share="${slug}" aria-label="Copy link to ${title}" title="Copy project link"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.7 10.6 6.6-4.2m-6.6 7 6.6 4.2"/></svg></button>`

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="topbar">
    <a class="wordmark" href="#top" aria-label="Santhosh Kumar, home">SK<span>/</span></a>
    <nav class="main-nav" id="primary-navigation" aria-label="Main navigation"><a href="#projects">Projects</a><a href="#experience">Experience</a><a href="#skills">Skills</a></nav>
    <div class="header-contact"><div class="social-links" aria-label="Social profiles"><a class="header-social" href="https://github.com/SantoshKumarRavi" target="_blank" rel="noreferrer" title="GitHub" aria-label="GitHub (opens in a new tab)"><span class="social-short" aria-hidden="true"><svg class="github-mark" viewBox="0 0 24 24"><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.68-3.76-1.32-3.76-1.32-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 .1.63 2.42 3.43 1.82.1-.73.4-1.23.7-1.51-2.47-.28-5.07-1.24-5.07-5.5 0-1.22.44-2.21 1.16-2.99-.12-.28-.5-1.42.11-2.95 0 0 .95-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.72.78 1.16 1.77 1.16 2.99 0 4.27-2.61 5.21-5.09 5.49.4.35.75 1.02.75 2.06v3.05c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"/></svg></span><span class="social-full">GitHub ↗</span></a><a class="header-social" href="https://www.linkedin.com/in/santhosh-kumar-r-497233207" target="_blank" rel="noreferrer" title="LinkedIn" aria-label="LinkedIn (opens in a new tab)"><span class="social-short social-linkedin" aria-hidden="true"><svg class="linkedin-mark" viewBox="0 0 24 24"><path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.34H4.98V9.02h2.95v9.32ZM6.46 7.75a1.71 1.71 0 1 1 .02-3.42 1.71 1.71 0 0 1-.02-3.42Zm11.88 10.59h-2.94v-4.53c0-1.08-.02-2.46-1.5-2.46-1.5 0-1.73 1.17-1.73 2.38v4.61H9.23V9.02h2.82v1.27h.04c.39-.73 1.35-1.5 2.78-1.5 2.97 0 3.51 1.95 3.51 4.49v5.06Z"/></svg></span><span class="social-full">LinkedIn ↗</span></a></div><a class="phone-link" href="tel:+918428497261" title="Call Santhosh" aria-label="Call Santhosh at +91 84284 97261"><svg class="phone-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.56 3.58.56a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.56 3.58a1 1 0 0 1-.25 1.01l-2.19 2.2Z"/></svg><span class="phone-number">+91 84284 97261</span></a><a class="email-link" href="mailto:drsanthosh1997@gmail.com" title="Email Santhosh" aria-label="Email Santhosh at drsanthosh1997@gmail.com"><svg class="email-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 5.5h17v13h-17zM4 6l8 7 8-7"/></svg><span class="email-label">Email ${arrow}</span></a><button class="theme-toggle" type="button" aria-label="Switch to light mode" title="Switch to light mode"><svg class="theme-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg></button></div>
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-navigation" aria-label="Open navigation menu"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
  </header>
  <div class="availability"><span class="availability-dot"></span><strong>OPEN TO WORK</strong><span class="availability-copy">LOOKING FOR OPPORTUNITIES</span></div>

  <main id="main">
    <section class="hero" id="top" aria-labelledby="hero-title">
      <div class="hero-grid page-wrap">
        <div class="hero-copy">
          <div class="eyebrow"><span>SOFTWARE ENGINEERING</span><span class="eyebrow-slash">/</span><span>3+ YEARS IN PRODUCTION</span></div>
          <h1 id="hero-title">Thoughtful<br>engineering.<br><em>Reliable <span class="hero-title-mobile-word">software.</span></em></h1>
          <p class="hero-intro">Software Developer with 3+ years building production AI-first products. Open to work and looking for opportunities.</p>
          <div class="hero-actions"><a class="button button-primary" href="#projects" data-project-rocket-target>See my projects ${arrow}</a><a class="resume-link" href="/Santhosh_Kumar_R_Resume.pdf" download>Download resume <span aria-hidden="true">↗</span></a></div>
        </div>
        <div class="skill-map" role="group" aria-label="Core technologies across the engineering stack">
          <svg class="map-lines" viewBox="0 0 600 430" preserveAspectRatio="none" aria-hidden="true"><path d="M55 90 170 65 300 98 435 70 550 110M65 200 190 175 315 210 445 180 545 220M55 315 180 290 310 325 440 295 550 335M55 90l10 110-10 115M170 65l20 110-10 115M300 98l15 112-5 115M435 70l10 110-5 115M550 110l-5 110 5 115"/><circle cx="55" cy="90" r="3"/><circle cx="300" cy="98" r="3"/><circle cx="550" cy="110" r="3"/><circle cx="190" cy="175" r="3"/><circle cx="445" cy="180" r="3"/><circle cx="55" cy="315" r="3"/><circle cx="310" cy="325" r="3"/><circle cx="550" cy="335" r="3"/></svg>
          <span class="skill-node node-ts">JavaScript</span><span class="skill-node node-node">TypeScript</span><span class="skill-node node-rag">Python</span><span class="skill-node node-oauth">Java</span><span class="skill-node node-react">React</span><span class="skill-node node-mongo">Next.js</span><span class="skill-node node-mqtt">React Native</span><span class="skill-node node-aws">Electron.js</span><span class="skill-node node-node">Node.js</span><span class="skill-node node-react">NestJS</span><span class="skill-node node-mongo">Express.js</span><span class="skill-node node-rag">Spring Boot</span><span class="skill-node node-oauth">FastAPI</span><span class="skill-node node-aws">Django</span><span class="skill-node node-mongo">MySQL</span><span class="skill-node node-node">PostgreSQL</span><span class="skill-node node-react">MongoDB</span><span class="skill-node node-aws">AWS</span><span class="skill-node node-mqtt">GCP</span><span class="skill-node node-rag">Stripe</span><span class="skill-node node-oauth">PayPal</span><span class="skill-node node-rag">LemonSqueezy</span><span class="skill-node node-mongo">Git</span><span class="skill-node node-node">MQTT</span><span class="skill-node node-react">RAG</span>
        </div>
      </div>
      <div class="hero-bottom page-wrap"><span>FROM SYSTEM DESIGN TO SHIPPED SOFTWARE</span><a href="#proof">SCROLL TO EXPLORE <span aria-hidden="true">↓</span></a></div>
    </section>

    <section class="proof-band" id="proof" aria-label="Selected product scale metrics"><div class="proof-inner page-wrap">
      <div class="proof-label"><span>ENGINEERING<br>AT REAL SCALE</span><span class="proof-mark">↘</span></div>
      <div class="metric"><strong>16.1<span>K+</span></strong><span>AI product users</span></div><div class="metric"><strong>11.6<span>K+</span></strong><span>Organizations</span></div><div class="metric"><strong>260<span>K+</span></strong><span>Network users</span></div><div class="metric"><strong>80<span>+</span></strong><span>Cities reached</span></div>
    </div></section>

    <section class="work-section section-wrap" id="projects">
      <div class="section-heading"><div><div class="eyebrow section-kicker">01 / SELECTED PROJECTS</div><h2>Engineering measured<br>in <em>what it enables.</em></h2></div><p>Systems that solve practical problems, support real people, and keep working as they grow.</p></div>

            <div class="personal-projects"><div class="personal-project-grid">
        <article class="personal-project-card project-target" id="project-multi-agent-ads">${projectShareButton('multi-agent-ads-creation', 'Multi-Agent Ads Creation')}<img class="personal-project-visual" src="/images/multi-agent-ads-workflow.svg" alt="Workflow: a product catalog is selected and planned by agents, turned into video reels, checked, and sent for review" loading="lazy"><div class="personal-project-content"><div class="case-index">01 / VIDEO AD WORKFLOW</div><h3>Multi-Agent Ads Creation</h3><p>Turns a product catalog into short ad reels: agents select products and plan scenes, then generate and check videos for people to review.</p><div class="personal-project-actions"><a href="https://github.com/SantoshKumarRavi/Multi-Agent-For-Ads-Creation" target="_blank" rel="noreferrer" aria-label="View Multi-Agent Ads Creation on GitHub">GitHub repo <span aria-hidden="true">↗</span></a></div></div></article>
      </div></div>

      <article class="case-study case-iot project-target" id="project-juice">${projectShareButton('juice', 'Juice Power Sharing')}<div class="case-visual iot-visual"><div class="case-topline"><span>HANABI TECHNOLOGIES</span><span>02 / CONNECTED SYSTEMS</span></div><div class="city-network" aria-label="Illustration of a connected city network"><svg viewBox="0 0 600 390" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M-12 80 100 110l85-53 97 54 101-78 71 73 158-22M-15 175l140-26 78 72 80-42 102 51 72-88 162 18M-10 296l95-49 97 39 75-67 97 72 103-42 149 52M55-5l34 127-44 83 69 186M191-8l-12 87 45 112-17 88 65 111M335-7l-14 106 48 70-15 105 57 117M466-8l-18 84 31 85-21 80 58 117"/></svg><span class="city-hub hub-one">MQTT</span><span class="city-hub hub-two">IoT</span><span class="city-hub hub-three">IoT</span><div class="city-center"><span>80+</span><small>CITIES</small></div></div><div class="visual-caption">MQTT / REAL-TIME DEVICE COMMUNICATION</div></div>
        <div class="case-copy"><div class="case-index">02 <span>/</span> CONNECTED MOBILITY</div><h3>Power sharing,<br>connected at scale</h3><p class="case-lede">Reliable access to mobile charging, built into the everyday city.</p><div class="case-scale"><strong>260K+</strong><span>users across<br>80+ cities</span></div><p class="case-detail">Architected the platform system design supporting 600+ stations and more than 400K rental hours. Implemented MQTT-based communication for real-time exchange with IoT devices.</p><div class="tag-list"><span>MQTT</span><span>IoT</span><span>Node.js</span><span>Cloud systems</span></div></div>
      </article>

      <div class="personal-projects"><div class="personal-project-grid">
        <article class="personal-project-card project-target" id="project-quick-copy">${projectShareButton('quick-copy-vault', 'Quick Copy Vault Chrome Extension')}<img class="personal-project-visual" src="/images/quick-copy-vault-workflow.svg" alt="Workflow: save reusable text in a local vault, organize it with tags, search, and copy it when needed" loading="lazy"><div class="personal-project-content"><div class="case-index">03 / REUSABLE TEXT TOOL</div><h3>Quick Copy Vault Chrome Extension</h3><p>Save routine text once, organize it with tags, then find and copy it from a Chrome side panel. Saved items stay in the browser profile.</p><div class="personal-project-actions"><a href="https://github.com/SantoshKumarRavi/Quick-Copy-Chrome-Extension" target="_blank" rel="noreferrer" aria-label="View Quick Copy Vault Chrome Extension on GitHub">GitHub repo <span aria-hidden="true">↗</span></a></div></div></article>
      </div></div>

      <article class="case-study case-ai project-target" id="project-hana-ai">${projectShareButton('hana-ai', 'AI Assistant and RAG')}<div class="case-visual ai-visual"><div class="case-topline"><span>HANABI TECHNOLOGIES</span><span>04 / APPLIED AI</span></div><div class="ai-diagram" aria-label="Illustration of a secured knowledge retrieval flow"><div class="diagram-source">PRIVATE<br>KNOWLEDGE</div><div class="diagram-flow flow-one"></div><div class="diagram-engine"><span>RAG</span></div><div class="diagram-flow flow-two"></div><div class="diagram-answer">GROUNDED<br>ANSWERS</div><span class="diagram-point point-one"></span><span class="diagram-point point-two"></span></div><div class="visual-caption">RETRIEVAL-AUGMENTED GENERATION / MONGODB VECTOR SEARCH</div></div>
        <div class="case-copy"><div class="case-index">04 <span>/</span> AI SYSTEMS</div><h3>AI assistant &amp;<br>knowledge retrieval</h3><p class="case-lede">Helped teams find reliable answers across their organization’s knowledge.</p><div class="case-scale"><strong>16.1K+</strong><span>users<br>11.6K+ organizations</span></div><p class="case-detail">Architected the core system design and built a retrieval-augmented generation pipeline with MongoDB vector search. Led the technical workstream for Google CASA Tier 2 security certification.</p><div class="tag-list"><span>RAG</span><span>MongoDB Vector Search</span><span>OAuth 2.0</span><span>Google CASA Tier 2</span></div></div>
      </article>

      <article class="result-strip project-target" id="project-legal-search">${projectShareButton('legal-search', 'Search Performance')}<div class="result-figure"><span>≈</span>50<span class="result-unit">%</span></div><div class="result-copy"><div class="case-index">05 / SEARCH PERFORMANCE</div><h3>Fewer passes. Faster retrieval.</h3><p>Replaced an iterative, multi-pass legal citation retrieval process with a single direct-search approach, cutting retrieval time by approximately 50%.</p></div><div class="result-note">MEASURED<br>IMPROVEMENT</div></article>
    </section>

    <section class="approach-section"><div class="section-wrap approach-grid"><div class="approach-intro"><div class="eyebrow section-kicker">02 / HOW I ENGINEER</div><h2>Make the hard parts<br><em>hold together.</em></h2><p>I work across the boundaries that make software dependable: data, security, integrations, and the interface people actually use.</p></div><div class="approach-list"><article><span>01</span><div><h3>Design for the full system</h3><p>Architecture that accounts for tenants, traffic, data, and change.</p></div></article><article><span>02</span><div><h3>Secure the everyday paths</h3><p>OAuth, role-based access, billing, and careful integration work.</p></div></article><article><span>03</span><div><h3>Build for imperfect conditions</h3><p>Connected devices, offline desktop workflows, and real networks.</p></div></article></div></div></section>

    <section class="toolkit-section section-wrap" id="skills"><div class="eyebrow section-kicker">03 / SKILLS</div><div class="toolkit-heading"><h2>Technical range,<br><em>built for delivery.</em></h2><a class="resume-link" href="/Santhosh_Kumar_R_Resume.pdf" download>Full resume <span aria-hidden="true">↗</span></a></div><div class="toolkit-grid"><article><span>01 / LANGUAGES</span><p>JavaScript · TypeScript · Python · Java · HTML · CSS</p></article><article><span>02 / FRONTEND &amp; MOBILE</span><p>React · Next.js · React Native · Redux · MobX · Tailwind CSS · Bootstrap · Material UI</p></article><article><span>03 / BACKEND &amp; APIS</span><p>Node.js · NestJS · Express.js · Spring Boot · FastAPI · Django · REST APIs · OAuth 2.0 · RBAC · Webhooks</p></article><article><span>04 / DATA &amp; AI</span><p>MongoDB · Mongoose · MySQL · PostgreSQL · Vector Search · RAG · LangChain · Prompt Engineering</p></article><article><span>05 / CLOUD &amp; SECURITY</span><p>AWS · GCP · Azure · Google CASA Tier 2</p></article><article><span>06 / PAYMENTS &amp; CONNECTED SYSTEMS</span><p>Stripe · PayPal · LemonSqueezy · MQTT · IoT</p></article><article><span>07 / TOOLS &amp; DESKTOP</span><p>Electron.js · Git · Postman · Figma · WordPress</p></article><article><span>08 / LANGUAGES SPOKEN</span><p>English · Kannada · Tamil</p></article></div></section>

    <section class="experience-section" id="experience"><div class="section-wrap"><div class="eyebrow section-kicker">04 / EXPERIENCE &amp; EDUCATION</div><div class="timeline"><article class="timeline-row"><div class="timeline-date">JUN 2023 — OCT 2026</div><div class="timeline-main"><h3>Senior Software Developer <span>· Hanabi Technologies</span></h3><p>Designed the core architecture for AI and connected-device products; built RAG and vector search, three payment gateways, OAuth/RBAC access, MQTT device communication, and offline desktop software. Led the technical workstream for Google CASA Tier 2.</p></div><span class="timeline-type">PRODUCT ENGINEERING</span></article><article class="timeline-row"><div class="timeline-date">DEC 2022 — APR 2023</div><div class="timeline-main"><h3>Software Engineer — Frontend <span>· Youth India e-School</span></h3><p>Assessment and learning systems, responsive web experiences, and a cross-platform HRMS dashboard.</p></div><span class="timeline-type">FRONTEND</span></article><article class="timeline-row education-row"><div class="timeline-date">JUN 2015 — APR 2019</div><div class="timeline-main"><h3>B.E., Mechanical Engineering <span>· K.S.R Institute for Engineering and Technology</span></h3></div><span class="timeline-type">EDUCATION</span></article></div></div></section>

    <section class="contact-section" id="contact"><div class="section-wrap contact-inner"><div class="eyebrow">NEXT CHAPTER</div><h2>Let’s build software<br>people <em>depend on.</em></h2><p>Open to remote Software Developer opportunities. I bring 3+ years of experience delivering production AI and full-stack projects.</p><div class="contact-actions"><a class="button button-light" href="mailto:drsanthosh1997@gmail.com">Start a conversation ${arrow}</a><a class="contact-phone" href="tel:+918428497261">+91 84284 97261</a><a class="contact-email" href="mailto:drsanthosh1997@gmail.com">drsanthosh1997@gmail.com</a></div><div class="contact-place">RASIPURAM, INDIA</div></div></section>
  </main>
  <footer class="footer"><a class="wordmark" href="#top">SK<span>/</span></a><span class="footer-signoff">Made with <svg class="footer-heart" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.8a5.5 5.5 0 0 0-7.8 0L12 5.9l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.3 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg> by Santhosh</span></footer>
  <a class="back-to-top" href="#top" aria-label="Back to top" title="Back to top"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 16V4m-6 6 6-6 6 6"/></svg></a>
`

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

if (!reducedMotion) {
  document.querySelectorAll<HTMLElement>('.skill-node').forEach((node, index) => {
    node.style.setProperty('--node-index', String(index))
  })
}

const backToTop = document.querySelector<HTMLAnchorElement>('.back-to-top')!
const updateBackToTop = () => backToTop.classList.toggle('is-visible', window.scrollY > 520)
window.addEventListener('scroll', updateBackToTop, { passive: true })
updateBackToTop()

const topbar = document.querySelector<HTMLElement>('.topbar')!
const themeToggle = document.querySelector<HTMLButtonElement>('.theme-toggle')!
const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')!
const applyTheme = (theme: 'dark' | 'light') => {
  document.documentElement.dataset.theme = theme
  const nextTheme = theme === 'dark' ? 'light' : 'dark'
  themeToggle.setAttribute('aria-label', `Switch to ${nextTheme} mode`)
  themeToggle.title = `Switch to ${nextTheme} mode`
  themeToggle.innerHTML = theme === 'dark'
    ? '<svg class="theme-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>'
    : '<svg class="theme-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.2A8.5 8.5 0 0 1 8.8 3.8 8.6 8.6 0 1 0 20.2 15.2Z"/></svg>'
  themeColor.content = theme === 'dark' ? '#111914' : '#f4f1e9'
}
try {
  const savedTheme = localStorage.getItem('portfolio-theme')
  applyTheme(savedTheme === 'light' ? 'light' : 'dark')
} catch {
  applyTheme('dark')
}
themeToggle.addEventListener('click', () => {
  const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'
  applyTheme(nextTheme)
  try { localStorage.setItem('portfolio-theme', nextTheme) } catch { /* Theme still changes for this visit. */ }
})
const menuToggle = document.querySelector<HTMLButtonElement>('.menu-toggle')!
const closeMenu = () => {
  topbar.classList.remove('menu-open')
  menuToggle.setAttribute('aria-expanded', 'false')
  menuToggle.setAttribute('aria-label', 'Open navigation menu')
}

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true'
  topbar.classList.toggle('menu-open', !isOpen)
  menuToggle.setAttribute('aria-expanded', String(!isOpen))
  menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation menu' : 'Close navigation menu')
})

document.querySelectorAll<HTMLAnchorElement>('.main-nav a').forEach((link) => link.addEventListener('click', closeMenu))
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu()
})

document.querySelectorAll<HTMLButtonElement>('[data-project-share]').forEach((button) => {
  const slug = button.dataset.projectShare
  const initialLabel = button.getAttribute('aria-label') ?? 'Copy project link'
  const url = slug ? new URL(`/projects/${slug}`, window.location.origin).href : ''
  let resetTimer = 0

  button.addEventListener('click', async () => {
    if (!url) return
    let copied = false
    try {
      await navigator.clipboard.writeText(url)
      copied = true
    } catch {
      const fallback = document.createElement('textarea')
      fallback.value = url
      fallback.setAttribute('readonly', '')
      fallback.style.position = 'fixed'
      fallback.style.opacity = '0'
      document.body.append(fallback)
      fallback.select()
      copied = document.execCommand('copy')
      fallback.remove()
    }

    button.classList.toggle('is-copied', copied)
    button.classList.toggle('is-copy-error', !copied)
    button.setAttribute('aria-label', copied ? 'Project link copied' : 'Could not copy project link')
    button.title = copied ? 'Project link copied' : 'Could not copy link; try again'
    window.clearTimeout(resetTimer)
    resetTimer = window.setTimeout(() => {
      button.classList.remove('is-copied', 'is-copy-error')
      button.setAttribute('aria-label', initialLabel)
      button.title = 'Copy project link'
    }, 1800)
  })
})

const projectRoutes: Record<string, { elementId: string; title: string; description: string }> = {
  'hana-ai': {
    elementId: 'project-hana-ai',
    title: 'Hana AI Assistant',
    description: 'An AI assistant and knowledge retrieval system serving 16.1K+ users across 11.6K+ organizations.',
  },
  juice: {
    elementId: 'project-juice',
    title: 'Juice Power Sharing',
    description: 'A connected power-sharing platform serving 260K+ users across 80+ cities.',
  },
  'legal-search': {
    elementId: 'project-legal-search',
    title: 'Legal Citation Search',
    description: 'A direct-search improvement that cut legal citation retrieval time by approximately 50%.',
  },
  'multi-agent-ads-creation': {
    elementId: 'project-multi-agent-ads',
    title: 'Multi-Agent Ads Creation',
    description: 'A background workflow that turns product catalogs into short video ads with progress tracking and review.',
  },
  'quick-copy-vault': {
    elementId: 'project-quick-copy',
    title: 'Quick Copy Vault Chrome Extension',
    description: 'A Chrome side panel for finding and reusing saved text, with voice search and backup/restore.',
  },
}

const projectSlug = window.location.pathname.match(/^\/projects\/([^/]+)\/?$/)?.[1]
const selectedProject = projectSlug ? projectRoutes[projectSlug] : undefined
const projectTarget = selectedProject ? document.getElementById(selectedProject.elementId) : null

if (!reducedMotion) observeTextReveals(projectTarget)

if (selectedProject) {
  window.history.scrollRestoration = 'manual'
  const projectUrl = new URL(`/projects/${projectSlug}`, window.location.origin).href
  document.title = `${selectedProject.title} | Santhosh Kumar R`
  document.querySelector<HTMLMetaElement>('meta[name="description"]')?.setAttribute('content', selectedProject.description)
  document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.setAttribute('href', projectUrl)
  document.querySelector<HTMLMetaElement>('meta[property="og:url"]')?.setAttribute('content', projectUrl)
  document.querySelector<HTMLMetaElement>('meta[property="og:title"]')?.setAttribute('content', document.title)
  document.querySelector<HTMLMetaElement>('meta[property="og:description"]')?.setAttribute('content', selectedProject.description)
  document.querySelector<HTMLMetaElement>('meta[name="twitter:title"]')?.setAttribute('content', document.title)
  document.querySelector<HTMLMetaElement>('meta[name="twitter:description"]')?.setAttribute('content', selectedProject.description)

  const target = projectTarget
  if (target) {
    const alignSelectedProject = () => {
      const stickyBottom = [...document.querySelectorAll<HTMLElement>('.topbar, .availability')]
        .filter((element) => getComputedStyle(element).position === 'sticky')
        .reduce((bottom, element) => {
          const bounds = element.getBoundingClientRect()
          return bounds.top <= bottom + 1 ? Math.max(bottom, bounds.bottom) : bottom
        }, 0)

      const targetTop = target.getBoundingClientRect().top + window.scrollY
      window.scrollTo({ top: Math.max(0, targetTop - stickyBottom - 16), behavior: 'instant' as ScrollBehavior })
    }

    const earlierImages = [...document.querySelectorAll<HTMLImageElement>('.project-target img')]
      .filter((image) => image.closest('.project-target') === target
        || Boolean(image.compareDocumentPosition(target) & Node.DOCUMENT_POSITION_FOLLOWING))
    earlierImages.forEach((image) => { image.loading = 'eager' })

    void Promise.all([
      document.fonts.ready,
      ...earlierImages.map((image) => image.decode().catch(() => undefined)),
    ]).then(() => {
      requestAnimationFrame(() => requestAnimationFrame(alignSelectedProject))
    })
  }
}

if (window.location.pathname === '/' || selectedProject) trackPortfolioPageView()

const initialHash = location.hash
const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
const opensSection = navigation?.type === 'navigate' && initialHash !== '' && initialHash !== '#top' && initialHash !== '#main'

if (!reducedMotion && window.location.pathname === '/' && !opensSection) {
  const playWhenVisible = () => {
    if (document.hidden) {
      document.addEventListener('visibilitychange', playWhenVisible, { once: true })
      return
    }

    // Let the browser restore its scroll position before measuring the viewport.
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (location.hash !== initialHash || !visibleProjectsButton()) return
      void import('./project-rocket').then(({ launchProjectRocket }) => {
        if (location.hash === initialHash && !document.hidden) launchProjectRocket()
      })
    }))
  }

  if (document.readyState === 'complete') playWhenVisible()
  else window.addEventListener('pageshow', playWhenVisible, { once: true })
}
