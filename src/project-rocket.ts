import { gsap } from 'gsap'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'
import './project-rocket.css'

gsap.registerPlugin(MotionPathPlugin)

const countdownSeconds = 5
const countdownFade = .22
const climbTime = 1.15
const orbitTime = 1.35
const departureTime = .62
const departure = climbTime + orbitTime

const rocket = `
  <svg viewBox="0 0 52 104" fill="none">
    <defs>
      <linearGradient id="rocket-shell">
        <stop stop-color="#77868c"/><stop offset=".36" stop-color="#f5f2e7"/>
        <stop offset=".66" stop-color="#d1d0c8"/><stop offset="1" stop-color="#697982"/>
      </linearGradient>
      <linearGradient id="rocket-exhaust" x1="26" x2="26" y1="69" y2="103" gradientUnits="userSpaceOnUse">
        <stop stop-color="#f4f4ff"/><stop offset=".18" stop-color="#ffe4ad"/>
        <stop offset=".45" stop-color="#ff9b53"/><stop offset="1" stop-color="#f55e2a" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <g class="project-rocket-flame">
      <path d="M21 69Q15 85 26 103Q37 85 31 69Z" fill="url(#rocket-exhaust)"/>
      <path d="M24 70C21 77 23 82 26 88C29 82 31 77 28 70Z" fill="#fff4dc"/>
      <path d="M14 65Q10 77 16 86Q22 77 18 65ZM34 65Q30 77 36 86Q42 77 38 65Z" fill="url(#rocket-exhaust)" opacity=".75"/>
    </g>
    <g class="project-rocket-silhouette">
      <path d="M13 63V34Q13 29 17 25Q21 29 21 34V63ZM31 63V34Q31 29 35 25Q39 29 39 34V63Z" fill="url(#rocket-shell)"/>
      <path d="M13 45H20M32 45H39" stroke="#a95539" stroke-width="2"/>
      <path d="M20 64V21Q20 13 26 8Q32 13 32 21V64Z" fill="url(#rocket-shell)"/>
      <path d="M20 23H32M20 59H32" stroke="#333f45" stroke-width="2.5"/>
      <path d="M20 39H32" stroke="#a95539" stroke-width="2"/>
      <path d="M21 64H31L29 71H23ZM14 63H20L18 66H15ZM32 63H38L37 66H34Z" fill="#465157"/>
    </g>
  </svg>`

function viewportBounds() {
  const viewport = window.visualViewport
  const left = viewport?.offsetLeft ?? 0
  const top = viewport?.offsetTop ?? 0
  const width = viewport?.width ?? document.documentElement.clientWidth
  const height = viewport?.height ?? window.innerHeight
  return { left, top, width, height, right: left + width, bottom: top + height }
}

export function launchProjectRocket() {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
  if (reducedMotion.matches) return

  const projectLabel = document.querySelector<HTMLElement>('#projects .section-kicker')!
  const projectsLink = document.querySelector<HTMLAnchorElement>('.hero-actions a[href="#projects"]')!
  const navLink = document.querySelector<HTMLAnchorElement>('.main-nav a[href="#projects"]')!
  const availability = document.querySelector<HTMLElement>('.availability')!
  const fallback = document.createElement('a')
  fallback.className = 'button button-primary project-rocket-link'
  fallback.href = projectsLink.hash
  fallback.textContent = 'Explore projects'
  fallback.hidden = true

  const scene = document.createElement('div')
  scene.className = 'project-rocket-scene'
  scene.setAttribute('aria-hidden', 'true')
  scene.innerHTML = `
    <svg class="project-rocket-paths">
      <path class="project-rocket-trail" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>
      <path class="project-rocket-orbit" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>
    </svg>
    <div class="project-rocket-shockwave"></div>
    <div class="project-rocket-craft"><div class="project-rocket-frames"></div>${rocket}</div>
    <div class="project-rocket-countdown"><span>Launch in</span><strong>0${countdownSeconds}</strong></div>
    ${'<i class="project-rocket-smoke"></i>'.repeat(38)}
    ${'<i class="project-rocket-ember"></i>'.repeat(24)}
    ${'<i class="project-rocket-spark"></i>'.repeat(18)}`
  document.body.append(fallback, scene)

  const craft = scene.querySelector<HTMLElement>('.project-rocket-craft')!
  const frames = craft.querySelector<HTMLElement>('.project-rocket-frames')!
  const plume = scene.querySelector<SVGGElement>('.project-rocket-flame')!
  const countdown = scene.querySelector<HTMLElement>('.project-rocket-countdown')!
  const digit = countdown.querySelector('strong')!
  const trail = scene.querySelector<SVGPathElement>('.project-rocket-trail')!
  const orbit = scene.querySelector<SVGPathElement>('.project-rocket-orbit')!
  const shockwave = scene.querySelector<HTMLElement>('.project-rocket-shockwave')!
  const smoke = [...scene.querySelectorAll<HTMLElement>('.project-rocket-smoke')]
  const embers = [...scene.querySelectorAll<HTMLElement>('.project-rocket-ember')]
  const sparks = [...scene.querySelectorAll<HTMLElement>('.project-rocket-spark')]
  const listeners = new AbortController()
  let flightScroll = window.scrollY
  let flight: gsap.core.Timeline | undefined
  const preflight = gsap.timeline({ paused: true })
  let model: { render(time?: number): void; dispose(): void } | undefined

  const frameSheet = new Image()
  frameSheet.addEventListener('load', () => {
    frames.style.backgroundImage = `url("${frameSheet.src}")`
    craft.classList.add('has-rocket-frames')
  }, { once: true })
  frameSheet.src = `${import.meta.env.BASE_URL}images/project-rocket.webp`

  void import('./project-rocket-model').then(({ mountRocketModel }) => {
    if (scene.isConnected) model = mountRocketModel(craft)
  }).catch(() => { /* Keep the SVG silhouette if WebGL or the module is unavailable. */ })

  const removeScene = () => {
    model?.dispose()
    model = undefined
    scene.remove()
  }

  const stop = () => {
    preflight.kill()
    flight?.kill()
    removeScene()
    fallback.remove()
    listeners.abort()
  }

  const launchPad = (view = viewportBounds()) => ({
    x: view.right - Math.min(96, view.width * .18),
    y: view.bottom - 85,
  })

  const placeCountdown = () => {
    const { x, y } = launchPad()
    gsap.set(craft, { x, y, xPercent: -50, yPercent: -50 })
    gsap.set(countdown, { x, y: y + 31, xPercent: -50 })
  }

  const planFlight = () => {
    const view = viewportBounds()
    const { x, y } = launchPad(view)
    const contentTop = Math.max(view.top, availability.getBoundingClientRect().bottom)
    const target = [projectLabel, projectsLink, navLink].map(element => element.getBoundingClientRect())
      .find((box, index) => box.width > 0 && box.left >= view.left && box.right <= view.right
        && box.top >= (index === 2 ? view.top : contentTop + 22) && box.bottom + 21 < y)
    fallback.hidden = Boolean(target)
    const box = target ?? fallback.getBoundingClientRect()
    const cx = box.left + box.width / 2
    const cy = box.top + box.height / 2
    const rx = Math.max(12, Math.min(box.width / 2 + 26, cx - view.left - 16, view.right - cx - 16))
    const ry = Math.max(12, Math.min(box.height / 2 + 21, cy - view.top - 7, view.bottom - cy - 12))
    const entry = cy + ry
    const lift = Math.max(Math.min(view.height * .24, 170), (y - entry) * .66)
    const arc = `A ${rx} ${ry} 0 1 1 ${cx} ${cy - ry} A ${rx} ${ry} 0 1 1 ${cx} ${entry}`

    return {
      climb: `M ${x} ${y} C ${x} ${y - lift}, ${cx + Math.min(130, (view.right - cx) / 2)} ${entry}, ${cx} ${entry}`,
      orbit: `M ${cx} ${entry} ${arc}`,
      exit: `M ${cx} ${entry} C ${cx - 34} ${entry}, ${cx - 18} ${cy - view.height * .34}, ${cx + Math.min(view.width * .27, 200)} ${view.top - 67}`,
      burstX: cx,
      burstY: entry,
      burstRadius: Math.max(48, Math.min(100, view.width * .19)),
    }
  }

  const beginFlight = (elapsed = 0) => {
    flightScroll = window.scrollY
    const path = planFlight()
    trail.setAttribute('d', path.climb)
    orbit.setAttribute('d', path.orbit)
    gsap.set([trail, orbit], { opacity: 1, attr: { 'stroke-dashoffset': 1 } })
    gsap.set([shockwave, ...smoke, ...embers, ...sparks], { opacity: 0 })
    gsap.set(craft, { opacity: 1, scale: 1 })
    gsap.set(frames, { backgroundPositionX: '0%' })
    gsap.set(plume, { opacity: 1, scaleY: 1 })
    gsap.set(countdown, { opacity: 0 })

    const timeline = gsap.timeline({
      paused: true,
      onUpdate: () => model?.render(timeline.time()),
      onComplete: () => {
        removeScene()
        flight = undefined
        if (fallback.hidden) stop()
      },
    })
    const flightLegs = [
      { path: path.climb, stroke: trail, at: 0, duration: climbTime, ease: 'power1.in' },
      { path: path.orbit, stroke: orbit, at: climbTime, duration: orbitTime, ease: 'none' },
      { path: path.exit, stroke: null, at: departure, duration: departureTime, ease: 'power2.in' },
    ]
    flightLegs.forEach(leg => {
      timeline.to(craft, { motionPath: { path: leg.path, autoRotate: 90 }, duration: leg.duration, ease: leg.ease }, leg.at)
      if (leg.stroke) timeline.to(leg.stroke, { attr: { 'stroke-dashoffset': 0 }, duration: leg.duration, ease: leg.ease }, leg.at)
    })

    timeline
      .to(frames, { backgroundPositionX: '100%', duration: departure + departureTime, ease: 'steps(15)' }, 0)
      .to(plume, { scaleY: .72, duration: .075, yoyo: true, repeat: 41, ease: 'sine.inOut' }, 0)
      .to(trail, { opacity: 0, duration: .45 }, climbTime - .18)
      .to(craft, { scale: .8, opacity: 0, duration: .22 }, departure + .4)
      .to(orbit, { opacity: 0, duration: .55 }, departure + .08)
      .fromTo(shockwave, { x: path.burstX, y: path.burstY, xPercent: -50, yPercent: -50, opacity: .95, scale: .28 },
        { opacity: 0, scale: 2.7, duration: .68, ease: 'power2.out', immediateRender: false }, departure)

    const emitTrail = (particles: HTMLElement[], isSmoke: boolean) => {
      const split = Math.floor(particles.length * .45)
      particles.forEach((particle, index) => {
        const onClimb = index < split
        const progress = onClimb ? (index + 1) / (split + 1) : (index - split + 1) / (particles.length - split + 1)
        const line = onClimb ? trail : orbit
        const point = line.getPointAtLength(Math.max(0, line.getTotalLength() * progress - 21))
        const at = onClimb ? climbTime * Math.sqrt(progress) : climbTime + orbitTime * progress
        const drift = (index % 2 ? 1 : -1) * (7 + index % 5 * 3)
        timeline.fromTo(particle, { x: point.x, y: point.y, xPercent: -50, yPercent: -50, opacity: isSmoke ? .42 : .85, scale: .5 },
          { x: point.x + drift, y: point.y + 14, opacity: 0, scale: isSmoke ? 1.85 : .2,
            duration: isSmoke ? .7 + index % 3 * .08 : .34, ease: 'power1.out', immediateRender: false }, at)
      })
    }
    emitTrail(smoke, true)
    emitTrail(embers, false)

    sparks.forEach((spark, index) => {
      const angle = index * Math.PI * 2 / sparks.length - .18 + (index % 3) * .15
      const distance = path.burstRadius * (.42 + (index % 5) * .16)
      timeline.fromTo(spark, { x: path.burstX, y: path.burstY, opacity: 1, scale: 1 }, {
        x: path.burstX + Math.cos(angle) * distance,
        y: path.burstY + Math.sin(angle) * distance + 12,
        rotation: angle * 180 / Math.PI,
        opacity: 0, scale: .24, duration: .48 + (index % 4) * .07, ease: 'power3.out', immediateRender: false,
      }, departure)
    })

    flight = timeline.play(elapsed)
  }

  placeCountdown()
  for (let second = 0; second < countdownSeconds; second++) {
    preflight
      .call(() => { digit.textContent = `0${countdownSeconds - second}` }, [], second)
      .fromTo(digit, { opacity: .4, scale: .82 }, { opacity: 1, scale: 1, duration: .24, ease: 'power2.out', immediateRender: false }, second)
  }
  preflight.to(countdown, { opacity: 0, duration: countdownFade }, countdownSeconds - countdownFade)
  preflight.eventCallback('onComplete', () => beginFlight()).play()

  const resize = () => {
    if (!scene.isConnected) return
    if (!flight) {
      placeCountdown()
      return
    }
    const elapsed = flight.time()
    flight.kill()
    beginFlight(elapsed)
  }

  const options = { signal: listeners.signal }
  window.addEventListener('scroll', () => {
    if (flight && Math.abs(window.scrollY - flightScroll) > 32) stop()
  }, { ...options, passive: true })
  window.addEventListener('wheel', stop, { ...options, passive: true })
  window.addEventListener('touchmove', stop, { ...options, passive: true })
  window.addEventListener('resize', resize, options)
  window.visualViewport?.addEventListener('resize', resize, options)
  window.addEventListener('hashchange', stop, options)
  window.addEventListener('pagehide', stop, options)
  reducedMotion.addEventListener('change', stop, options)
}
