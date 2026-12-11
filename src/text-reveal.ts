import './text-reveal.css'

const sections = [
  ['.hero-copy', '.eyebrow, h1, .hero-intro, .hero-actions'],
  ['.proof-inner', '.proof-label, .metric'],
  ['.section-heading', '.section-kicker, h2, p'],
  ['.case-copy, .personal-project-content, .result-copy', '.case-index, h3, p, .case-scale, .tag-list, .personal-project-actions'],
  ['.result-strip', '.result-figure, .result-note'],
  ['.approach-intro', '.section-kicker, h2, p'],
  ['.approach-list article', 'h3, p'],
  ['.toolkit-section', '.section-kicker, .toolkit-heading h2, .toolkit-heading .resume-link'],
  ['.toolkit-grid article', 'span, p'],
  ['.experience-section', '.section-kicker'],
  ['.timeline-row', '.timeline-date, h3, p, .timeline-type'],
  ['.contact-inner', '.eyebrow, h2, p, .contact-actions, .contact-place'],
]

function wrapHeadingLines(heading: HTMLElement) {
  let line: HTMLSpanElement | undefined
  let index = 0

  // Preserve the source line breaks and inline emphasis as the layout changes.
  for (const node of Array.from(heading.childNodes)) {
    if (node instanceof HTMLBRElement) {
      line = undefined
      continue
    }
    if (!line) {
      line = document.createElement('span')
      line.className = 'text-reveal-line'
      line.style.setProperty('--line-delay', `${index++ * 95}ms`)
      node.before(line)
    }
    line.append(node)
  }
}

export function observeTextReveals(directProject: HTMLElement | null) {
  if (!('IntersectionObserver' in window)) return

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.intersectionRatio < .12) continue
      entry.target.classList.add('is-visible')
      observer.unobserve(entry.target)
    }
  }, { threshold: .12, rootMargin: '-72px 0px -24px 0px' })

  for (const [section, selector] of sections) {
    document.querySelectorAll(section).forEach((group) => {
      if (directProject?.contains(group)) return
      group.querySelectorAll<HTMLElement>(selector).forEach((text, index) => {
        if (text.matches('h1, h2, h3')) wrapHeadingLines(text)
        text.style.setProperty('--text-delay', `${Math.min(index, 4) * 80}ms`)
        text.classList.add('text-reveal')
        observer.observe(text)
      })
    })
  }
}
