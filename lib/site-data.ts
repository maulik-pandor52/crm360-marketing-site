import {
  Activity,
  BarChart3,
  Blocks,
  Bot,
  CalendarCheck,
  CheckCircle2,
  Cloud,
  DatabaseZap,
  Facebook,
  FileText,
  Gauge,
  Handshake,
  Headphones,
  IndianRupee,
  Layers3,
  LockKeyhole,
  Mail,
  MessageCircle,
  PanelsTopLeft,
  ReceiptText,
  RefreshCcw,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Target,
  Timer,
  TrendingUp,
  Users,
  Webhook,
  Zap
} from "lucide-react";

export const navLinks = [
  { label: "Features", href: "#features" },
  { label: "Integrations", href: "#integrations" },
  { label: "Benefits", href: "#benefits" },
  { label: "Demo", href: "#demo" }
];

export const logos = [
  "NovaWorks",
  "BrightLedger",
  "UrbanNest",
  "LeadCraft",
  "PeopleGrid",
  "Northstar",
  "BluePeak",
  "PropVista"
];

export const featureCards = [
  {
    title: "Lead Management",
    description:
      "Capture, route, qualify, and follow up with every inbound lead before momentum goes cold.",
    icon: Target,
    color: "from-blue-500 to-cyan-400",
    points: ["Capture leads", "Assign teams", "Pipeline visibility", "Follow-up reminders", "Analytics"]
  },
  {
    title: "HRMS",
    description:
      "Give sales and operations teams a connected people layer for attendance, payroll, leave, and roles.",
    icon: Users,
    color: "from-violet-500 to-blue-500",
    points: ["Attendance", "Payroll", "Employee management", "Leave tracking"]
  },
  {
    title: "Invoicing",
    description:
      "Create GST-ready invoices, collect payments, and report revenue from the same customer record.",
    icon: ReceiptText,
    color: "from-cyan-500 to-emerald-400",
    points: ["Create invoices", "Payments", "Reports", "GST ready"]
  }
];

export const integrations = [
  { label: "Facebook Lead Ads", icon: Facebook },
  { label: "IndiaMART", icon: IndianRupee },
  { label: "99acres", icon: Layers3 },
  { label: "Housing", icon: PanelsTopLeft },
  { label: "WhatsApp", icon: MessageCircle },
  { label: "Google Sheets", icon: FileText },
  { label: "Gmail", icon: Mail },
  { label: "Zapier", icon: Zap },
  { label: "Webhooks", icon: Webhook },
  { label: "API", icon: Blocks }
];

export const workflowSteps = [
  {
    title: "Lead",
    description: "New enquiries arrive from web forms, marketplaces, social ads, or WhatsApp.",
    icon: Sparkles
  },
  {
    title: "Qualification",
    description: "CRM360 scores intent, enriches contact details, and routes the opportunity.",
    icon: Gauge
  },
  {
    title: "Follow Up",
    description: "Automated reminders and sequences keep the conversation moving.",
    icon: RefreshCcw
  },
  {
    title: "Proposal",
    description: "Sales teams send quotes, invoices, and documents from a single workspace.",
    icon: FileText
  },
  {
    title: "Deal Won",
    description: "Revenue, handoff, onboarding, and reporting update instantly.",
    icon: Handshake
  }
];

export const benefits = [
  { title: "Increase productivity", icon: TrendingUp },
  { title: "Save time", icon: Timer },
  { title: "Centralized platform", icon: DatabaseZap },
  { title: "Automation", icon: Bot },
  { title: "Better reporting", icon: BarChart3 },
  { title: "Cloud based", icon: Cloud },
  { title: "Secure", icon: ShieldCheck },
  { title: "Mobile friendly", icon: Smartphone }
];

export const stats = [
  { value: 100, suffix: "K+", label: "Users" },
  { value: 50, suffix: "M+", label: "Leads managed" },
  { value: 99.9, suffix: "%", label: "Uptime", decimals: 1 },
  { value: 45, suffix: "%", label: "Higher conversions" }
];

export const testimonials = [
  {
    name: "Aarav Mehta",
    role: "VP Sales, UrbanNest",
    review:
      "CRM360 helped our sales managers see every lead source, SLA, and follow-up in one place. The team adopted it in days.",
    initials: "AM",
    avatar: "/avatars/aarav-mehta.png"
  },
  {
    name: "Priya Nair",
    role: "COO, BrightLedger",
    review:
      "The HRMS and invoicing layers are what sold us. We finally connected operations with revenue without another tool.",
    initials: "PN",
    avatar: "/avatars/priya-nair.png"
  },
  {
    name: "Kabir Sinha",
    role: "Founder, LeadCraft",
    review:
      "It feels premium, fast, and practical. The automations alone recovered hours every week for our inside sales team.",
    initials: "KS",
    avatar: "/avatars/kabir-sinha.png"
  }
];

export const pricingPlans = [
  {
    name: "Starter",
    price: "$29",
    description: "For small teams centralizing lead capture.",
    features: ["3 users included", "Lead pipelines", "Email support", "Basic reporting"]
  },
  {
    name: "Business",
    price: "$79",
    description: "For growing teams that need automation.",
    featured: true,
    features: ["15 users included", "HRMS and invoicing", "Automation builder", "Priority support"]
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For organizations with advanced controls.",
    features: ["Unlimited workspaces", "Custom integrations", "SLA and SSO", "Dedicated success"]
  }
];

export const faqs = [
  {
    question: "Is CRM360 only for sales teams?",
    answer:
      "No. CRM360 is built for revenue operations, HR workflows, invoicing, and customer-facing teams that need one connected system."
  },
  {
    question: "Can we connect existing lead sources?",
    answer:
      "Yes. CRM360 supports popular connectors, webhooks, API access, and automation workflows for custom lead routing."
  },
  {
    question: "Does CRM360 support GST-ready invoicing?",
    answer:
      "Yes. You can generate invoices, track payments, and report revenue while keeping customer records synchronized."
  },
  {
    question: "Is the platform secure?",
    answer:
      "CRM360 includes role-based access, cloud backups, audit-friendly activity history, and secure infrastructure patterns."
  }
];

export const footerLinks = [
  {
    title: "Product",
    links: [
      { label: "Lead Management", href: "#features" },
      { label: "HRMS", href: "#features" },
      { label: "Invoicing", href: "#features" },
      { label: "Reporting", href: "#demo" }
    ]
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#benefits" },
      { label: "Careers", href: "#contact" },
      { label: "Partners", href: "#integrations" },
      { label: "Contact", href: "#contact" }
    ]
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: "#faq" },
      { label: "Docs", href: "#faq" },
      { label: "API", href: "#integrations" },
      { label: "Status", href: "#faq" }
    ]
  }
];

export const heroCards = [
  { label: "Lead SLA", value: "04m", icon: Activity },
  { label: "Won today", value: "$84K", icon: CheckCircle2 },
  { label: "Meetings", value: "28", icon: CalendarCheck },
  { label: "Support CSAT", value: "98%", icon: Headphones },
  { label: "Security", value: "SOC2", icon: LockKeyhole }
];


