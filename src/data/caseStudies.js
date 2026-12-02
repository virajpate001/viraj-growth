export const caseStudies = [
 
  {
    slug: "shopify-ecommerce-performance-optimization",
    image: "/images/case-studies/shopify-performance.webp",
    imageAlt:
      "Shopify home decor ecommerce store optimized for faster mobile loading and higher conversions",
    title:
      "From 4.2s to 1.1s: How a Speed Overhaul Increased E-commerce Conversions by 38%",
    client: "Aarna Home & Living",
    industry: "E-commerce / Home Décor & Lifestyle",
    platform: "Shopify",
    duration: "6 weeks",
    services: [
      "Technical performance audit",
      "Core Web Vitals optimization",
      "Front-end optimization & theme refactoring",
      "Image and asset optimization",
      "Third-party app cleanup",
      "Cart & checkout UX optimization",
      "Performance monitoring setup",
    ],
    summary:
      "Aarna Home & Living, a mid-sized home décor and lifestyle retailer with approximately 1,200 SKUs and 85,000 monthly visitors, was losing potential sales because of poor mobile performance. A comprehensive Shopify speed overhaul reduced mobile LCP from 4.2 seconds to 1.1 seconds and increased the overall conversion rate from 1.4% to 1.9%, generating 31% more monthly revenue within 90 days.",

    challenge: [
      "Approximately 68% of website traffic came from mobile devices, but mobile visitors converted at less than half the desktop rate.",
      "A bloated Shopify theme with years of customizations, 14 third-party apps, unoptimized images, and render-blocking CSS and JavaScript resulted in a 4.2-second mobile loading time.",
      "Large hero banners weighing 2–3MB and the absence of an effective caching strategy increased page weight and delayed content rendering.",
      "The slow experience caused significant product-page drop-offs and reduced advertising efficiency, despite a monthly paid advertising investment of ₹2.5–3 lakh.",
      "The optimization had to be completed without taking the store offline or changing its existing brand identity and visual design.",
    ],

    solution: [
      {
        title: "Full Technical Performance Audit",
        text: "Audited key Shopify templates using Lighthouse, WebPageTest, and Chrome DevTools. Prioritized issues based on their potential revenue impact and implementation effort.",
      },
      {
        title: "Third-Party App Rationalization",
        text: "Reduced the number of installed apps from 14 to 7 by removing redundant tools, consolidating review functionality, replacing heavy app features with native theme logic, and deferring non-essential scripts.",
      },
      {
        title: "Image Optimization Pipeline",
        text: "Converted product and banner images to WebP and AVIF, implemented responsive image sizing, enabled lazy loading for below-the-fold images, and introduced automated image compression for future uploads.",
      },
      {
        title: "Theme Refactoring & Critical CSS",
        text: "Removed unused CSS and JavaScript, optimized critical above-the-fold styles, deferred non-essential resources, and eliminated render-blocking scripts. Reduced product-page weight by approximately 62%.",
      },
      {
        title: "Caching & CDN Configuration",
        text: "Optimized caching and CDN delivery for static assets and applicable page resources, reducing Time to First Byte (TTFB) from 820ms to 190ms.",
      },
      {
        title: "Cart & Checkout Optimization",
        text: "Streamlined the cart drawer, removed unnecessary page reloads, improved checkout usability, and optimized the placement of express payment options including UPI, Paytm, and Razorpay where supported.",
      },
      {
        title: "Performance Budget & Monitoring",
        text: "Established performance targets of under 1.5 seconds LCP and under 800KB page weight, with automated Lighthouse CI checks and real-user performance monitoring to prevent future regressions.",
      },
    ],

    results: [
      { value: "-74%", label: "Mobile loading time (4.2s to 1.1s)" },
      { value: "+38%", label: "Overall conversion rate (1.4% to 1.9%)" },
      { value: "+31%", label: "Monthly revenue within 90 days" },
    ],

    metrics: [
      {
        label: "Mobile loading time (LCP)",
        before: 4.2,
        after: 1.1,
        suffix: "s",
        lowerIsBetter: true,
      },
      {
        label: "Product page weight",
        before: 3.1,
        after: 1.2,
        suffix: " MB",
        lowerIsBetter: true,
      },
      {
        label: "Overall conversion rate",
        before: 1.4,
        after: 1.9,
        suffix: "%",
      },
      {
        label: "Mobile conversion rate",
        before: 0.9,
        after: 1.6,
        suffix: "%",
      },
      {
        label: "Mobile bounce rate",
        before: 61,
        after: 42,
        suffix: "%",
        lowerIsBetter: true,
      },
      {
        label: "Add-to-cart rate",
        before: 6.8,
        after: 9.4,
        suffix: "%",
      },
      {
        label: "Cart abandonment rate",
        before: 74,
        after: 58,
        suffix: "%",
        lowerIsBetter: true,
      },
      {
        label: "Average session duration",
        before: 108,
        after: 192,
        suffix: " sec",
      },
      {
        label: "Google PageSpeed mobile score",
        before: 34,
        after: 92,
        suffix: "/100",
      },
      {
        label: "Monthly revenue",
        before: 18,
        after: 23.6,
        suffix: " lakh",
      },
      {
        label: "Paid ads Quality Score",
        before: 5,
        after: 8,
        suffix: "/10",
      },
    ],

    testimonial: {
      quote:
        "We knew our website needed improvement, but we didn't realize how much its slow performance was affecting our sales. The optimization made a remarkable difference. Our store now loads significantly faster on mobile, customers enjoy a smoother shopping experience, and we've seen a noticeable improvement in conversions and revenue. The entire process was smooth, and the team understood our business goals from day one.",
      name: "Client Name",
      role: "Director, Aarna Home & Living",
    },

    fixes: [
      "Test your actual mobile loading speed on a throttled 4G connection instead of relying only on desktop performance.",
      "Audit third-party Shopify apps and remove unnecessary scripts that slow down product and collection pages.",
      "Optimize product images and hero banners using WebP or AVIF, responsive sizing, and appropriate compression.",
      "Identify render-blocking CSS and JavaScript and prioritize critical above-the-fold content.",
      "Review caching, CDN configuration, and server response times to improve performance for customers across India.",
      "Monitor Core Web Vitals and real-user performance data through Google Search Console.",
      "Simplify cart and checkout experiences by removing unnecessary steps and improving express payment accessibility.",
      "Establish performance budgets and automated monitoring to prevent future speed regressions.",
    ],
  },
];
