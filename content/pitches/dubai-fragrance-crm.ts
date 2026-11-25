import type { Pitch } from "./types";

/**
 * Theme "Nocturne": deep aubergine base, jade accent, lilac glow.
 * Reads like a night-time fragrance campaign without the usual cream + gold.
 */
export const dubaiFragranceCrm: Pitch = {
  slug: "dubai-fragrance-crm",
  clientType: "Fragrance house, Dubai",
  industry: "Fragrance oils, oud & private label",
  location: "Dubai, UAE",
  tag: "CRM + Automation",
  summary:
    "One place for every lead, customer and order, with WhatsApp replies that go out in seconds, day or night.",
  preparedOn: "2026-11-25",
  theme: {
    bg: "#100A12",
    surface: "#18111C",
    elevated: "#221829",
    border: "#2E2236",
    accent: "#72E5C2",
    onAccent: "#0B1A15",
    glow: "#B58CFF",
    text: "#F4EFF6",
    textSecondary: "#C2B6C8",
    textMuted: "#8C7F93",
  },

  meta: {
    title: "Your fragrance business, on autopilot · Locallify proposal",
    description:
      "A proposal for a Dubai fragrance house: one CRM for every lead, instant WhatsApp replies, automatic follow-ups and clear sales reports.",
  },

  hero: {
    eyebrow: "Proposal for a fragrance house in Dubai",
    headline: "Every enquiry answered. Every lead *followed up.*",
    subhead:
      "We'll bring your Meta ad leads, WhatsApp chats, customers and orders into one place, then let it reply, remind and report for you. Your team spends its time selling, not chasing.",
    chips: ["Fragrance oils & oud", "Wholesale supply", "Private-label manufacturing"],
  },

  today: {
    title: "Where you are today",
    intro:
      "Your products sell. The problem sits between the first message and the order. Here's what we heard:",
    problems: [
      {
        icon: "shuffle",
        title: "Leads are scattered",
        detail:
          "Meta ad forms in one place, WhatsApp chats in another, some in a notebook. Nobody sees the full list.",
      },
      {
        icon: "clock",
        title: "Follow-ups slip through",
        detail:
          "Following up depends on someone remembering. On a busy day, warm buyers go cold and order elsewhere.",
      },
      {
        icon: "search",
        title: "No single view of customers",
        detail:
          "Who bought what, who asked for a wholesale price, who is waiting on a sample. It's all in people's heads and phones.",
      },
      {
        icon: "chart",
        title: "No clear sales picture",
        detail:
          "Hard to tell which ads bring real buyers, how many leads came in this week, or how each salesperson is doing.",
      },
      {
        icon: "repeat",
        title: "Hours on the same questions",
        detail:
          "“What's the minimum order?” “Do you do private label?” “Price for 1 kg oud oil?” Your team types the same answers all day.",
      },
    ],
  },

  build: {
    title: "What we will build for you",
    intro:
      "One system, built around how a fragrance business actually sells: retail buyers, wholesale buyers and private-label clients.",
    features: [
      {
        icon: "database",
        title: "One CRM for everything",
        detail:
          "Every lead, customer and enquiry in one clean list, with their full history: messages, quotes, samples and orders.",
      },
      {
        icon: "whatsapp",
        title: "WhatsApp, connected",
        detail:
          "Your business WhatsApp works inside the CRM. Every chat is saved to the right customer, and any teammate can pick it up.",
      },
      {
        icon: "bell",
        title: "Automatic follow-up reminders",
        detail:
          "The system tells your team who to call and when. No lead waits more than a day without a next step.",
      },
      {
        icon: "bot",
        title: "AI WhatsApp assistant, 24/7",
        detail:
          "Answers the common questions instantly, at 3 am or during Eid: products, wholesale minimum order, private-label process.",
      },
      {
        icon: "package",
        title: "Customers & orders",
        detail:
          "Track every order from enquiry to delivery. See repeat buyers, big accounts and who is due to reorder.",
      },
      {
        icon: "chart",
        title: "Sales reports & team view",
        detail:
          "See leads per day, which ads bring buyers, and each salesperson's follow-ups and closed deals, all on one screen.",
      },
      {
        icon: "workflow",
        title: "Busywork, automated",
        detail:
          "Tagging leads, sending price lists, moving deals to the next stage. The repeat jobs happen on their own.",
      },
      {
        icon: "phone",
        title: "AI voice agent for calls",
        detail:
          "Later on, an AI voice assistant picks up incoming calls, answers basic questions and books a callback for your team.",
        badge: "Phase 3",
      },
    ],
  },

  flow: {
    title: "How it works",
    intro: "Here's what happens the moment someone taps your Meta ad.",
    steps: [
      {
        icon: "pointer",
        title: "Customer fills your Meta ad form",
        detail: "Name, number and what they're interested in, straight from Instagram or Facebook.",
      },
      {
        icon: "database",
        title: "Lead saved in the CRM",
        detail: "It lands in your CRM automatically, tagged with the ad it came from. Nobody copies anything by hand.",
        note: "Instant",
      },
      {
        icon: "whatsapp",
        title: "WhatsApp welcome, in seconds",
        detail: "A warm welcome message from your business number reaches them while they're still on their phone.",
        note: "Under 10 seconds",
      },
      {
        icon: "route",
        title: "They choose what they need",
        detail: "Retail, Wholesale or Private Label, with one tap. Each choice gets its own set of answers.",
      },
      {
        icon: "bot",
        title: "AI assistant answers, CRM updates",
        detail:
          "The assistant shares products, minimum order quantities and the private-label process, and saves every detail to the customer's record.",
      },
      {
        icon: "bell",
        title: "Your sales team gets a reminder",
        detail:
          "The right salesperson gets a nudge to follow up, with the full chat in front of them. Warm lead, ready to close.",
      },
    ],
  },

  demo: {
    title: "See it working",
    intro: "A look at the live demo we've set up for you.",
    items: [
      {
        kind: "video",
        frame: "desktop",
        layout: "full",
        title: "The full journey, in under two minutes",
        caption:
          "A real test enquiry: the customer fills the form, gets a WhatsApp reply within seconds, and appears in the CRM with their product and the message status.",
        src: "/pitches/dubai-fragrance-crm/demo-walkthrough.mp4",
        poster: "/pitches/dubai-fragrance-crm/demo-walkthrough-poster.jpg",
        width: 1280,
        height: 548,
      },
      {
        kind: "image",
        frame: "desktop",
        layout: "side",
        title: "The WhatsApp welcome",
        caption:
          "What your customer sees seconds after sending an enquiry: a thank-you that names the product they asked about, then three buttons to choose Retail, Wholesale or Private Label.",
        src: "/pitches/dubai-fragrance-crm/whatsapp-welcome.png",
        alt: "WhatsApp message from Fragrance Demo Store thanking the customer for their Amber Oil enquiry, with Retail, Wholesale and Private Label buttons",
        width: 790,
        height: 729,
      },
      {
        kind: "image",
        frame: "desktop",
        layout: "full",
        title: "The assistant behind the scenes",
        caption:
          "Every WhatsApp message runs through this flow on its own: it's read, matched to the right customer in your CRM, answered by the AI sales assistant, and the reply is sent back. Nobody on your team lifts a finger.",
        src: "/pitches/dubai-fragrance-crm/automation-flow.png",
        alt: "Automation flow: WhatsApp message in, find and update the lead in the CRM, AI sales assistant writes a reply, reply sent on WhatsApp",
        width: 1510,
        height: 390,
        minWidth: 960,
      },
    ],
  },

  results: {
    title: "What changes for your business",
    intro: "What you'll notice in the first few weeks.",
    outcomes: [
      {
        icon: "shield",
        title: "No lead gets lost",
        detail: "Every enquiry from every ad and every chat is saved, tagged and owned by someone on your team.",
      },
      {
        icon: "zap",
        title: "Replies in seconds, not hours",
        detail: "Customers hear from you while they're still interested, even at midnight or on a Friday.",
      },
      {
        icon: "timer",
        title: "Hours of manual work saved",
        detail: "No copying leads, no typing the same answers, no chasing reminders. Your team sells instead.",
      },
      {
        icon: "trending",
        title: "Sales you can actually see",
        detail: "Know which ads bring buyers, how many leads turn into orders, and where deals get stuck.",
      },
      {
        icon: "users",
        title: "A team that runs on rails",
        detail: "Clear tasks for every salesperson, and a clear view for you of who is following up and who isn't.",
      },
      {
        icon: "sparkles",
        title: "A more premium experience",
        detail: "Fast, polite, consistent replies make your brand feel as considered as your fragrances.",
      },
    ],
  },

  plan: {
    title: "How we'll do it",
    intro:
      "Three phases, so you start seeing results early and every new piece is built on something already working.",
    phases: [
      {
        label: "Phase 1",
        title: "Capture every lead",
        summary: "The foundation. Nothing from your ads goes missing from here on.",
        items: [
          "Your CRM set up for leads, customers and enquiries",
          "Meta ad leads flowing in automatically",
          "Instant WhatsApp welcome message to every new lead",
          "Your team trained and using it",
        ],
      },
      {
        label: "Phase 2",
        title: "Reply and follow up on autopilot",
        summary: "The system starts doing the repeat work for you.",
        items: [
          "AI WhatsApp assistant for products, wholesale and private label",
          "Automatic follow-up reminders for your sales team",
          "Sales reports: leads, sources and orders",
        ],
      },
      {
        label: "Phase 3",
        title: "Answer every call, see everything",
        summary: "The full picture, and nothing missed, even on the phone.",
        items: [
          "AI voice agent to answer incoming calls",
          "Advanced sales reports",
          "Team dashboards for each salesperson",
        ],
      },
    ],
  },

  cta: {
    title: "Let's talk",
    body:
      "Happy to walk you through the demo on a call, answer questions, or adjust anything here to fit how your team works.",
    whatsappMessage: "Hi Locallify, I've seen the CRM proposal for our fragrance business. Let's talk.",
    emailSubject: "Fragrance CRM proposal",
  },
};
