Cloth is an iPhone app. This repository is its public website: static pages for GitHub Pages. There is no framework, no waitlist form, and no analytics.

The home page and the support page read one setting, window.CLOTH_STORE_URL in config.js. Leave it as an empty string until there is a TestFlight or App Store link. Paste an https URL when you have one. While it is empty, the site shows the words "coming soon to the app store", marked as a placeholder. When a link is set, that placeholder becomes the link. If a visitor opens a page with ?src= in the address, the site keeps that src value on the outbound link and on links between these pages.

The privacy page matches the app today. Photos and outfit data stay on the device, stored with SwiftData and local files. Location comes from photo metadata or the while-in-use permission, and stays on the device. Purchases go through Apple StoreKit. There is no account and no analytics. The AI section says that, when AI analysis is added, selected photos will be sent to a processing service, and it is marked to be updated before that ships. The contact email is a TODO on the privacy, terms, and support pages. The developer is based in Quebec, Canada.

The terms include the auto-renewing subscription details: $4.99 a month or $29.99 a year, a 7 day trial, renewal, and canceling in Apple ID settings. A TODO marks where the final App Store Connect price should be confirmed.

Jost is included under the SIL Open Font License. See fonts/OFL.txt.

GitHub Actions deploys the site when changes land on main. The workflow is .github/workflows/pages.yml. The Pages source has to be GitHub Actions. After that is on, and the workflow has run, the site is at https://williamjonathanbowen.github.io/cloth-site/
