/**
 * Geniebag website copy, taken word for word from
 * Docs/Geniebag_Website_Content_and_Design_Guide.pdf (Part A, sections 01-14).
 *
 * Edit the wording here, then run `npm run build` to regenerate the pages.
 * Plain text only: the page builder escapes &, <, > for you.
 */

const brand = {
  name: "Geniebag HR & Outsourcing Solutions",
  short: "Geniebag",
  tagline: "People. Processes. Performance.",
  address:
    "304, Aniket Complex, Above Metro Showroom, Opposite Jain Derasar, Girish Coldrink Cross Road, C.G. Road, Ahmedabad – 380009, Gujarat, India.",
  addressShort: "304, Aniket Complex, C.G. Road, Ahmedabad – 380009, Gujarat, India",
  phone: "+91 98250 22616",
  email: "hr@geniebag.com",
  website: "www.geniebaghr.com", // TO CONFIRM with management: geniebaghr.com vs geniebag.com
};

/* ------------------------------------------------------------------ */
/* 01 / HOME                                                           */
/* ------------------------------------------------------------------ */
const home = {
  title: "Geniebag | Recruitment, HR Consulting & Outsourcing Solutions",
  description:
    "Geniebag provides recruitment, international manpower, HR outsourcing, payroll, HR audit and business process outsourcing solutions across India and global markets.",
  h1: "Building Teams. Empowering Businesses. Enabling Growth.",
  sub: "Your trusted partner for recruitment, HR consulting & outsourcing solutions.",
  intro: [
    "At Geniebag HR & Outsourcing Solutions, we believe that the right people, efficient processes and strong organisational practices form the foundation of every successful business. With over 18 years of industry experience, we deliver integrated workforce and HR solutions to organisations across India and international markets.",
    "From identifying exceptional talent and building dedicated outsourced teams to managing payroll, strengthening HR compliance and improving organisational effectiveness, we help businesses operate efficiently, scale confidently and achieve sustainable growth.",
  ],
  // TEMPORARY placeholder photo (not a Geniebag photo). Replace with a real Geniebag photo,
  // or set file to "" to hide it. Files: assets/img/photos/ (960 x 720 WebP).
  heroImage: { file: "temp-home-team-meeting.webp", alt: "Professionals in a team meeting around a conference table", temporary: true },
  ctaPrimary: "Explore Our Services",
  ctaSecondary: "Partner With Us",
  statsTitle: "Our Experience. Your Advantage.",
  // Confirmed by management (4 Dec 2026).
  stats: [
    { value: "18+ years", label: "Industry experience" },
    { value: "100+", label: "Clients across India and global markets" },
    { value: "10,000+", label: "Candidate database" },
    { value: "1,000+", label: "Successful placements" },
    { value: "Less than 2%", label: "Replacement rate" },
  ],
  solutionsTitle: "Comprehensive Solutions. One Trusted Partner.",
  solutionsText:
    "We bring recruitment expertise, workforce management, outsourcing capabilities, HR governance and technology-enabled solutions under one roof. Whether you are a growing enterprise, an established corporate organisation or an international business looking to expand, our solutions are designed around your unique business objectives.",
};

/* ------------------------------------------------------------------ */
/* 02 / ABOUT US                                                       */
/* ------------------------------------------------------------------ */
const about = {
  title: "About Us | Geniebag HR & Outsourcing Solutions",
  description:
    "Geniebag HR & Outsourcing Solutions is an integrated HR consulting and business outsourcing company in Ahmedabad, India, with over 18 years of experience.",
  h1: "Beyond Recruitment. Beyond Conventional HR.",
  intro: [
    "Geniebag HR & Outsourcing Solutions is an integrated human resource consulting and business outsourcing company headquartered in Ahmedabad, India, serving organisations across diverse industries and geographies.",
    "With over 18 years of experience, we have developed a deep understanding of workforce challenges, evolving business requirements and effective people management. Our expertise extends across domestic and international recruitment, workforce outsourcing, payroll management, HR compliance, organisational advisory and employee lifecycle management.",
    "We work as an extension of our clients’ organisations, understanding their business objectives, culture and operational requirements to deliver customised, practical and result-oriented solutions.",
  ],
  // TEMPORARY placeholder photo (not a Geniebag photo). Replace with a real Geniebag photo,
  // or set file to "" to hide it. Files: assets/img/photos/ (960 x 720 WebP).
  heroImage: { file: "temp-about-colleagues.webp", alt: "Two colleagues reviewing a document together in an office", temporary: true },
  mission:
    "To simplify workforce management and enable business growth through reliable, innovative and customised HR and outsourcing solutions, driven by transparency, accountability and a people-first approach.",
  vision:
    "To become a globally recognised and trusted partner in human resource management, business outsourcing and organisational transformation, creating sustainable value for businesses and professionals alike.",
  values: [
    { title: "Integrity", text: "Ethical and transparent practices", icon: "fa-scale-balanced" },
    { title: "Accountability", text: "Ownership of commitments", icon: "fa-clipboard-check" },
    { title: "Excellence", text: "High service standards", icon: "fa-award" },
    { title: "Confidentiality", text: "Protection of sensitive information", icon: "fa-lock" },
    { title: "Agility", text: "Adapting to evolving needs", icon: "fa-arrows-rotate" },
    { title: "Partnership", text: "Long-term mutual trust", icon: "fa-people-group" },
  ],
};

/* ------------------------------------------------------------------ */
/* 03-10 / SERVICE PAGES                                               */
/* Each section is one of:                                             */
/*   { type: "list",  title, items }        bullet / chip list         */
/*   { type: "steps", title, items }        numbered steps             */
/*   { type: "cards", title?, items:[{title,text}] }                   */
/*   { type: "text",  title, paragraphs }                              */
/* ------------------------------------------------------------------ */
const services = [
  {
    slug: "recruitment-staffing",
    heroLine: "Building Teams. Empowering Businesses.", // PDF section 17 banner copy
    industries: ["Healthcare & Hospitals","Pharmaceuticals & Life Sciences","Manufacturing & Engineering","Banking, Financial Services & Insurance","Information Technology & Software","Retail, FMCG & Consumer Products"], // Related industries (approved Part B mapping)
    nav: "Recruitment & Staffing",
    card: "Recruitment",
    icon: "fa-user-tie",
    title: "Recruitment & Staffing Solutions",
    tagline: "The Right Talent. The Right Fit. The Right Time.",
    description:
      "Permanent, leadership, technical and volume recruitment across India, backed by a structured methodology and extensive talent networks.",
    intro: [
      "Finding the right talent is not simply about filling a vacancy. It is about identifying individuals who contribute to your organisation’s performance, culture and long-term growth. Our structured recruitment methodology combines industry knowledge, extensive talent networks and comprehensive candidate evaluation to deliver quality hiring solutions across India.",
    ],
    sections: [
      {
        type: "list",
        title: "Our Recruitment Services",
        items: [
          "Permanent recruitment",
          "Middle and senior management hiring",
          "Executive search and leadership hiring",
          "CXO and strategic leadership recruitment",
          "Technical and specialist recruitment",
          "Bulk and volume hiring",
          "Project-based recruitment",
          "White-collar staffing",
          "Confidential hiring assignments",
          "Recruitment Process Outsourcing (RPO)",
        ],
      },
      {
        type: "steps",
        title: "Our Recruitment Methodology",
        items: [
          "Understanding business and role requirements",
          "Targeted talent mapping and sourcing",
          "Candidate screening and competency evaluation",
          "Interview coordination and assessment",
          "Reference and background verification, as agreed",
          "Compensation negotiation and offer management",
          "Joining coordination and post-placement follow-up",
        ],
      },
    ],
    closing:
      "Our objective is not merely to close positions, but to build high-performing teams that create lasting business value.",
    banner: "Build your next winning team with Geniebag.",
  },
  {
    slug: "international-recruitment",
    heroLine: "Global Reach. Exceptional Talent.", // PDF section 17 banner copy
    industries: ["Healthcare & Hospitals","Manufacturing & Engineering","Construction, Infrastructure & Real Estate","Mining, Energy & Industrial Projects","Banking, Financial Services & Insurance"], // Related industries (approved Part B mapping)
    nav: "International Manpower & Recruitment",
    card: "International",
    icon: "fa-earth-asia",
    title: "International Manpower & Recruitment Solutions",
    tagline: "Connecting Global Businesses with Exceptional Talent.",
    description:
      "Structured international recruitment connecting global employers with India’s skilled talent, across Africa, the Middle East, Asia and South America.",
    intro: [
      "Geniebag enables international organisations to access India’s diverse and skilled talent pool through structured, reliable and customised recruitment solutions. With experience across Africa, the Middle East, South Asia, Southeast Asia and South America, we understand the complexities of international hiring, cross-cultural integration and workforce mobilisation.",
    ],
    sections: [
      {
        type: "list",
        title: "Our International Recruitment Services",
        items: [
          "Executive and leadership recruitment",
          "Engineering and technical professionals",
          "Healthcare professionals and nursing staff",
          "Manufacturing and production personnel",
          "Construction and infrastructure professionals",
          "Finance and commercial professionals",
          "Skilled and semi-skilled manpower",
          "Project-based workforce recruitment",
          "International bulk recruitment",
        ],
      },
      {
        type: "text",
        title: "End-to-End Recruitment Coordination",
        paragraphs: [
          "We support international employers through candidate identification, technical screening, interview coordination, compensation discussions, documentation and deployment coordination, subject to applicable requirements.",
        ],
      },
    ],
    closing:
      "Our focus is on delivering dependable talent aligned with your business requirements, operational environment and long-term objectives.",
    banner: "Global Reach. Local Expertise. Reliable Talent.",
  },
  {
    slug: "business-process-outsourcing",
    heroLine: "Outsource Smarter. Grow Faster.", // PDF section 17 banner copy
    industries: ["Banking, Financial Services & Insurance","Information Technology & Software","Retail, FMCG & Consumer Products","Travel & Hospitality","Automobile & Automotive"], // Related industries (approved Part B mapping)
    nav: "Business Process Outsourcing (BPO)",
    card: "BPO",
    icon: "fa-headset",
    title: "Business Process Outsourcing (BPO)",
    tagline: "You Focus on Growth. We Manage the Operations.",
    description:
      "Customised outsourcing for sales and lead generation, customer relationship management and business support, for domestic and international businesses.",
    intro: [
      "Geniebag’s Business Process Outsourcing solutions are designed to help organisations improve operational efficiency, optimise costs and scale their business functions without the complexities of building and managing large internal teams. We offer customised, project-specific outsourcing solutions for domestic and international businesses.",
    ],
    sections: [
      {
        type: "groups",
        items: [
          {
            title: "Sales & Lead Generation",
            icon: "fa-chart-line",
            items: [
              "Outbound telesales",
              "Lead generation and qualification",
              "Appointment scheduling",
              "Sales support",
              "Customer acquisition campaigns",
              "Follow-up and conversion support",
            ],
          },
          {
            title: "Customer Relationship Management",
            icon: "fa-comments",
            items: [
              "Inbound and outbound customer support",
              "Customer relationship services",
              "Customer retention and engagement",
              "Feedback and satisfaction surveys",
              "After-sales support",
              "Customer query management",
            ],
          },
          {
            title: "Business Support Services",
            icon: "fa-folder-open",
            items: [
              "Back-office operations",
              "Data entry and processing",
              "Documentation management",
              "Administrative support",
              "Process coordination",
              "Dedicated virtual teams",
            ],
          },
        ],
      },
      {
        type: "list",
        title: "Our Engagement Models",
        items: [
          "Dedicated resource model",
          "Project-based outsourcing",
          "Managed team model",
          "Customised process outsourcing",
          "Offshore support teams",
        ],
      },
      {
        type: "text",
        title: "Why Outsource with Geniebag?",
        paragraphs: [
          "Our approach focuses on dedicated teams, defined performance parameters, structured reporting, operational accountability and scalable delivery models. We align our people, processes and performance objectives with your business goals.",
        ],
      },
    ],
    banner: "Reduce Operational Complexity. Scale with Confidence.",
  },
  {
    slug: "hr-outsourcing-payroll",
    industries: ["Manufacturing & Engineering","Healthcare & Hospitals","Retail, FMCG & Consumer Products","Information Technology & Software","Construction, Infrastructure & Real Estate"], // Related industries (approved Part B mapping)
    nav: "HR Outsourcing & Payroll",
    card: "HR & Payroll",
    icon: "fa-file-invoice-dollar",
    title: "HR Outsourcing & Payroll Management",
    tagline: "Simplifying HR. Strengthening Your Business.",
    description:
      "HR outsourcing and payroll management, including onboarding, attendance, PF, ESIC, Professional Tax and TDS, so you can focus on your core business.",
    intro: [
      "Managing human resources involves more than recruitment and payroll. It requires structured processes, accurate documentation, employee engagement and consistent compliance management. Geniebag provides customised HR outsourcing solutions that allow organisations to focus on their core business while we support their day-to-day HR operations.",
    ],
    sections: [
      {
        type: "list",
        title: "Our HR Outsourcing Services",
        items: [
          "End-to-end HR operations",
          "Employee onboarding and documentation",
          "Attendance and leave management",
          "Employee database management",
          "Performance management support",
          "Employee engagement",
          "HR policy administration",
          "Grievance management support",
          "Exit management and full & final settlement",
          "Employee lifecycle management",
        ],
      },
      {
        type: "list",
        title: "Payroll Management Services",
        items: [
          "Monthly salary processing",
          "Salary structure administration",
          "Attendance and payroll integration",
          "Provident Fund (PF) administration",
          "Employees’ State Insurance (ESIC) administration",
          "Professional Tax and TDS coordination",
          "Statutory filing and documentation support",
          "Payroll reporting and reconciliation",
        ],
      },
    ],
    closing:
      "Our flexible engagement models are suitable for start-ups, SMEs, manufacturing organisations, corporate businesses and companies looking to streamline their HR functions.",
    banner: "Efficient HR Operations. Greater Business Focus.",
  },
  {
    slug: "hr-compliance-audit",
    heroLine: "Stronger Systems. Greater Confidence.", // PDF section 17 banner copy
    featured: true, // PDF: keep HR Compliance & Audit prominent
    // TEMPORARY placeholder photo (not a Geniebag photo). Replace with a real Geniebag photo,
    // or set file to "" to hide it. Files: assets/img/photos/ (960 x 720 WebP).
    heroImage: { file: "temp-hr-audit-review.webp", alt: "Two colleagues reviewing an HR audit and compliance report", temporary: true },
    industries: ["Manufacturing & Engineering","Healthcare & Hospitals","Pharmaceuticals & Life Sciences","Banking, Financial Services & Insurance","Retail, FMCG & Consumer Products","Information Technology & Software"], // Related industries (approved Part B mapping)
    nav: "HR Compliance & Audit",
    card: "HR Audit",
    icon: "fa-clipboard-check",
    title: "HR Compliance & Audit Consultancy",
    tagline: "Clarity for Your People. Confidence for Your Business.",
    description:
      "Independent, evidence-based review of HR processes, documentation, statutory readiness and internal controls, with prioritised corrective action.",
    intro: [
      "Strong HR governance is not just about maintaining records or meeting statutory requirements. It is about protecting the organisation, strengthening accountability, supporting employees and building sustainable people practices.",
      "Geniebag provides an independent, structured and evidence-based assessment of HR processes, documentation, statutory readiness and internal controls. We help management identify gaps, understand potential risks and implement practical corrective measures.",
    ],
    sections: [
      {
        type: "cards",
        items: [
          {
            title: "HR Compliance Review",
            text: "Assessment of applicable labour-law requirements, statutory records, registers, notices, filing procedures and compliance documentation.",
          },
          {
            title: "HR Process Audit",
            text: "Evaluation of recruitment, onboarding, attendance, leave, employee transfers, performance processes and exit formalities.",
          },
          {
            title: "HR Policy & Documentation Audit",
            text: "Review of employee handbooks, HR policies, appointment letters, employment documentation, standard operating procedures and implementation consistency.",
          },
          {
            title: "Employee Records Audit",
            text: "Assessment of employee records for completeness, accuracy, confidentiality, accessibility and appropriate retention.",
          },
          {
            title: "Compensation & Benefits Review",
            text: "Evaluation of salary structures, compensation alignment, payroll controls, benefits and supporting documentation.",
          },
          {
            title: "HR Governance & Internal Controls",
            text: "Review of reporting structures, approvals, departmental responsibilities, escalation and accountability.",
          },
          {
            title: "Corrective Action & Implementation Advisory",
            text: "Prioritised recommendations, corrective action plans, responsibility allocation and implementation tracking.",
          },
        ],
      },
      {
        type: "heading",
        title: "From Discovery to Corrective Action",
      },
      {
        type: "steps",
        navy: true, // Navy band: keeps HR Compliance & Audit prominent (PDF section 17)
        title: "Our Audit Methodology",
        items: [
          { title: "Discover", text: "Understand the organisation, workforce and business requirements." },
          { title: "Collect", text: "Obtain relevant records, policies and process information." },
          { title: "Review", text: "Examine evidence, assess processes and identify gaps." },
          { title: "Prioritise", text: "Classify findings by risk, impact and urgency." },
          { title: "Report", text: "Present clear observations and recommendations to management." },
          { title: "Support", text: "Assist with agreed implementation and monitoring." },
        ],
      },
      {
        type: "list",
        title: "What Your Organisation Receives",
        items: [
          "Management executive summary",
          "Compliance and documentation checklist",
          "Detailed audit findings",
          "Risk and priority classification",
          "Corrective action tracker",
          "Process improvement recommendations",
          "Management review and advisory",
          "Implementation roadmap",
        ],
      },
      {
        type: "cards",
        title: "Flexible Engagement Options",
        cta: true,
        items: [
          { title: "Focused HR Health Check", text: "Targeted assessment of specific processes, documentation or concerns." },
          {
            title: "Comprehensive HR Audit",
            text: "Wider assessment of agreed HR functions, statutory readiness, records, policies and controls.",
          },
          {
            title: "Implementation & Advisory Support",
            text: "Assistance in addressing identified gaps and strengthening HR capabilities.",
          },
        ],
      },
    ],
    note:
      "Engagements are confidential, evidence-based and customised to organisational size, industry, workforce and operational requirements. The consultancy supports compliance readiness and organisational improvement; it is not legal compliance certification or a substitute for qualified legal advice.",
    banner: "Identify Risks. Strengthen Systems. Build a Better Organisation.",
    consultationCta: "Request an HR Audit Consultation",
  },
  {
    slug: "organisational-advisory-training",
    industries: ["Manufacturing & Engineering","Healthcare & Hospitals","Banking, Financial Services & Insurance","Information Technology & Software","Retail, FMCG & Consumer Products","Automobile & Automotive"], // Related industries (approved Part B mapping)
    nav: "Organisational Advisory & Training",
    card: "Advisory & Training",
    icon: "fa-sitemap",
    title: "Organisational Advisory & Corporate Training",
    tagline: "Building Organisations That Perform Better.",
    description:
      "Organisational structure, roles, SOPs, KPIs, KRAs, workforce planning and corporate training for structured, performance-oriented organisations.",
    intro: [
      "As businesses grow, their organisational structures, people capabilities and internal processes must evolve with them. Geniebag helps organisations identify operational and people-related challenges, establish clearer responsibilities and develop structured systems that support productivity, accountability and sustainable growth.",
    ],
    sections: [
      {
        type: "list",
        title: "Organisational Advisory Services",
        items: [
          "Organisational structure review",
          "Departmental roles and responsibilities",
          "Job description development",
          "HR policy development",
          "Standard Operating Procedures (SOPs)",
          "Performance management frameworks",
          "Key Performance Indicators (KPIs)",
          "Key Result Areas (KRAs)",
          "Employee competency assessment",
          "Employee satisfaction and engagement assessment",
          "Workforce planning",
          "Leadership and succession planning",
          "HR process improvement",
        ],
      },
      {
        type: "list",
        title: "Corporate Training & Development",
        items: [
          "Leadership development",
          "Communication and interpersonal skills",
          "Professional behaviour and workplace etiquette",
          "Sales and customer relationship training",
          "Team building and collaboration",
          "Employee induction and orientation",
          "Managerial effectiveness",
          "Process and role-based training",
        ],
      },
    ],
    closing:
      "Our objective is to help organisations move from individual-dependent operations towards structured, process-driven and performance-oriented systems.",
    banner: "Stronger People. Stronger Processes. Stronger Organisations.",
  },
  {
    slug: "hr-technology-virtual-hr",
    industries: ["Information Technology & Software","Retail, FMCG & Consumer Products","Healthcare & Hospitals","Manufacturing & Engineering","Banking, Financial Services & Insurance"], // Related industries (approved Part B mapping)
    nav: "HR Technology & Virtual HR",
    card: "HR Technology",
    icon: "fa-laptop-code",
    title: "HR Technology & Virtual HR",
    tagline: "Modern HR Solutions for Modern Businesses.",
    description:
      "Virtual HR departments, HRMS support, digital employee records, payroll technology and HR dashboards for organisations without a full-scale internal HR team.",
    intro: [
      "Technology is transforming the way organisations manage their workforce. Geniebag helps businesses simplify HR operations through technology-enabled processes and flexible virtual HR support. Our solutions are designed for organisations that require professional HR capabilities without necessarily maintaining a full-scale internal HR department.",
    ],
    sections: [
      {
        type: "list",
        title: "Our HR Technology & Virtual HR Solutions",
        items: [
          "Virtual HR department",
          "Remote HR management",
          "HR Management System (HRMS) support",
          "Digital employee records",
          "Attendance and leave management systems",
          "Payroll technology",
          "Recruitment tracking and reporting",
          "Employee lifecycle management",
          "HR dashboards and management reporting",
          "Digital HR process development",
        ],
      },
      {
        type: "list",
        title: "Who Can Benefit?",
        items: [
          "Start-ups and growing businesses",
          "Small and medium enterprises",
          "Multi-location organisations",
          "Businesses without dedicated HR departments",
          "International companies requiring HR support in India",
        ],
      },
    ],
    closing:
      "We combine professional HR expertise with technology-enabled processes to help organisations improve accessibility, consistency and operational efficiency.",
    banner: "Professional HR Expertise. Flexible Delivery. Smarter Operations.",
  },
];

/* ------------------------------------------------------------------ */
/* 11 / INDUSTRIES                                                     */
/* ------------------------------------------------------------------ */
const industries = {
  title: "Industries We Serve | Geniebag HR & Outsourcing Solutions",
  description:
    "Recruitment, HR and outsourcing for healthcare, pharma, manufacturing, BFSI, IT, construction, retail, automotive, hospitality, mining and energy.",
  h1: "Industry Expertise. Customised Solutions.",
  intro:
    "Every industry has its own workforce challenges, operational requirements and business priorities. Our cross-industry experience allows us to deliver relevant, practical solutions aligned with sector-specific needs.",
  items: [
    { title: "Healthcare & Hospitals", text: "Specialist doctors, consultants, nurses, paramedical staff and hospital management.", icon: "fa-hospital" },
    { title: "Pharmaceuticals & Life Sciences", text: "R&D, QA, QC, regulatory affairs, manufacturing, production and commercial functions.", icon: "fa-flask" },
    { title: "Manufacturing & Engineering", text: "Plant leadership, production, maintenance, engineering, supply chain and operations.", icon: "fa-industry" },
    { title: "Banking, Financial Services & Insurance", text: "Banking, NBFC teams, credit, risk, sales, insurance and financial management.", icon: "fa-building-columns" },
    { title: "Information Technology & Software", text: "Software development, technology leadership, project management and technical support.", icon: "fa-code" },
    { title: "Construction, Infrastructure & Real Estate", text: "Project management, civil engineering, construction and commercial teams.", icon: "fa-helmet-safety" },
    { title: "Retail, FMCG & Consumer Products", text: "Sales, marketing, distribution, retail operations and production.", icon: "fa-basket-shopping" },
    { title: "Automobile & Automotive", text: "Dealership management, sales, service operations and technical professionals.", icon: "fa-car" },
    { title: "Travel & Hospitality", text: "Customer relationships, travel operations, hospitality professionals and business support.", icon: "fa-plane" },
    { title: "Mining, Energy & Industrial Projects", text: "Technical specialists, engineering, project leadership and international workforce needs.", icon: "fa-bolt" },
  ],
};

/* ------------------------------------------------------------------ */
/* 12 / GLOBAL PRESENCE                                                */
/* TO CONFIRM with management: current market coverage (PDF Part C).  */
/* ------------------------------------------------------------------ */
const globalPresence = {
  title: "Global Presence | Geniebag HR & Outsourcing Solutions",
  description:
    "Headquartered in Ahmedabad, Geniebag supports recruitment and workforce needs across India, Africa, the Middle East, Asia and other international markets.",
  h1: "Our Reach Is Global. Our Commitment Is Personal.",
  intro:
    "Headquartered in Ahmedabad, India, Geniebag supports workforce and recruitment requirements across domestic and international markets. Our understanding of diverse markets, cultural environments and international workforce requirements enables us to connect organisations with suitable talent across borders.",
  regions: [
    { title: "India", text: "PAN India recruitment and HR solutions across metropolitan, Tier 1, Tier 2 and Tier 3 cities.", icon: "fa-location-dot" },
    {
      title: "Africa",
      countries: ["Nigeria", "Ghana", "Tanzania", "Kenya", "Uganda", "Zambia", "Zimbabwe", "Togo", "Sierra Leone", "Congo"],
      icon: "fa-earth-africa",
    },
    { title: "Middle East", countries: ["United Arab Emirates", "Oman"], icon: "fa-earth-asia" },
    { title: "South Asia & Southeast Asia", countries: ["Bangladesh", "Thailand", "Vietnam"], icon: "fa-earth-asia" },
    { title: "Other International Markets", countries: ["Türkiye", "Argentina", "Guyana"], icon: "fa-earth-americas" },
  ],
  closing:
    "Wherever your business grows, Geniebag helps you identify and build the workforce required to support your ambitions.",
  banner: "Connecting Talent Across Borders. Creating Opportunities.",
};

/* ------------------------------------------------------------------ */
/* 13 / WHY US & CLIENTS                                               */
/* ------------------------------------------------------------------ */
const whyUs = {
  h1: "More Than a Service Provider. Your Business Partner.",
  items: [
    { title: "Experienced Professionals", text: "Over 18 years of experience in recruitment, HR management and workforce solutions.", icon: "fa-user-tie" },
    { title: "Integrated Service Portfolio", text: "Multiple HR, recruitment, outsourcing and advisory solutions through one business partner.", icon: "fa-layer-group" },
    { title: "Extensive Talent Network", text: "Strong internal candidate database and sourcing capabilities.", icon: "fa-users" },
    { title: "Industry-Specific Understanding", text: "Experience across healthcare, pharmaceuticals, engineering, BFSI, IT and more.", icon: "fa-industry" },
    { title: "Customised Engagement Models", text: "Solutions aligned with business size, objectives, requirements and budget.", icon: "fa-sliders" },
    { title: "Quality-Driven Approach", text: "Structured screening, evaluation, documentation and service delivery.", icon: "fa-medal" },
    { title: "Confidentiality & Professionalism", text: "Responsible handling of sensitive business and employee information.", icon: "fa-lock" },
    { title: "Long-Term Partnership", text: "Relationships that extend beyond individual assignments.", icon: "fa-infinity" },
  ],
};

const clients = {
  title: "Our Clients | Geniebag HR & Outsourcing Solutions",
  description:
    "Geniebag has supported 100+ organisations across India and global markets, including hospitals, pharma, manufacturing, financial and technology firms.",
  intro:
    "Over the years, Geniebag has supported more than 100 organisations across India and international markets. Our client portfolio includes corporate organisations, hospitals, pharmaceutical companies, manufacturing enterprises, financial institutions, technology companies and international businesses. Every relationship reflects our commitment to quality and long-term value.",
  // Shown until client logos are approved for use (PDF Part C).
  sectors: [
    "Corporate organisations",
    "Hospitals",
    "Pharmaceutical companies",
    "Manufacturing enterprises",
    "Financial institutions",
    "Technology companies",
    "International businesses",
  ],
  // PDF section 13 suggested, authorised logos (assets/img/clients).
  // Set showLogos to false to show the sector list instead.
  showLogos: true,
  logos: [
    { file: "amazon.webp", name: "Amazon" },
    { file: "indusind-bank.webp", name: "IndusInd Bank" },
    { file: "hdfc-bank.webp", name: "HDFC Bank" },
    { file: "edelweiss.webp", name: "Edelweiss" },
    { file: "chola-ms.webp", name: "Chola MS" },
    { file: "zydus-hospitals.webp", name: "Zydus Hospitals" },
    { file: "cims.webp", name: "CIMS Hospital" },
    { file: "icici-securities.webp", name: "ICICI Securities" },
    { file: "sterling-hospitals.webp", name: "Sterling Hospitals" },
    { file: "responsive-industries.webp", name: "Responsive Industries" },
    { file: "vikram-solar.webp", name: "Vikram Solar" },
    { file: "jagdish-farshan.webp", name: "Jagdish Farshan" },
    { file: "rak-ceramics.webp", name: "RAK Ceramics" },
    { file: "eclinicalworks.webp", name: "eClinicalWorks" },
    // Acute Research: logo file not supplied yet.
  ],
  // More client logos, shown on the Our Clients page only (after the suggested ones above).
  // These were on the previous website. PDF page 19: "Obtain permission for client logos";
  // remove any brand that is not authorised (see pending item P4).
  moreLogos: [
    { file: "aarvi-data.webp", name: "Aarvi Data Analytics" },
    { file: "ashika.webp", name: "Ashika" },
    { file: "bankers-hospital.webp", name: "Bankers Group of Hospitals" },
    { file: "betterect.webp", name: "Betterect" },
    { file: "calcutta-tube.webp", name: "Calcutta Tube" },
    { file: "cnb-developer.webp", name: "CNB Developer" },
    { file: "creative-crazy.webp", name: "Creative Crazy" },
    { file: "crystal-ceramics.webp", name: "Crystal Ceramics" },
    { file: "cfi.webp", name: "Cycling Federation of India" },
    { file: "dangee-dums.webp", name: "Dangee Dums" },
    { file: "dhfl.webp", name: "DHFL" },
    { file: "dj-toyota.webp", name: "DJ Toyota" },
    { file: "emerald-honda.webp", name: "Emerald Honda" },
    { file: "endeavor.webp", name: "Endeavor" },
    { file: "eye-and-u-kenya.webp", name: "Eye & U Kenya" },
    { file: "fincare.webp", name: "Fincare Small Finance Bank" },
    { file: "gallons.webp", name: "Gallons Premium Water" },
    { file: "genext-steels.webp", name: "Genext Steels Limited" },
    { file: "getfive.webp", name: "Getfive Advisors" },
    { file: "gpa.webp", name: "GPA" },
    { file: "halewood.webp", name: "Halewood Laboratories" },
    { file: "hcg.webp", name: "HCG Cancer Care" },
    { file: "hdfc-securities.webp", name: "HDFC Securities" },
    { file: "hge.webp", name: "HGE" },
    { file: "hindustan-project.webp", name: "Hindustan Project" },
    { file: "hkrp.webp", name: "HKRP Innovations LLP" },
    { file: "hof.webp", name: "HOF Furniture & More" },
    { file: "indbest.webp", name: "Indbest Healthcare" },
    { file: "jk-masale.webp", name: "JK Masale" },
    { file: "kunvarji.webp", name: "Kunvarji" },
    { file: "landmark-group.webp", name: "Landmark Group" },
    { file: "lcgc.webp", name: "LCGC" },
    { file: "medilink.webp", name: "Medilink Hospitals" },
    { file: "medkart.webp", name: "Medkart Pharmacy" },
    { file: "motilal-oswal.webp", name: "Motilal Oswal" },
    { file: "mp-world-travel.webp", name: "MP World Travel" },
    { file: "ndth-energy.webp", name: "NDTH Energy" },
    { file: "octanom.webp", name: "Octanom" },
    { file: "property-navigators.webp", name: "Property Navigators LLP" },
    { file: "pyramid.webp", name: "Pyramid Overseas Education" },
    { file: "rio-zim.webp", name: "RioZim" },
    { file: "ronak-group.webp", name: "Ronak Group" },
    { file: "saksham.webp", name: "Saksham" },
    { file: "strategeek.webp", name: "Strategeek" },
    { file: "the-medical-company.webp", name: "The Medical Company" },
    { file: "towa.webp", name: "Towa Pharmaceutical" },
    { file: "toysaga.webp", name: "Toysaga" },
    { file: "tricolour-hospitals.webp", name: "Tricolour Hospitals" },
    { file: "tripstars.webp", name: "Tripstars Holidays" },
    { file: "vishvesh.webp", name: "Vishvesh Glasses" },
    { file: "vms.webp", name: "VMS Engineering + Architecture" },
    { file: "zeus.webp", name: "Zeus" },
  ],
};

/* ------------------------------------------------------------------ */
/* 14 / CAREERS & CONTACT                                              */
/* ------------------------------------------------------------------ */
const careers = {
  title: "Careers | Geniebag HR & Outsourcing Solutions",
  description:
    "Explore domestic and international career opportunities in healthcare, pharma, engineering, banking, IT and leadership. Submit your resume to Geniebag.",
  h1: "Your Next Career Opportunity Starts Here.",
  intro:
    "At Geniebag, we connect talented professionals with meaningful career opportunities across India and international markets. Whether you are an experienced professional seeking a leadership opportunity, a technical specialist looking for your next challenge or an individual exploring international career opportunities, we help you take the next step.",
  // TEMPORARY placeholder photo (not a Geniebag photo). Replace with a real Geniebag photo,
  // or set file to "" to hide it. Files: assets/img/photos/ (960 x 720 WebP).
  heroImage: { file: "temp-careers-meeting.webp", alt: "Two professionals discussing work over a tablet at a desk", temporary: true },
  opportunitiesTitle: "Explore Opportunities",
  opportunities: [
    "Domestic and international recruitment",
    "Healthcare",
    "Pharmaceutical and research",
    "Engineering and manufacturing",
    "Banking and financial services",
    "Information technology",
    "Senior management and leadership",
  ],
  submitLine: "Submit your profile to become part of our professional talent network.",
  ctaOpenings: "Explore Current Openings",
  ctaResume: "Submit Your Resume",
};

const contact = {
  title: "Contact Us | Geniebag HR & Outsourcing Solutions",
  description:
    "Contact Geniebag to recruit talent, outsource business processes, strengthen HR systems or improve organisational performance. Request a consultation.",
  h1: "Let’s Build Something Better Together.",
  intro:
    "Whether you are looking to recruit exceptional talent, outsource business processes, strengthen HR systems or improve organisational performance, connect with us to discuss a customised solution.",
  formTitle: "Business Enquiry Form",
  submit: "Request a Consultation",
};

/* ------------------------------------------------------------------ */
/* PRIVACY NOTICE (PDF page 19: "Add privacy notice and appropriate    */
/* consent for CVs and enquiry forms")                                 */
/* DRAFT written for Geniebag / legal approval (Part C decision 3).    */
/* Not legal advice. Check against India's Digital Personal Data       */
/* Protection Act 2023 before publishing.                              */
/* While `draft` is true, the page shows a visible "Draft" note.       */
/* ------------------------------------------------------------------ */
const privacy = {
  draft: true, // set to false once Geniebag has approved the wording
  title: "Privacy Notice | Geniebag HR & Outsourcing Solutions",
  description:
    "How Geniebag HR & Outsourcing Solutions collects, uses and protects personal data shared through this website, including enquiry forms and CVs.",
  h1: "Privacy Notice",
  sub: "How we collect, use and protect the personal data you share with us through this website.",
  lastUpdated: "4 December 2026",
  // TO CONFIRM by Geniebag before publishing: how long each kind of data is kept.
  retentionEnquiries: "[to be confirmed by Geniebag, e.g. 24 months]",
  retentionCvs: "[to be confirmed by Geniebag, e.g. 24 months]",
  sections: [
    {
      title: "Who we are",
      paragraphs: [
        "This notice explains how Geniebag HR & Outsourcing Solutions (“Geniebag”, “we”, “us”) collects and uses personal data through this website.",
        "Geniebag HR & Outsourcing Solutions, 304, Aniket Complex, Above Metro Showroom, Opposite Jain Derasar, Girish Coldrink Cross Road, C.G. Road, Ahmedabad – 380009, Gujarat, India. Email: hr@geniebag.com. Phone: +91 98250 22616.",
      ],
    },
    {
      title: "What we collect",
      paragraphs: ["When you send a business enquiry through our contact form, we collect:"],
      list: [
        "Name",
        "Company",
        "Designation",
        "Contact number",
        "Business email",
        "Country / location",
        "Service required",
        "Brief requirement (the message you write)",
      ],
      after: [
        "When you email us your resume (CV), we receive the details it contains, such as your work history, education, skills and contact details.",
        "Please do not include sensitive personal details, such as health information or government identity numbers, in an enquiry or CV unless we ask for them.",
        "Our website host also keeps basic technical records when you visit (such as your IP address, browser type and the pages requested) to keep the website secure and working.",
      ],
    },
    {
      title: "Why we use it",
      list: [
        "To reply to your enquiry and discuss the services you are interested in.",
        "To consider you for suitable career opportunities in India and international markets, and to contact you about them.",
        "To keep the website secure and to prevent misuse of our forms.",
      ],
      after: ["We do not use your personal data for advertising, and we do not sell it."],
    },
    {
      title: "Your consent",
      paragraphs: [
        "We use your enquiry details because you agree to this when you tick the consent box on our contact form. We use your CV because you choose to send it to us.",
        "You can withdraw your consent at any time by emailing hr@geniebag.com. We will then stop using your data for that purpose, except where we must keep it by law.",
      ],
    },
    {
      title: "Who receives it",
      list: [
        "The Geniebag team who handle enquiries and recruitment.",
        "Prospective employers, only for roles you are being considered for. We will contact you before sharing your profile with an employer.",
        "Resend, the email service that delivers contact form messages to our inbox.",
        "Vercel, the company that hosts this website.",
      ],
      after: ["These service providers handle data only to provide their service to us."],
    },
    {
      title: "How long we keep it",
      retention: true,
    },
    {
      title: "How we protect it",
      paragraphs: [
        "We treat business and employee information confidentially and take reasonable technical and organisational measures to protect personal data from loss, misuse and unauthorised access. The website uses an encrypted (HTTPS) connection.",
      ],
    },
    {
      title: "Your rights",
      paragraphs: ["You can ask us to:"],
      list: [
        "Tell you what personal data we hold about you and how we use it.",
        "Correct or update your personal data.",
        "Delete your personal data, unless we must keep it by law.",
        "Stop using your data, by withdrawing your consent.",
      ],
      after: [
        "To make a request or raise a concern, email hr@geniebag.com. We will respond as soon as we can. If you are not satisfied with our response, you may contact the Data Protection Board of India.",
      ],
    },
    {
      title: "Cookies",
      paragraphs: [
        "This website does not use cookies for tracking or advertising, and it does not load tracking or analytics tools.",
      ],
    },
    {
      title: "Changes to this notice",
      paragraphs: ["We may update this notice from time to time. The date of the latest version is shown at the top of this page."],
    },
  ],
};

module.exports = { brand, home, about, services, industries, globalPresence, whyUs, clients, careers, contact, privacy };
