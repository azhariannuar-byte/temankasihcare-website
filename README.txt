TEMAN KASIH CARE SERVICES — COMPANY WEBSITE PROTOTYPE
Version: Website support-widget fix (cache tkc-site-v1.4.6)
Positioning: Malaysian software company developing practical digital applications.
Tagline: By Malaysians, For Malaysians.

PAGES
- index.html: Company homepage
- about.html: About the company
- products.html: Product catalogue and pricing
- mykalori.html: Reused MyKalori landing page
- faq.html: Frequently asked questions
- contact.html: Existing support request page, preserved from supplied archive
- privacy.html: Existing Privacy Notice page, preserved from supplied archive
- terms.html: New company-level Terms & Conditions draft
- disclaimer.html: New general Disclaimer draft

PURCHASE LINKS
No Shopee purchase destination has been supplied. Paid-product purchase buttons are intentionally disabled/marked Coming Soon. Do not replace them until the official product listing URLs are confirmed.
MyBelanja and MyMessenger are labelled as included with MyKalori under the current bundle offer.

IMPORTANT PRE-LAUNCH CHECKS
1. The existing contact page posts to:
   https://temankasihcare-support.temankasihcare.workers.dev/api/support
2. The supplied source README says the Worker sends notifications only to temankasihcare@gmail.com, does not send customer acknowledgements, and does not maintain a ticket database.
3. Test a real support request from the final published domain and verify delivery before advertising the support form as operational.
4. The existing privacy.html is preserved, but its operational statements (data processors, location/cross-border handling, retention, security, deletion and response time) must be checked against actual practices before publication.
5. terms.html and disclaimer.html are working drafts, not legal advice or a legal compliance certification. Obtain Malaysian legal review and confirm actual sales/licensing/refund arrangements before publication.
6. Review social profile URLs in mykalori.html before launch. Replace placeholders if the official accounts differ.
7. Test all pages on mobile and desktop; confirm relative links and Cloudflare Pages deployment configuration.

DEPLOYMENT
Upload the contents of this folder to the Cloudflare Pages project root. Keep the support Worker separate.


VERSION 2 UPDATE
- Added the supplied official Teman Kasih Care logo as temankasihcare-logo.png.
- Added favicon.png.
- Added EN | BM segmented language control to the main company pages.
- Language choice is remembered in localStorage as tkc-language.
- Contact page and Privacy Notice source files were left unchanged to preserve their existing bilingual behaviour and support/privacy content.
- Terms and Disclaimer are still working drafts; confirm the previously approved final wording before treating them as legally final.


SUPPORT WIDGET UPDATE
- Added a browser-only bilingual guided support widget in site.js and site.css.
- No AI API, external chat service, or Cloudflare Worker is used by the widget.
- The floating launcher is initialized after DOM readiness (or immediately when the DOM is already ready).
- The launcher uses fixed viewport positioning and a high-priority z-index.
- Service worker cache: tkc-site-v1.4.6.
