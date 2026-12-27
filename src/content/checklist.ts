export const checklist: { title: string; checks: { check: string; why: string }[] }[] = [
  {
    title: "Speed & performance",
    checks: [
      { check: "Mobile PageSpeed score ≥ 80", why: "Test at pagespeed.web.dev. Below 80 means you're losing 40%+ of mobile visitors before they see your product." },
      { check: "Time to First Contentful Paint < 2.5s", why: "The moment something appears on screen. If it takes longer, users assume the page is broken." },
      { check: "Images compressed and served as WebP", why: "WebP is 25–35% smaller than JPEG/PNG at the same quality. It's the fastest single fix for most sites." },
      { check: "No render-blocking scripts in <head>", why: "Unused JS/CSS loaded before your content is artificial delay. Use async/defer attributes." },
      { check: "CDN enabled (Cloudflare or equivalent)", why: "Serves assets from the nearest server to your user, which is critical for India's diverse geography." },
    ],
  },
  {
    title: "Hero & above the fold",
    checks: [
      { check: "Single clear CTA visible without scrolling", why: "One button. One job. Everything competing with it is reducing conversions." },
      { check: "Headline communicates value in < 5 seconds", why: "Ask a stranger to read it and tell you what the company does. If they can't, rewrite it." },
      { check: "No auto-playing video or aggressive animation", why: "Kills load time, frustrates mobile users, and increases bounce rate." },
      { check: "Mobile layout matches desktop intent", why: "Your hero on a 6-inch screen should make the same impression as on desktop." },
    ],
  },
  {
    title: "Conversion & trust",
    checks: [
      { check: "Social proof visible in first 2 scrolls", why: "Reviews, star ratings, client logos, download counts, all before visitors reach your product." },
      { check: "At least 6 real testimonials with names", why: "One testimonial looks like the only one you got. Six looks like a pattern." },
      { check: "Clear pricing or 'Book a Call' CTA on every page", why: "Visitors shouldn't have to hunt for how to work with you." },
      { check: "Trust signals present (badges, certifications, press)", why: "Awards, ISO certs, Clutch badges, and press mentions all reduce purchase anxiety." },
      { check: "No dead links or 404 errors anywhere", why: "Test every link. A 404 during a buying journey kills trust instantly." },
    ],
  },
  {
    title: "Mobile experience",
    checks: [
      { check: "Checkout / contact form ≤ 3 steps on mobile", why: "Every additional step loses 20–30% of users on mobile." },
      { check: "Tap targets ≥ 48px (buttons, links)", why: "If users have to zoom to tap, you're losing sales." },
      { check: "No horizontal scrolling on any page", why: "Check every key page on a real phone." },
      { check: "Font size ≥ 16px for body text", why: "Anything smaller causes eye strain and kills readability on mobile." },
    ],
  },
  {
    title: "SEO basics",
    checks: [
      { check: "Every page has a unique title tag (< 60 chars)", why: "The most important on-page SEO element. Duplicate titles hurt rankings and CTR." },
      { check: "Meta description written for every key page", why: "Not just for SEO. It's what users read before deciding to click." },
      { check: "H1 tag present and unique on every page", why: "One H1 per page. It should contain your primary keyword." },
      { check: "Images have alt text", why: "Both for accessibility and for image search ranking." },
      { check: "Schema markup on homepage and contact page", why: "Helps Google understand who you are and show rich results." },
    ],
  },
  {
    title: "Analytics & tracking",
    checks: [
      { check: "Google Analytics 4 installed and verified", why: "If you're not measuring it, you can't improve it." },
      { check: "Conversion goal set up in GA4", why: "Traffic without goal tracking is just vanity metrics." },
      { check: "Heatmap tool active (Clarity or Hotjar)", why: "Shows you exactly where users click, scroll, and drop off." },
      { check: "Form submission tracking working", why: "Test it right now: submit your own contact form and check GA4 events." },
    ],
  },
];

export const checkCount = checklist.reduce((n, s) => n + s.checks.length, 0);
