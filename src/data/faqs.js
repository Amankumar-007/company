// Questions shown by components/Faq. The FAQ structured data is built from the
// same list, because Google only accepts answers visitors can read on the page.
export const faqs = [
  {
    id: 1,
    category: "Pricing & Cost",
    question: "How much does website development cost in Delhi NCR?",
    answer: "Website development cost in Delhi NCR depends on project complexity. A standard business website starts from ₹25,000, custom web applications range from ₹50,000 to ₹2,00,000, and full-scale e-commerce or on-demand platforms cost ₹2,00,000 to ₹10,00,000+. We provide free consultations and itemized cost proposals with zero hidden fees.",
  },
  {
    id: 2,
    category: "Timeline",
    question: "How long does it take to build a custom website or web app?",
    answer: "A high-converting business website typically takes 2–4 weeks. Custom web applications and e-commerce stores take 6–12 weeks. On-demand platforms (food delivery, real estate portals) take 8–16 weeks. We use agile 2-week development sprints so you can review live progress in regular milestone demos.",
  },
  {
    id: 3,
    category: "Mobile Apps",
    question: "Do you develop food delivery, real estate, and live consultation apps?",
    answer: "Yes! TwoFloww specializes in full-stack on-demand mobile apps (Zomato-like food delivery, real estate listing platforms, WebRTC consultation tools, and SaaS platforms). We deliver complete ecosystems including iOS & Android client apps, driver/vendor panels, and admin control dashboards.",
  },
  {
    id: 4,
    category: "SEO & Traffic",
    question: "Do you provide organic SEO services to boost rankings in Delhi NCR?",
    answer: "Absolutely. Every site we build is engineered with technical SEO best practices (JSON-LD schemas, Core Web Vitals <90ms, semantic HTML5). We also provide ongoing white-hat local SEO, keyword ranking campaigns, backlink acquisition, and content marketing to drive consistent organic leads.",
  },
  {
    id: 5,
    category: "Tech Stack",
    question: "Which technologies does TwoFloww use for modern web applications?",
    answer: "We build using production-grade modern frameworks: Next.js, React.js, Node.js, TypeScript, Tailwind CSS, MongoDB, PostgreSQL, and GraphQL. For mobile apps, we utilize React Native and Flutter for fast, native 60fps performance across iOS and Android.",
  },
  {
    id: 6,
    category: "Coverage",
    question: "Which locations and regions does TwoFloww serve?",
    answer: "Our core engineering studio is located in Noida (Delhi NCR), serving clients across Delhi, Noida, Gurgaon, Faridabad, Ghaziabad, Mumbai, Bangalore, and Hyderabad. We also work with international startups and enterprises across the USA, UK, UAE, Canada, and Australia.",
  },
  {
    id: 7,
    category: "Mobile Apps",
    question: "Do you build native mobile apps for both Apple iOS and Android?",
    answer: "Yes! We develop native iOS (Swift) and Android (Kotlin) apps, as well as cross-platform solutions using React Native and Flutter. We manage the entire lifecycle from UI/UX wireframing to App Store and Google Play Store submission & approval.",
  },
  {
    id: 8,
    category: "Support",
    question: "Do you provide post-launch maintenance, bug fixes, and support?",
    answer: "Yes! Every project includes 3 months of complimentary post-launch support covering bug resolution, performance monitoring, security updates, and server setup. We also offer affordable monthly retainer plans for ongoing feature enhancements and 24/7 uptime monitoring.",
  },
];

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.question,
    acceptedAnswer: { '@type': 'Answer', text: f.answer },
  })),
};
