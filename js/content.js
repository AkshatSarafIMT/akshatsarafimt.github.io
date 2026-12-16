/* =====================================================================
   CONTENT FILE — edit everything about the site here.
   You never need to touch app.js or site.css to update your information.

   Conventions
   - Plain text only (no HTML). Line breaks are not needed.
   - Any field left as "" (empty) is hidden on the live site.
   - Items with `placeholder: true` show ONLY while `draftMode` is true.
     Set draftMode to false before you deploy publicly.
   ===================================================================== */

window.SITE = {

  /* true  = show labelled placeholders (testimonial slots, empty project
             fields, contact details still to approve).
     false = hide every placeholder; publish-ready.                      */
  draftMode: false,

  meta: {
    title: "Akshat Saraf · MBA candidate & CFA Level II candidate",
    description:
      "Akshat Saraf — PGDM (MBA) candidate at IMT Dubai and CFA Level II candidate, with nearly three years in sales and operations and a focus on finance.",
    url: "https://akshatsaraf1234-ui.github.io/akshat-portfolio/"
  },

  person: {
    firstName: "Akshat",
    fullName: "Akshat Saraf",
    portrait: "img/portrait.jpg",      // used on the home page + avatar
    casualPhoto: "img/casual.jpg",     // used inside the About sheet
    role: "MBA candidate at IMT Dubai · CFA Level II candidate",
    blurb:
      "I spent nearly three years negotiating chemical deals and chasing monthly targets. Now I’m turning that commercial instinct into careful financial analysis.",
    location: "Kolkata, India · Dubai, UAE"
  },

  /* Contact details are NOT published until you fill them in.
     Leave a field "" to keep it hidden.                                    */
  contact: {
    linkedin: "",            // e.g. "https://www.linkedin.com/in/your-handle"
    email: "",               // e.g. "akshat@example.com"  (only if you approve)
    phone: ""                // optional; most people leave this off a public site
  },

  resume: {
    /* Path to an approved PUBLIC PDF of your CV, e.g. "files/Akshat-Saraf-CV.pdf".
       Leave "" to offer only the on-page résumé view.                       */
    pdfUrl: ""
  },

  /* Optional password gate. Public by default.
     To protect the portfolio: open the site, press Ctrl+Shift+P (or run
     `await hashPassword("your-password")` in the browser console) and paste
     the printed hash below. Note: client-side protection deters casual
     visitors only; it is not real security.                                */
  gate: {
    passwordHash: ""
  },

  /* ---------- Portfolio opening ---------- */
  opening: {
    // The headline ends with a rotating word. Icons: check, eye, chart, compass, spark, shield
    lead: "I turn commercial experience into analysis that feels",
    words: [
      { word: "rigorous.", icon: "check" },
      { word: "clear.", icon: "eye" },
      { word: "grounded.", icon: "compass" },
      { word: "decisive.", icon: "chart" }
    ],
    sub: "My experience, qualifications and credentials at a glance."
  },

  /* How the cards below are shown:
     "grid"   = all cards at once in a grid (current)
     "scroll" = one big card at a time, changing as you scroll           */
  cardLayout: "grid",

  /* ---------- Cards ----------
     `open` points at an item elsewhere in this file; clicking the card opens it.
     tone: navy | slate | mist | ivory | ink | white
     motif: flask | candles | rings | globe | dots | steps | book | pages      */
  deck: [
    { title: "Sales and Operations Manager", sub: "East India Trade Corporation · 2023–2026", big: "32 months", small: "Negotiation, procurement and sales in chemicals trading", tone: "navy", motif: "flask", open: { type: "experience", id: "eitc" } },
    { title: "Equity research", sub: "Yashwi Commodities · 2023", big: "Equity research", small: "Reports on publicly listed companies", tone: "mist", motif: "candles", open: { type: "project", id: "equity-research" } },
    { title: "CFA Program", sub: "Level I cleared · Level II candidate", big: "CFA Level I", small: "Cleared · now a Level II candidate", tone: "slate", motif: "rings", open: { type: "certification", index: 0 } },
    { title: "PGDM, Dual Country Programme", sub: "IMT Dubai & Ghaziabad · 2026–2028", big: "PGDM", small: "Institute of Management Technology · Dubai & Ghaziabad", tone: "ivory", motif: "globe", open: { type: "education", index: 0 } },
    { title: "RACE — Research and Consultancy Club", sub: "IMT Ghaziabad · Current", big: "RACE", small: "CompViews, batch articles and live projects for students", tone: "mist", motif: "pages", open: { type: "impact", index: 0 } },
    { title: "Volunteering with Pather Sathi", sub: "2024–2026", big: "26 months", small: "Skill-development workshops and teaching for children", tone: "ink", motif: "dots", open: { type: "impact", index: 1 } },
    { title: "McKinsey Forward Program", sub: "Completed", big: "McKinsey Forward", small: "Program completed", tone: "white", motif: "steps", open: { type: "certification", index: 1 } },
    { title: "Bachelor of Commerce", sub: "St. Xavier’s College, Kolkata · 2020–2023", big: "B.Com", small: "St. Xavier’s College, Kolkata", tone: "navy", motif: "book", open: { type: "education", index: 1 } }
  ],

  /* ---------- About sheet ---------- */
  about: {
    greeting: "Hi, nice to meet you",
    summary:
      "I’m a finance-minded generalist from Kolkata. I learnt business the practical way — negotiating with manufacturers, checking purchase orders line by line and watching a sales target tick closer each month. I’m now pursuing a PGDM at IMT’s Dual Country Programme and preparing for CFA Level II, so I can pair that commercial ground with the rigour of capital markets.",
    paragraphs: [
      "My first taste of the markets came in 2023, when I spent a summer at Yashwi Commodities preparing research reports on listed companies. Reading annual reports and building a view on a business felt like the most natural thing I’d done.",
      "Then came 32 months at East India Trade Corporation as Sales and Operations Manager. I negotiated terms with chemical manufacturers, reviewed purchase orders for accuracy and compliance, and tracked our progress against monthly targets. It taught me how margins, working capital and relationships actually behave outside a textbook.",
      "Alongside work I volunteered with Pather Sathi for over two years, running skill-development workshops and educational sessions for children, and completed the McKinsey Forward Program.",
      "At IMT Ghaziabad I’m part of RACE, the research and consultancy club. I prepare and review CompViews, our one-page profiles of companies recruiting on campus, write articles for the whole batch, and reach out to companies to bring in short-term projects for students — including SpringUp Labs, who selected students and are now working with them on a project.",
      "Today I’m most drawn to roles where analysis meets decisions — investment banking, equity research and credit. I’m building the work samples to prove it."
    ],
    motivations: [
      "Understanding what really drives a company’s numbers",
      "Turning messy commercial reality into a clear recommendation",
      "Learning in public — and giving back through teaching"
    ],
    // short line shown under the portrait in the About page; *word* is underlined
    lead: "I’m a commerce graduate and MBA candidate who learnt business by *doing it* — and I’m now building the analytical depth to match.",
    interests: ["Fitness & sports", "Corporate news"],
    languages: ["English", "Hindi"]
  },

  /* ---------- Experience (expandable) ---------- */
  experience: [
    {
      id: "eitc",
      org: "East India Trade Corporation",
      role: "Sales and Operations Manager",
      dates: "Oct 2023 – May 2026",
      length: "32 months",
      place: "Kolkata, India",
      summary:
        "Ran the commercial and operational side of a chemicals trading business: sourcing, negotiation, order control and sales tracking.",
      points: [
        "Negotiated with chemical manufacturers to secure favourable commercial terms.",
        "Reviewed purchase orders to ensure accuracy and compliance with procurement policies.",
        "Monitored and evaluated sales performance against monthly targets."
      ],
      skills: ["Negotiation", "Procurement", "Sales analysis", "Process control", "Supplier relations"],
      achievements: [] // add verified results here, e.g. "Cut PO error rate by …"
    },
    {
      id: "yashwi",
      org: "Yashwi Commodities Pvt. Ltd.",
      role: "Equity Research Intern",
      dates: "Jul 2023 – Sep 2023",
      length: "Internship",
      place: "India",
      summary:
        "First hands-on exposure to the markets: studying listed companies and writing them up as research reports.",
      points: ["Prepared research reports on publicly listed companies."],
      skills: ["Company analysis", "Financial statements", "Report writing"],
      achievements: []
    }
  ],

  /* ---------- Education ---------- */
  education: [
    {
      school: "Institute of Management Technology (IMT)",
      short: "IMT",
      degree: "Post Graduate Diploma in Management — Dual Country Programme",
      place: "Dubai, UAE & Ghaziabad, India",
      dates: "2026 – 2028",
      notes: [
        "Core subjects: Business Communication, Accounting for Decision Making, Operations Management, Business and Corporate Finance."
      ]
    },
    {
      school: "St. Xavier’s College, Kolkata",
      short: "SXC",
      degree: "Bachelor of Commerce",
      place: "Kolkata, India",
      dates: "2020 – 2023",
      notes: []
    }
  ],

  /* ---------- Certifications ---------- */
  certifications: [
    {
      name: "CFA Program — Level I",
      issuer: "CFA Institute",
      status: "Cleared",
      detail: "Currently a Level II candidate."
    },
    {
      name: "McKinsey Forward Program",
      issuer: "McKinsey & Company",
      status: "Completed",
      detail: "" // add what you took from the programme
    }
  ],

  /* ---------- Projects & research ----------
     Every project opens a detail sheet. Fill in what you can; empty fields
     are hidden on the live site (and shown as "to add" in draft mode).    */
  projects: [
    {
      id: "equity-research",
      title: "Equity research on listed companies",
      context: "Yashwi Commodities · 2023",
      objective: "Prepare research reports on publicly listed companies.",
      background:
        "Completed during my equity research internship at Yashwi Commodities Pvt. Ltd. (July–September 2023).",
      methodology: "",
      tools: ["Excel"],
      analysis: "",
      findings: "",
      skills: ["Company analysis", "Financial statements", "Research writing"],
      documents: [] // e.g. [{ label: "Sample report (PDF)", url: "files/report.pdf" }]
    },
    {
      id: "next-project",
      placeholder: true,
      title: "Your next project",
      context: "Add a valuation model, credit memo or research note",
      objective: "",
      background: "",
      methodology: "",
      tools: [],
      analysis: "",
      findings: "",
      skills: [],
      documents: []
    }
  ],

  /* ---------- Skills (no percentages, by design) ---------- */
  skills: [
    { group: "Finance", items: ["Equity research reports", "Business and corporate finance", "Accounting for decision making", "CFA Level I body of knowledge"] },
    { group: "Business management", items: ["Supplier and client negotiation", "Procurement and PO review", "Sales performance tracking", "Operations management"] },
    { group: "Research & communication", items: ["Company research", "Company one-pagers (CompViews)","Report and article writing", "Business communication", "Corporate outreach", "Workshop facilitation"] },
    { group: "Tools", items: ["Microsoft Excel"] },
    { group: "Languages", items: ["English", "Hindi"] }
  ],

  /* ---------- Leadership & social impact ---------- */
  impact: [
    {
      org: "RACE — Research and Consultancy Club, IMT Ghaziabad",
      short: "RACE",
      role: "Member",
      dates: "Current",
      length: "Ongoing",
      points: [
        "Prepare and review CompViews — one-page reports on companies that visit campus for recruitment, so students understand what each company does before they apply.",
        "Write articles that are released to the entire batch.",
        "Reach out to companies interested in offering short-term projects to students — successfully onboarded SpringUp Labs, which selected students and is currently working with them on a short-term project."
      ]
    },
    {
      org: "Pather Sathi",
      role: "Volunteer",
      dates: "Mar 2024 – May 2026",
      length: "26 months",
      points: [
        "Conducted skill-development workshops for children.",
        "Provided educational training."
      ]
    }
  ],

  /* ---------- Articles & insights ----------
     Hidden on the site while this list is empty; add an article to show it.
     Add pieces here. `url` can be an external link (LinkedIn, Medium) or
     a page you host. Topics are free text.                                */
  articles: [
    // { title: "Why working capital tells you more than margins", date: "2027-01-10", topic: "Corporate finance", summary: "…", url: "https://…" }
  ],
  articleTopics: ["Financial markets", "Economics", "Corporate finance", "International trade", "Business strategy"],

  /* ---------- Testimonials ----------
     Only add genuine recommendations, with the person’s permission.
     Placeholders are visible in draft mode only.                         */
  testimonials: [
    { placeholder: true, quote: "A genuine recommendation from a manager or colleague will appear here.", name: "Recommender’s name", title: "Designation", org: "Organisation", relation: "Managed Akshat at …", label: "placeholder" },
    { placeholder: true, quote: "Ask a professor, mentor or client for two or three sentences about working with you.", name: "Recommender’s name", title: "Designation", org: "Organisation", relation: "Taught Akshat at …", label: "placeholder" },
    { placeholder: true, quote: "Keep quotes short and specific — one concrete behaviour beats a list of adjectives.", name: "Recommender’s name", title: "Designation", org: "Organisation", relation: "Worked with Akshat on …", label: "placeholder" }
    // { quote: "…", name: "Full name", title: "Designation", org: "Company", relation: "Akshat’s manager", label: "recommended" }
  ],

  finale: {
    statement: "Let’s talk about numbers, markets or the next deal.",
    note: "I’m always happy to hear about internships, live projects and good conversations about finance."
  }
};
