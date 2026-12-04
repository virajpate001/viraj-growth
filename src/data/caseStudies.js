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

  {
    slug: "woocommerce-fashion-store-redesign",
    image: "/images/case-studies/woocommerce-fashion-store-redesign.webp",
    imageAlt:
      "Mobile-first WooCommerce fashion ecommerce store redesign for women's ethnic and fusion wear",
    title:
      "Rebuilding a Fashion Retailer's Store: A 3-Month Redesign That Doubled Mobile Revenue",
    client: "Rangoli Threads",
    industry: "E-commerce / Women's Ethnic & Fusion Wear",
    platform: "WooCommerce",
    duration: "3 months",
    services: [
      "UX audit & customer journey mapping",
      "Mobile-first redesign",
      "Custom WooCommerce child theme development",
      "Navigation & collection page restructuring",
      "Product page optimization",
      "Cart & checkout optimization",
      "Website speed optimization",
      "Phased rollout & performance monitoring",
    ],
    summary:
      "Rangoli Threads, an established online fashion retailer with approximately 2,400 SKUs across 6 collections and 1.6 lakh monthly visitors, was struggling with an outdated desktop-focused WooCommerce store. A complete mobile-first redesign transformed the shopping experience, improved product discovery, and streamlined checkout. Within 90 days of the full rollout, mobile revenue increased by 104%, overall store revenue grew by 67%, and the overall conversion rate doubled from 0.8% to 1.6%.",

    challenge: [
      "Approximately 73% of website traffic came from mobile devices, but mobile generated only 41% of revenue and converted at just 0.5%, compared with 1.7% on desktop.",
      "The existing WooCommerce store had 23 active plugins, including redundant filtering tools, a heavy page builder, and unnecessary scripts that affected performance.",
      "Complex desktop-style navigation made mobile shopping difficult, while customers struggled to filter products by size, occasion, and fabric.",
      "Product pages lacked detailed size guides, fabric information, fit descriptions, and sufficient product imagery, creating uncertainty and increasing size-related returns.",
      "Mobile loading time reached 5.6 seconds due to unoptimized images, missing caching, render-blocking resources, and inadequate hosting infrastructure.",
      "The checkout process required account creation, involved multiple steps, and lacked convenient express payment options such as UPI and Paytm.",
      "The outdated theme had not been updated in four years and no longer reflected the brand's visual identity or growing Instagram presence.",
      "The complete redesign needed to launch before the festive season while keeping the existing store live and accepting orders throughout development.",
    ],

    solution: [
      {
        title: "Discovery & UX Audit",
        text: "Analyzed customer journeys, Hotjar session recordings, and GA4 funnel data, and interviewed 8 repeat customers. Identified poor mobile product filtering and collection-page navigation as major shopping obstacles.",
      },
      {
        title: "Plugin Audit & Consolidation",
        text: "Reduced active plugins from 23 to 11 by removing WPBakery, consolidating filtering and analytics tools, replacing heavy sliders, and implementing lightweight custom functionality.",
      },
      {
        title: "Mobile-First Navigation",
        text: "Reorganized product discovery around shopping preferences such as occasion, fabric, and size. Introduced a persistent bottom mobile navigation and a thumb-friendly filter and sorting experience.",
      },
      {
        title: "Custom Design System & Child Theme",
        text: "Created a reusable Figma design system and developed a custom WooCommerce child theme using a lightweight parent theme. This improved visual consistency while keeping future theme updates manageable.",
      },
      {
        title: "Product Page Redesign",
        text: "Added detailed size guides with inch and centimeter measurements, fit recommendations, fabric and care information, 6–8 product images, customer reviews, user-generated content, and a sticky mobile add-to-cart bar.",
      },
      {
        title: "Collection Page Optimization",
        text: "Introduced native lazy loading, load-more pagination, and a fast sticky filter and sorting system. Reduced initial shop-page payload by approximately 70%.",
      },
      {
        title: "WooCommerce Speed Optimization",
        text: "Moved to managed WordPress hosting, implemented Redis object caching, WP Rocket page caching, Cloudflare CDN, WebP image conversion, critical CSS, and deferred non-essential JavaScript. Reduced mobile LCP from 5.6 seconds to 1.6 seconds.",
      },
      {
        title: "Checkout & Payment Optimization",
        text: "Implemented WooCommerce Blocks checkout, enabled guest checkout, streamlined the checkout process to 2 steps, and integrated express payment options including UPI, Paytm, Razorpay, and Google Pay.",
      },
      {
        title: "Phased Rollout & Monitoring",
        text: "Initially released the redesigned store to 10% of traffic, monitored conversion rates and technical errors for one week, resolved issues, and gradually rolled out the new experience to all visitors.",
      },
    ],

    results: [
      { value: "+160%", label: "Mobile conversion rate (0.5% to 1.3%)" },
      { value: "+104%", label: "Mobile revenue within 90 days" },
      { value: "2x", label: "Overall conversion rate (0.8% to 1.6%)" },
    ],

    metrics: [
      {
        label: "Mobile loading time (LCP)",
        before: 5.6,
        after: 1.6,
        suffix: "s",
        lowerIsBetter: true,
      },
      {
        label: "Google PageSpeed mobile score",
        before: 28,
        after: 91,
        suffix: "/100",
      },
      {
        label: "Overall conversion rate",
        before: 0.8,
        after: 1.6,
        suffix: "%",
      },
      {
        label: "Mobile conversion rate",
        before: 0.5,
        after: 1.3,
        suffix: "%",
      },
      {
        label: "Mobile share of revenue",
        before: 41,
        after: 62,
        suffix: "%",
      },
      {
        label: "Overall monthly revenue",
        before: 22,
        after: 36.7,
        suffix: " lakh",
      },
      {
        label: "Mobile monthly revenue",
        before: 9,
        after: 18.4,
        suffix: " lakh",
      },
      {
        label: "Mobile shop page bounce rate",
        before: 58,
        after: 34,
        suffix: "%",
        lowerIsBetter: true,
      },
      {
        label: "Mobile add-to-cart rate",
        before: 4.1,
        after: 8.7,
        suffix: "%",
      },
      {
        label: "Cart abandonment rate",
        before: 71,
        after: 54,
        suffix: "%",
        lowerIsBetter: true,
      },
      {
        label: "Average order value",
        before: 2100,
        after: 2450,
        suffix: " INR",
      },
      {
        label: "Size-related return rate",
        before: 14,
        after: 7.2,
        suffix: "%",
        lowerIsBetter: true,
      },
      {
        label: "Active plugins",
        before: 23,
        after: 11,
        suffix: "",
        lowerIsBetter: true,
      },
    ],

    testimonial: {
      quote:
        "We knew mobile was where our customers were, but we kept treating it like a smaller version of our desktop site. The rebuild changed how we think about the store entirely — mobile is now our strongest channel, and we had our best festive season ever.",
      name: "Priya Nair",
      role: "Co-founder, Rangoli Threads",
    },

    fixes: [
      "Compare mobile and desktop conversion rates against their respective traffic shares to identify mobile shopping experience problems.",
      "Audit active WooCommerce plugins and remove unnecessary tools that add excessive scripts, database queries, and page weight.",
      "Review hosting infrastructure, Redis object caching, full-page caching, and CDN configuration before festive-season traffic increases.",
      "Make product filtering easy by allowing customers to shop by size, occasion, and fabric in just a few taps.",
      "Improve product-page confidence with detailed size guides, fit recommendations, fabric information, care instructions, and multiple product images.",
      "Add a sticky mobile add-to-cart button to keep the primary shopping action easily accessible.",
      "Simplify checkout with guest purchasing, fewer form fields, and convenient Indian payment options such as UPI, Paytm, and Google Pay.",
      "Measure real mobile loading performance on a throttled 4G connection, targeting an LCP below 2.5 seconds.",
      "Monitor size-related returns and improve product information to reduce customer uncertainty.",
      "Use phased rollouts and post-launch monitoring when redesigning an existing store, especially before important seasonal campaigns.",
    ],
  },

  {
    slug: "shopify-store-build-launch-first-time-founder",
    image: "/images/case-studies/shopify-store-build-launch-first-time-founder.webp",
    imageAlt:
      "Premium Shopify skincare ecommerce store featuring Ayurveda-inspired beauty products on desktop and mobile",
    title:
      "From Zero to Launch in 30 Days: A Lean E-commerce Build for a First-Time Founder",
    client: "Meera Raghavan – Sattva Skincare",
    industry: "E-commerce / Beauty & Skincare",
    platform: "Shopify",
    duration: "30 days",
    services: [
      "Brand-to-storefront discovery workshop",
      "Shopify theme setup & customization",
      "Product and collection page design",
      "Mobile-first storefront development",
      "Payment gateway & shipping integration",
      "Essential Shopify app configuration",
      "Basic SEO & analytics setup",
      "Launch checklist, QA & go-live support",
    ],
    summary:
      "Meera Raghavan, a first-time founder, wanted to launch Sattva Skincare, a D2C beauty brand offering Ayurveda-inspired face oils, serums, and cleansers. With 18 products, a limited budget, and a 30-day launch deadline, she needed a professional online store without the complexity of custom development. A lean Shopify implementation using the Dawn theme delivered a premium, mobile-friendly storefront with essential payment, shipping, and marketing integrations. The store launched on schedule and generated ₹4.8 lakh in its first month, followed by ₹7.1 lakh in its second month.",

    challenge: [
      "The founder had spent 8 months developing skincare formulations, packaging, and certifications but had no website or previous e-commerce experience.",
      "The brand had only a logo, a basic colour palette, and an Instagram following of approximately 2,800 people, with no product photography, website copy, or defined store structure.",
      "The project had a strict total budget of ₹1.1 lakh, including the Shopify subscription, theme, essential apps, and development services.",
      "The founder needed a store she could independently manage without requiring ongoing developer support, along with guidance on payments, shipping, returns, and GST invoicing.",
      "A pop-up event and influencer collaboration were scheduled within 30 days, making the launch deadline critical.",
      "A rushed implementation using excessive apps and default theme settings risked creating a slow, generic-looking storefront that would not reflect the brand's premium positioning.",
    ],

    solution: [
      {
        title: "Discovery Sprint & Launch MVP Strategy",
        text: "Conducted a focused discovery workshop and defined a minimum viable storefront covering five essential pages: Home, Shop, Product, About, and Contact. Organized 18 launch products into three collections and deferred non-essential features to keep the scope and timeline under control.",
      },
      {
        title: "Premium Shopify Theme Customization",
        text: "Selected Shopify's lightweight Dawn theme and customized its typography, spacing, colour palette, product cards, and storefront sections to create a premium, clean visual identity without investing in expensive page builders or custom-coded infrastructure.",
      },
      {
        title: "Product Photography & Content Creation",
        text: "Coordinated a one-day product photography shoot with a local photographer and developed product descriptions, brand messaging, and website content based on founder interviews. This allowed design and development to progress in parallel.",
      },
      {
        title: "Essential App Stack Configuration",
        text: "Implemented a lean five-app ecosystem covering customer reviews, email marketing, payment processing, shipping, and analytics. Configured Judge.me, Klaviyo, Razorpay, Shiprocket, Google Analytics 4, and Meta Pixel through supported native integrations where applicable.",
      },
      {
        title: "India-Ready Commerce Setup",
        text: "Configured Razorpay payments with UPI support, cash on delivery with a ₹49 additional fee, Shiprocket shipping and tracking, pin-code serviceability checks, GST invoicing requirements, and dedicated returns and refund policy pages.",
      },
      {
        title: "Launch-Readiness QA & Testing",
        text: "Performed end-to-end test orders covering payment confirmation, order notifications, shipping label generation, and tracking emails. Completed mobile testing across three devices, checked performance on throttled 4G, and verified website links and essential integrations.",
      },
      {
        title: "Founder Handover & Operational Independence",
        text: "Delivered a two-hour training and handover session with a written standard operating procedure covering order management, payment verification, packaging, shipping, and customer order handling so the founder could independently operate the store.",
      },
    ],

    results: [
      { value: "30 Days", label: "Complete Shopify store launch" },
      { value: "₹4.8L", label: "First-month revenue" },
      { value: "+48%", label: "Month-two revenue growth" },
    ],

    metrics: [
      {
        label: "Mobile loading time (LCP)",
        before: 0,
        after: 1.4,
        suffix: "s",
      },
      {
        label: "Google PageSpeed mobile score",
        before: 0,
        after: 88,
        suffix: "/100",
      },
      {
        label: "Conversion rate (first 45 days)",
        before: 0,
        after: 1.2,
        suffix: "%",
      },
      {
        label: "First-month revenue",
        before: 0,
        after: 4.8,
        suffix: " lakh",
      },
      {
        label: "Second-month revenue",
        before: 4.8,
        after: 7.1,
        suffix: " lakh",
      },
      {
        label: "Email subscribers (first 30 days)",
        before: 0,
        after: 1450,
        suffix: "",
      },
      {
        label: "Average order value",
        before: 0,
        after: 1850,
        suffix: " INR",
      },
      {
        label: "Returns and refund rate",
        before: 0,
        after: 3.1,
        suffix: "%",
      },
      {
        label: "Project budget",
        before: 110000,
        after: 110000,
        suffix: " INR",
      },
    ],

    testimonial: {
      quote:
        "I had a product and a deadline — and no idea where to start. The 30-day plan meant I launched on time, on budget, and with a store that actually looks like the brand I imagined.",
      name: "Meera Raghavan",
      role: "Founder, Sattva Skincare",
    },

    fixes: [
      "Place a complete test order before launch and verify payment confirmation, shipping labels, order notifications, and tracking emails.",
      "Ensure UPI, cards, net banking, wallets, and cash-on-delivery options work correctly for Indian customers.",
      "Keep your Shopify app stack minimal and install only the tools required for your initial business operations.",
      "Test your theme on a throttled 4G connection and aim for a mobile LCP below 2.5 seconds.",
      "Prepare GST invoicing, returns and refund policies, privacy policies, and business contact details before accepting orders.",
      "Enable pin-code serviceability checks and clearly communicate shipping charges and estimated delivery timelines.",
      "Set up email capture and a welcome email sequence to build an audience beyond paid advertising.",
      "Verify GA4 and Meta Pixel events for product views, add-to-cart actions, checkout, and purchases before starting ad campaigns.",
      "Create a written order-management SOP so you can independently manage orders, packaging, shipping, and customer enquiries.",
    ],
  },
];
