const productionOrigin = 'https://santhoshkumar-resume.vercel.app'
const measurementId = 'G-F17CC4BH1N'

declare global {
  interface Window {
    dataLayer?: unknown[]
  }
}

export function trackPortfolioPageView() {
  if (window.location.origin !== productionOrigin) return

  const pageLocation = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href
  if (!pageLocation) return

  const dataLayer = window.dataLayer ??= []
  const gtag: (...command: unknown[]) => void = function () {
    dataLayer.push(arguments)
  }
  const page = {
    page_title: document.title,
    page_location: pageLocation,
    page_referrer: document.referrer ? new URL(document.referrer).origin : '',
  }

  gtag('js', new Date())
  gtag('config', measurementId, {
    ...page,
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  })
  gtag('event', 'page_view', {
    ...page,
    send_to: measurementId,
  })

  const tag = document.createElement('script')
  tag.async = true
  tag.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`
  document.head.append(tag)
}
