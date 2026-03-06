export const expertiseItems = [
  {
    slug: "influencer-marketing",
    title: "Influencer Marketing",
    desc: "Creator partnerships that build trust and drive action.",
    summary:
      "Proof of creator sourcing, campaign execution, and the performance outcomes we delivered.",
    metrics: [
      { label: "Campaigns Delivered", value: "100+" },
      { label: "Creators Managed", value: "500+" },
      { label: "Avg. Engagement Lift", value: "32%" },
    ],
    videos: [
      {
        title: "Launch Teaser Reel",
        url: "/videos/WhatsApp%20Video%202026-03-06%20at%206.52.36%20AM.mp4",
        detail: "Built a high-energy teaser to create curiosity and drive day-one engagement.",
      },
      {
        title: "UGC Storytelling Cut",
        url: "/videos/WhatsApp%20Video%202026-03-06%20at%206.57.32%20AM.mp4",
        detail: "Creator-led storytelling focused on authenticity, trust, and save-worthy moments.",
      },
      {
        title: "Conversion Push Reel",
        url: "/videos/WhatsApp%20Video%202026-03-06%20at%206.58.13%20AM.mp4",
        detail: "Clear CTA-led edit designed to turn audience intent into profile clicks and inquiries.",
      },
    ],
    proofs: [
      {
        title: "Creator Vetting Framework",
        detail:
          "Shortlist templates with audience quality checks, fake-follower filters, and brand-fit scoring.",
      },
      {
        title: "Campaign Execution Records",
        detail:
          "Live posting calendars, approval logs, and communication snapshots from launch to completion.",
      },
      {
        title: "Performance Report Screens",
        detail:
          "Reach, saves, clicks, and conversion trend reports captured after each campaign cycle.",
      },
    ],
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    desc: "Performance campaigns across search, social, and web.",
    summary:
      "Proof of paid and organic strategy, optimization workflow, and measurable growth outcomes.",
    metrics: [
      { label: "Ad Accounts Managed", value: "25+" },
      { label: "Avg. CPL Reduction", value: "27%" },
      { label: "Conversion Growth", value: "2.4x" },
    ],
    authenticProofs: [
      {
        title: "Audience Targeting Configuration",
        detail:
          "Live audience setup showing include/exclude logic, lookalike layering, and demographic fit checks before scaling.",
        image: "/digital_proofs/aZSEkIqVx3zfvfuZp886TDpP5vEN0Vgj4sbm.png",
        tag: "Targeting Setup",
      },
      {
        title: "Facebook Ads Leads Dashboard",
        detail:
          "Campaign-level dashboard tracking spend, CPC, CPL, lead value, and funnel movement for daily optimization decisions.",
        image: "/digital_proofs/facebook-ads-leads-dashboard.png",
        tag: "Performance View",
      },
      {
        title: "Business Performance Report",
        detail:
          "Executive report format summarizing revenue, acquisition cost, channel-level CPA, and return on investment.",
        image: "/digital_proofs/Business-Performance-Campaign-Report.png",
        tag: "Reporting",
      },
    ],
    proofs: [
      {
        title: "Channel Strategy Decks",
        detail:
          "Search, social, and landing page strategy docs mapped to funnel stage and business goals.",
      },
      {
        title: "Optimization Timeline",
        detail:
          "Weekly testing logs for creatives, audiences, and bid strategy improvements.",
      },
      {
        title: "Analytics Dashboard Exports",
        detail:
          "Before-and-after snapshots showing traffic quality, lead cost, and conversion uplift.",
      },
    ],
  },
  {
    slug: "amazon-reviews",
    title: "Amazon Reviews",
    desc: "Review programs that improve credibility and conversion.",
    summary:
      "Proof of compliant review growth workflows, reputation management, and listing trust improvement.",
    metrics: [
      { label: "Products Supported", value: "90+" },
      { label: "Review Velocity Lift", value: "41%" },
      { label: "Rating Improvement", value: "+0.6" },
    ],
    imageManifest: "/amazon_reviews/manifest.json",
    imageBasePath: "/amazon_reviews",
    proofs: [
      {
        title: "Review Request Workflow",
        detail:
          "Message sequence and follow-up process designed to increase genuine review submissions.",
      },
      {
        title: "Sentiment Tracking Sheet",
        detail:
          "Categorized feedback logs used to identify recurring product and delivery issues quickly.",
      },
      {
        title: "Listing Impact Snapshot",
        detail:
          "Proof of review growth impact on click-through rate, conversion rate, and buy-box stability.",
      },
    ],
  },
  {
    slug: "customer-support-service",
    title: "Customer Support Service",
    desc: "Responsive support that protects your brand experience.",
    summary:
      "Proof of support process quality, resolution speed, and customer satisfaction improvements.",
    metrics: [
      { label: "Tickets Resolved", value: "14k+" },
      { label: "Avg. First Reply", value: "< 20 min" },
      { label: "CSAT Score", value: "4.8/5" },
    ],
    proofs: [
      {
        title: "SOP and Escalation Matrix",
        detail:
          "Support playbooks and escalation paths covering refunds, replacements, and SLA handling.",
      },
      {
        title: "QA Review Samples",
        detail:
          "Quality audit snapshots with response-quality scoring and correction loop evidence.",
      },
      {
        title: "Customer Feedback Trendlines",
        detail:
          "Monthly support analytics showing resolution time reduction and improved satisfaction.",
      },
    ],
  },
];

export const findExpertiseBySlug = (slug) =>
  expertiseItems.find((item) => item.slug === slug);
