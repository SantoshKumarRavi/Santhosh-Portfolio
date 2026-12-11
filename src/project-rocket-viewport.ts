export function viewportBounds() {
  const viewport = window.visualViewport
  const left = viewport?.offsetLeft ?? 0
  const top = viewport?.offsetTop ?? 0
  const width = viewport?.width ?? document.documentElement.clientWidth
  const height = viewport?.height ?? window.innerHeight
  return { left, top, width, height, right: left + width, bottom: top + height }
}

export function visibleProjectsButton(view = viewportBounds()) {
  const button = document.querySelector<HTMLElement>('[data-project-rocket-target]')
  if (!button || getComputedStyle(button).visibility !== 'visible') return

  const headerBottom = document.querySelector('.availability')?.getBoundingClientRect().bottom ?? view.top
  const visibleTop = Math.max(view.top, headerBottom)
  const box = button.getBoundingClientRect()
  if (box.width > 0 && box.height > 0 && box.left >= view.left && box.right <= view.right
    && box.top >= visibleTop && box.bottom <= view.bottom) return box
}
