export function viewportBounds() {
  const viewport = window.visualViewport
  const left = viewport?.offsetLeft ?? 0
  const top = viewport?.offsetTop ?? 0
  const width = viewport?.width ?? document.documentElement.clientWidth
  const height = viewport?.height ?? window.innerHeight
  return { left, top, width, height, right: left + width, bottom: top + height }
}

export function visibleProjectTarget(view = viewportBounds()) {
  const headerBottom = document.querySelector('.availability')?.getBoundingClientRect().bottom ?? view.top
  const visibleTop = Math.max(view.top, headerBottom)

  // Only target Projects content. Sticky navigation can be visible on unrelated sections.
  for (const selector of ['#projects .section-kicker', '.hero-actions a[href="#projects"]', '#projects .project-target h3']) {
    for (const element of document.querySelectorAll(selector)) {
      const box = element.getBoundingClientRect()
      if (box.width > 0 && box.height > 0 && box.left >= view.left && box.right <= view.right
        && box.top >= visibleTop && box.bottom <= view.bottom) return box
    }
  }
}
