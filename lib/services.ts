export type TierId =
  | "starter"
  | "business"
  | "custom"
  | "powerapp-simple"
  | "powerapp-advanced"
  | "flow-simple"
  | "flow-advanced"
  | "consult";

export type ServiceCategory = "software" | "powerplatform";

export interface ServiceTier {
  id: TierId;
  category: ServiceCategory;
  name: string;
  priceUsd: number;
  depositUsd: number;
  tagline: string;
  description: string;
  features: string[];
  deliveryWeeks: string;
  isCustom?: boolean;
  fullPaymentOnly?: boolean; // no deposit split — pay in full
}

export const TIERS: ServiceTier[] = [
  // ── Software Development ──────────────────────────────────────
  {
    id: "starter",
    category: "software",
    name: "Starter",
    priceUsd: 300,
    depositUsd: 150,
    tagline: "Perfect for individuals and small businesses",
    description:
      "A clean, responsive landing page that presents your brand professionally and converts visitors into leads.",
    features: [
      "Single-page responsive design",
      "Up to 5 sections",
      "Contact form",
      "Mobile-first & SEO ready",
      "1 round of revisions",
      "2-week delivery",
    ],
    deliveryWeeks: "2 weeks",
  },
  {
    id: "business",
    category: "software",
    name: "Business",
    priceUsd: 700,
    depositUsd: 350,
    tagline: "For growing businesses that need more",
    description:
      "A full multi-page website with dynamic content, integrations, and everything your business needs to operate online.",
    features: [
      "Up to 8 pages",
      "CMS or admin dashboard",
      "Payment integration",
      "Authentication (if needed)",
      "2 rounds of revisions",
      "4-week delivery",
    ],
    deliveryWeeks: "4 weeks",
  },
  {
    id: "custom",
    category: "software",
    name: "Custom",
    priceUsd: 1500,
    depositUsd: 750,
    tagline: "Platforms, apps, and complex systems",
    description:
      "A fully custom web application built to your specifications — from e-commerce platforms to internal tools and SaaS products.",
    features: [
      "Custom architecture & DB design",
      "Third-party API integrations",
      "Role-based access control",
      "Unlimited revisions during build",
      "Deployment & handover",
      "Timeline agreed upfront",
    ],
    deliveryWeeks: "Agreed upfront",
    isCustom: true,
  },

  // ── Power Platform ────────────────────────────────────────────
  {
    id: "powerapp-simple",
    category: "powerplatform",
    name: "Canvas App",
    priceUsd: 400,
    depositUsd: 200,
    tagline: "A focused Power App for one process",
    description:
      "A single-purpose canvas app that streamlines a specific business process — data capture, approvals, tracking, or reporting.",
    features: [
      "Canvas app (phone or tablet layout)",
      "SharePoint or Dataverse data source",
      "Up to 5 screens",
      "Basic Power Automate flow included",
      "1 round of revisions",
      "2-week delivery",
    ],
    deliveryWeeks: "2 weeks",
  },
  {
    id: "powerapp-advanced",
    category: "powerplatform",
    name: "Advanced App",
    priceUsd: 900,
    depositUsd: 450,
    tagline: "Model-driven or multi-process canvas app",
    description:
      "A model-driven app or a complex canvas app spanning multiple processes, roles, and data sources — built for scale inside your organisation.",
    features: [
      "Model-driven or large canvas app",
      "Dataverse with custom tables & relationships",
      "Role-based access & security",
      "Multiple Power Automate flows",
      "2 rounds of revisions",
      "4-week delivery",
    ],
    deliveryWeeks: "4 weeks",
  },
  {
    id: "flow-simple",
    category: "powerplatform",
    name: "Flow — Basic",
    priceUsd: 150,
    depositUsd: 75,
    tagline: "Automate a single repetitive task",
    description:
      "A Power Automate flow that eliminates one manual task — sending notifications, moving data between systems, or triggering actions on a schedule.",
    features: [
      "Single automated flow",
      "Up to 3 connectors",
      "Error handling & notifications",
      "Documentation included",
      "3–5 day delivery",
    ],
    deliveryWeeks: "3–5 days",
  },
  {
    id: "flow-advanced",
    category: "powerplatform",
    name: "Flow — Advanced",
    priceUsd: 350,
    depositUsd: 175,
    tagline: "Complex multi-step automation",
    description:
      "A multi-branch Power Automate flow handling approvals, conditional logic, loops, and integrations across several systems.",
    features: [
      "Complex multi-step flow",
      "Approval workflows & conditions",
      "4+ connector integrations",
      "Child flows where needed",
      "Full documentation",
      "1-week delivery",
    ],
    deliveryWeeks: "1 week",
  },
  {
    id: "consult",
    category: "powerplatform",
    name: "Fix / Consult",
    priceUsd: 100,
    depositUsd: 100, // full payment — no split
    tagline: "Debug, fix, or get expert advice",
    description:
      "A focused session to diagnose and fix a broken app or flow, review and optimise existing work, or advise on the best approach before you build.",
    features: [
      "1-hour deep-dive session",
      "Bug diagnosis & fix",
      "Performance & best-practice review",
      "Written summary of findings",
      "Follow-up fixes included (same session scope)",
    ],
    deliveryWeeks: "Scheduled within 48 hours",
    fullPaymentOnly: true,
  },
];

export function getTier(id: string): ServiceTier | undefined {
  return TIERS.find((t) => t.id === id);
}

export function getTiersByCategory(category: ServiceCategory): ServiceTier[] {
  return TIERS.filter((t) => t.category === category);
}
