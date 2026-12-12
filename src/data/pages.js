// SEO metadata + page copy for every static route. Used by <Seo/> at runtime and by scripts/postbuild.mjs.
// Per page: title, desc (meta), keywords, h1 + lead (hero), sections (extra on-page copy), faqs (visible FAQ + FAQPage schema).
import { SERVICES } from "./services.js";

export const STATIC_PAGES = [
  {
    "path": "/",
    "title": "Digital Marketing Agency in Madurai | AK Digital Media",
    "desc": "Looking for a digital marketing agency in Madurai? AK Digital Media helps businesses with SEO, Google Ads, Meta Ads, websites, social media and creative video.",
    "keywords": "digital marketing agency Madurai, digital marketing company Madurai, SEO company Madurai, website development Madurai, social media marketing Madurai, Meta Ads agency Madurai",
    "h1": "Digital Marketing Agency in Madurai That Connects Marketing, Creative & Technology",
    "lead": "AK Digital Media is a Madurai-based digital marketing and creative technology agency helping businesses build a stronger online presence. From website design and SEO to Meta Ads, Google Ads, social media content, video production and custom software, we connect the work around your business goals.",
    "sections": [
      {
        "h": "Digital services designed around business goals",
        "p": "A website, search visibility and advertising work best when they support the same customer journey. We help plan the right combination: build a clear website, make it easier to find, explain your offer through content and bring relevant visitors through campaigns."
      },
      {
        "h": "Digital marketing services in Madurai",
        "p": "Explore website development, SEO and local SEO, Google Ads, Meta Ads, social media marketing, video production, AI video creation, graphic design, drone filming, mobile apps and custom software. Choose a focused service or discuss a connected plan."
      },
      {
        "h": "Why businesses work with AK Digital Media",
        "p": "One coordinated team for marketing, creative production and technology. Clear project scope, communication during delivery, content planned for the intended audience and practical next steps. We discuss goals and deliverables before recommending a solution."
      },
      {
        "h": "Businesses and industries we support",
        "p": "We work with businesses such as real estate and property, education, healthcare, retail, restaurants, hospitality, manufacturing, professional services and startups. The right channel depends on the customer, buying cycle and service area."
      },
      {
        "h": "How we approach enquiries and growth",
        "p": "We begin by understanding your offer, audience, current online presence and enquiry process. We then recommend the pages, creative assets or campaigns that fit. Where tracking is available, we review calls, form submissions and WhatsApp enquiries—not just likes or page views."
      }
    ],
    "faqs": [
      {
        "q": "What services does AK Digital Media provide in Madurai?",
        "a": "AK Digital Media provides website design and development, SEO, local SEO, digital marketing, Google Ads, Meta Ads, social media marketing, video production, AI video creation, graphic design, drone filming, mobile app development and custom software."
      },
      {
        "q": "Where is AK Digital Media located?",
        "a": "AK Digital Media is located at Surya Nagar, Alagar Kovil Main Road, Madurai 625007, Tamil Nadu, India."
      },
      {
        "q": "Does AK Digital Media work with businesses outside Madurai?",
        "a": "The agency is based in Madurai and can discuss suitable projects from other locations. Availability and project scope are confirmed during the initial discussion."
      },
      {
        "q": "How much do digital marketing services cost?",
        "a": "Pricing depends on the services, campaign scope, creative requirements, duration and advertising budget. Share your goals to receive a proposal based on the work required."
      },
      {
        "q": "How can I contact AK Digital Media?",
        "a": "Call or WhatsApp +91 95857 45554, or email akdigitalmedia879@gmail.com to discuss your website, marketing or creative requirements."
      }
    ]
  },
  {
    "path": "/about",
    "title": "About AK Digital Media | Digital Agency in Madurai",
    "desc": "Meet AK Digital Media, a Madurai-based digital marketing, creative media and technology agency. Learn about our services and working approach.",
    "keywords": "AK Digital Media Madurai, digital marketing agency Madurai, about digital marketing company, Madurai web development company, creative marketing agency Madurai, digital advertising services Madurai",
    "h1": "About AK Digital Media – Digital Marketing & Creative Agency in Madurai",
    "lead": "AK Digital Media brings digital marketing, creative production and business technology together for businesses in Madurai. We help organisations plan their online presence, communicate their products and services, and choose practical digital solutions.",
    "sections": [
      {
        "h": "Our approach",
        "p": "We start with the business requirement rather than a fixed package. We learn about your customers, offer, competition, current website and marketing activity. Based on that discussion, we define the work, deliverables and priorities."
      },
      {
        "h": "Marketing, creative and technology under one roof",
        "p": "Our service areas include search engine optimisation, social media marketing, paid advertising, website development, video production, graphic design, AI-assisted video, drone filming, mobile applications and custom business software."
      },
      {
        "h": "How we work with clients",
        "p": "We agree the project scope, collect the information and brand assets needed, prepare the work, share it for review and complete agreed revisions. For ongoing marketing, we discuss reporting and optimisation based on the goals and tracking available."
      },
      {
        "h": "Our location and service area",
        "p": "AK Digital Media is based at Surya Nagar, Alagar Kovil Main Road, Madurai 625007, Tamil Nadu, India. We welcome enquiries from Madurai businesses and can discuss suitable projects from other locations."
      }
    ],
    "faqs": [
      {
        "q": "What is AK Digital Media?",
        "a": "AK Digital Media is a digital marketing, creative media and technology agency based in Madurai."
      },
      {
        "q": "Can I hire AK Digital Media for only one service?",
        "a": "Yes. You can enquire about an individual service such as SEO, website development, video production or social media marketing."
      },
      {
        "q": "How do I request a proposal?",
        "a": "Call or WhatsApp the team with your business name, required service, goals and preferred timeline."
      }
    ]
  },
  {
    "path": "/services",
    "title": "Digital Marketing Services in Madurai | AK Digital Media",
    "desc": "Explore AK Digital Media services in Madurai: SEO, websites, Google and Meta Ads, social media, video production, graphic design and software.",
    "keywords": "digital marketing services Madurai, SEO services Madurai, social media marketing Madurai, Google Ads management Madurai, Meta Ads management Madurai, website development services Madurai",
    "h1": "Digital Marketing, Creative Media & Technology Services in Madurai",
    "lead": "AK Digital Media offers connected digital marketing, creative production and technology services for businesses in Madurai. Start with the service that addresses your immediate business need, then expand when it makes sense.",
    "sections": [
      {
        "h": "Choose a service by your business goal",
        "p": "If customers cannot find you in search, start with SEO and local visibility. If your website is outdated or unclear, consider website design. If you need campaign reach, discuss Google Ads or Meta Ads. If customers need to see your product or service, consider video and graphic content."
      },
      {
        "h": "Search and digital marketing",
        "p": "SEO and local SEO, digital marketing strategy, Google Ads management, Meta Ads campaigns and social media marketing."
      },
      {
        "h": "Website and technology",
        "p": "Business website design, WordPress development, landing pages, e-commerce websites, custom software, CRM and ERP workflows, and mobile app development."
      },
      {
        "h": "Creative production",
        "p": "Corporate and promotional video, product videos, reels, model-based advertising, drone filming, AI-assisted video and graphic design."
      },
      {
        "h": "How to choose the right starting point",
        "p": "Tell us what you sell, who you want to reach, the locations you serve and what a successful enquiry looks like. We can then discuss the service mix and scope."
      }
    ],
    "faqs": [
      {
        "q": "Can I combine SEO, website development and ads?",
        "a": "Yes. A coordinated plan can connect a website, organic search and paid campaigns, provided the scope and budget are agreed."
      },
      {
        "q": "Do you offer individual service packages?",
        "a": "You can enquire about individual services. The proposal depends on requirements and deliverables."
      },
      {
        "q": "How do I get a quote?",
        "a": "Call or WhatsApp +91 95857 45554 or email akdigitalmedia879@gmail.com with your requirements."
      }
    ]
  },
  {
    "path": "/portfolio",
    "title": "Portfolio | Websites, Videos & Creative Work | AK Digital Media",
    "desc": "Explore the types of website, video, advertising and creative projects AK Digital Media works on. Request relevant examples for your business.",
    "keywords": "digital marketing portfolio Madurai, website design portfolio, video production portfolio Madurai, social media marketing projects, graphic design portfolio, business marketing case studies",
    "h1": "AK Digital Media Portfolio – Websites, Videos & Campaign Creative",
    "lead": "This portfolio page is intended to present selected work by AK Digital Media. Add only projects the agency has completed or has permission to display. Each published project should explain the client or industry where permitted, the brief, the work delivered and the outcome that can be substantiated.",
    "sections": [],
    "faqs": [
      {
        "q": "Can I see examples relevant to my industry?",
        "a": "Contact AK Digital Media with your industry and required service to ask about relevant work that can be shared."
      },
      {
        "q": "Do portfolio projects include performance results?",
        "a": "Performance results should only be published when they are verified and approved for public use."
      },
      {
        "q": "Can I request a similar project?",
        "a": "Share your brief and references. The team can discuss a suitable scope; each project is planned around its own requirements."
      }
    ]
  },
  {
    "path": "/industries",
    "title": "Industries We Support | Digital Marketing Solutions in Madurai",
    "desc": "Explore digital marketing, website and creative solutions for real estate, education, healthcare, retail, hospitality and other businesses in Madurai.",
    "keywords": "digital marketing for businesses Madurai, real estate digital marketing Madurai, healthcare digital marketing Madurai, education marketing agency Madurai, small business marketing Madurai, industry specific marketing solutions",
    "h1": "Digital Marketing & Creative Solutions for Different Industries",
    "lead": "Different industries have different customers, buying cycles and trust requirements. AK Digital Media adapts website, marketing and creative recommendations to the business model and audience rather than using one generic campaign for everyone.",
    "sections": [
      {
        "h": "Real estate and property",
        "p": "Property businesses may need project websites, location information, enquiry forms, approved visuals, site videos and lead follow-up. Advertising and claims should accurately reflect project status and approvals."
      },
      {
        "h": "Education and training",
        "p": "Institutions and training providers may need course pages, admission information, student-focused content, enquiry campaigns and clear details about eligibility, fees and outcomes."
      },
      {
        "h": "Healthcare and wellness",
        "p": "Healthcare websites should present accurate service information, practitioner credentials and contact details. Marketing content must be responsible and comply with applicable advertising and privacy rules."
      },
      {
        "h": "Retail, restaurants and hospitality",
        "p": "Product catalogues, offers, menus, location information, social content, promotional videos and campaign landing pages can help customers evaluate local businesses."
      },
      {
        "h": "Manufacturing, B2B and professional services",
        "p": "B2B organisations may benefit from clear capability pages, product or process videos, lead forms, case studies and search content that answers technical buyer questions."
      },
      {
        "h": "Startups and small businesses",
        "p": "Early-stage businesses often need a clear website, consistent brand identity, basic analytics and a focused channel plan before expanding activity."
      }
    ],
    "faqs": [
      {
        "q": "Do you offer industry-specific digital marketing?",
        "a": "We discuss the audience, service and buying process for each business before recommending a suitable marketing and content scope."
      },
      {
        "q": "Can you create a website for a real estate business?",
        "a": "Property websites and project landing pages can be discussed, with content and claims supplied or approved by the business."
      },
      {
        "q": "Can small businesses start with one service?",
        "a": "Yes. A focused website, local SEO or campaign creative may be a practical starting point depending on the business need."
      }
    ]
  },
  {
    "path": "/process",
    "title": "Our Project Process | AK Digital Media, Madurai",
    "desc": "See how AK Digital Media plans website, SEO, advertising and creative projects: discovery, scope, production, review and optimisation.",
    "keywords": "digital marketing process Madurai, website development process, SEO strategy process, digital marketing project workflow, business marketing consultation, website design process Madurai",
    "h1": "A Clear Process for Digital Marketing, Website & Creative Projects",
    "lead": "A defined process helps both sides understand the goal, deliverables, responsibilities and next steps. The exact workflow depends on whether the project is a website, marketing campaign, video production or software build.",
    "sections": [
      {
        "h": "1. Understand the business and audience",
        "p": "We discuss your products or services, customers, locations, current marketing, goals, timeline and constraints. Share any existing website, logo, brand guide or campaign information."
      },
      {
        "h": "2. Confirm scope and plan",
        "p": "We outline the proposed work, deliverables, milestones, required inputs, review stages and commercial terms. Any advertising budget, third-party costs or ongoing support should be identified separately."
      },
      {
        "h": "3. Create, build or launch",
        "p": "Depending on the project, the team prepares the website, content, creative assets, software or campaign setup. You review the work at agreed stages and provide consolidated feedback."
      },
      {
        "h": "4. Review and improve",
        "p": "After delivery or launch, we review the agreed outputs. For ongoing campaigns, use available analytics and enquiry data to identify what should be adjusted. Further work is planned according to the agreed scope."
      }
    ],
    "faqs": [
      {
        "q": "What should I prepare before the first meeting?",
        "a": "Prepare your business goals, target customers, required services, timeline, budget range and any existing brand or website materials."
      },
      {
        "q": "Can I request revisions?",
        "a": "Revision rounds and approval stages should be agreed in the project scope before work begins."
      },
      {
        "q": "Will I receive reports?",
        "a": "Reporting arrangements depend on the service. For ongoing digital campaigns, the proposal should specify metrics, frequency and reporting format."
      }
    ]
  },
  {
    "path": "/contact",
    "title": "Contact AK Digital Media | Digital Marketing Agency in Madurai",
    "desc": "Contact AK Digital Media in Madurai for SEO, websites, digital marketing, Meta Ads, Google Ads, video production and creative services.",
    "keywords": "contact digital marketing agency Madurai, AK Digital Media contact, digital marketing company Madurai contact, SEO agency Madurai contact, website development Madurai contact, Meta Ads agency Madurai contact",
    "h1": "Contact AK Digital Media – Madurai",
    "lead": "Tell us about your business and the service you need. Contact AK Digital Media to discuss website development, SEO, digital marketing, paid ads, social media, video production, graphic design or software requirements.",
    "sections": [
      {
        "h": "Call or WhatsApp",
        "p": "Phone: +91 95857 45554. Use WhatsApp to share your business name, required service, goal and preferred timeline."
      },
      {
        "h": "Email",
        "p": "Email: akdigitalmedia879@gmail.com. Include your website link, service requirement and any useful reference materials."
      },
      {
        "h": "Visit our Madurai location",
        "p": "Address: Surya Nagar, Alagar Kovil Main Road, Madurai 625007, Tamil Nadu, India. Please confirm an appointment before visiting."
      },
      {
        "h": "What to include in your enquiry",
        "p": "A short description of your business, target customers, the service you need, your preferred timeline and any existing website or social profile will help us understand your requirement."
      }
    ],
    "faqs": [
      {
        "q": "How can I contact AK Digital Media?",
        "a": "Call or WhatsApp +91 95857 45554 or email akdigitalmedia879@gmail.com."
      },
      {
        "q": "Where is your office located?",
        "a": "Surya Nagar, Alagar Kovil Main Road, Madurai 625007, Tamil Nadu, India."
      },
      {
        "q": "Can I request a quote online?",
        "a": "Yes. Send your business details and project requirements by email or WhatsApp to begin a discussion."
      }
    ]
  },
  {
    "path": "/privacy",
    "title": "Privacy Policy | AK Digital Media",
    "desc": "Read how AK Digital Media handles information shared through enquiries and website communications.",
    "keywords": "AK Digital Media privacy policy, website privacy policy, personal information privacy, data protection policy, contact form data privacy, website user privacy",
    "h1": "Privacy Policy",
    "lead": "This page explains the basic privacy approach for information you choose to share with AK Digital Media through calls, email, WhatsApp or website enquiries.",
    "sections": [],
    "faqs": [],
    "sitemap": false
  }
];

export const serviceUrl = (slug) => `/${slug}`;

export const ALL_PAGES = [
  ...STATIC_PAGES,
  ...SERVICES.map((s) => ({ path: serviceUrl(s.slug), title: s.title, desc: s.desc, keywords: s.keywords })),
];

export const NOT_FOUND = { title: "Page Not Found | AK Digital Media", desc: "Page not found.", noindex: true };
export const pageFor = (path) => ALL_PAGES.find((p) => p.path === path);
