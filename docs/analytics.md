# Google Analytics and portfolio release notes

## Google Analytics setup

- Created a dedicated **Santhosh Portfolio** GA4 property in the existing Analytics account. Reporting uses India Time and INR. The required setup choices were **Jobs & Education**, **Small**, and **Understand web and/or app traffic**.
- In **Admin → Data streams**, created **Santhosh Portfolio Web** for `https://santhoshkumar-resume.vercel.app`. Its stream ID is `16529415762` and its public measurement ID is `G-F17CC4BH1N`.
- Turned off Enhanced Measurement for this stream. The site's Google tag sends one `page_view` on each homepage or recognized project page load. Section links such as `#projects` navigate within the homepage.
- Added the tag in [`src/analytics.ts`](../src/analytics.ts) and initialized it after project metadata is set in [`src/main.ts`](../src/main.ts). The page view uses the canonical URL and title. The referrer is reduced to its origin. Google signals and ad personalization signals are disabled in the tag configuration.
- The tag loads asynchronously on the production origin. Local development and Vercel preview URLs skip tracking. The public measurement ID is configured in source, so the Vercel build needs no Analytics environment variable or API key.

See Google's [GA4 web setup](https://support.google.com/analytics/answer/14183469), [manual page-view guide](https://developers.google.com/analytics/devguides/collection/ga4/views), and [tag privacy settings](https://developers.google.com/tag-platform/security/guides/privacy).

## Deployment and verification

1. Run `npm ci` and `npm run build`.
2. Push the release to `main`. The linked Vercel project deploys from that branch.
3. Open the [production homepage](https://santhoshkumar-resume.vercel.app/) and a project permalink in a browser with tracking enabled. In Network or Tag Assistant, confirm each page load sends `page_view` to `G-F17CC4BH1N` with the appropriate canonical URL and title. The `#projects` jump should produce no additional page view.
4. In the **Santhosh Portfolio** property, open **Reports → Realtime** and check for `page_view` activity. Use **Pages and screens** for longer-term reporting after processing.

The release passed `npm ci` and `npm run build`. A Chrome check with the Google tag request intercepted confirmed the homepage and project page-view payloads, no duplicate on `#projects` navigation, and no tracking on preview hosts or unknown project routes.

## Portfolio changes included in this release

1. Added a viewport-relative countdown and flight that targets the Projects heading or a visible Projects link on desktop and mobile.
2. Moved the flight to GSAP MotionPath and added a lit Three.js rocket, exhaust, smoke, and a departure burst. Browsers without hardware-accelerated WebGL use pre-rendered frames of the same model. On homepage load, the countdown starts only if a Projects heading or the main Projects link is visible after scroll restoration.
3. Extended the countdown to five seconds and added a staggered homepage title entrance and scroll-triggered text reveals. The site honors the browser's reduced-motion preference.
4. Added the dedicated Analytics property and production page-view tracking described above.
