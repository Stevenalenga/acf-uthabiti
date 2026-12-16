export const CFP_EVENT = {
  name: "3rd Africa Childcare Forum — Uganda 2027",
  theme: "Financing Africa's Childcare Future",
  venue: "Kampala, Uganda",
  dates: "17–21 May 2027",
  supportEmail: "acf@uthabitiafrica.org",
  feeUsd: 2500,
  siteUrl: "https://acf.uthabitiafrica.org",
  abstractSubmitUrl: "https://acf.uthabitiafrica.org/call-for-papers/submit",
  abstractGuidelinesUrl: "https://acf.uthabitiafrica.org/call-for-papers",
  abstractPdfPath: "/documents/ACF-Uganda-2027-Call-for-Papers.pdf",
};

export const CFP_THEME_GROUPS = [
  {
    title: "Public Investment and Sustainable Financing",
    subThemes: [
      "Domestic public investment",
      "Childcare in national development strategies and budgets",
      "Subsidies and affordability",
      "Blended finance",
      "Fiscal strategies",
      "Policy and regulation",
    ],
  },
  {
    title: "Childcare as Economic Infrastructure",
    subThemes: [
      "Economic costs of inadequate childcare",
      "Women's labour force participation",
      "Employer-supported models",
      "Informal-sector workers",
      "Job creation",
      "Economic returns and investment cases",
    ],
  },
  {
    title: "Financing Childcare Enterprises and Service Expansion",
    subThemes: [
      "Credit and investment capital",
      "Grants and catalytic funding",
      "Women-led businesses",
      "Enterprise support",
      "Social enterprise and public-private partnerships",
      "Scaling delivery models",
    ],
  },
  {
    title: "Financing Access and Inclusion",
    subThemes: [
      "Subsidies and vouchers",
      "Low-income households",
      "Community-based and kin-based care",
      "Rural and underserved areas",
      "Disability inclusion",
      "Vulnerable and marginalised populations",
    ],
  },
  {
    title: "Investing in the Childcare Workforce",
    subThemes: [
      "Training and certification",
      "Recognition of prior learning",
      "Professional pathways",
      "Retention and working conditions",
      "Partnerships with training institutions and employers",
    ],
  },
  {
    title: "Child Health, Nutrition and Wellbeing through Childcare",
    subThemes: [
      "Child health and early development",
      "Early identification of delays and disabilities",
      "Nutrition-sensitive models",
      "Caregiver wellbeing",
      "Links to health systems",
      "Joint financing by childcare and health funders",
    ],
  },
  {
    title: "Quality, Safeguarding and System Strengthening",
    subThemes: [
      "Standards, registration and licensing",
      "Safeguarding and child protection",
      "Quality assurance",
      "Data systems",
      "Monitoring and accountability",
    ],
  },
  {
    title: "Evidence, Learning and Investment Mobilisation",
    subThemes: [
      "Economic analyses",
      "Research on access, quality and outcomes",
      "Financing models and lessons",
      "Cost-benefit and impact measurement",
      "Investment pipelines and bankable proposals",
    ],
  },
];

export const CFP_THEMES = CFP_THEME_GROUPS.map((group) => group.title);

export const CFP_FOCUS_AREAS = [
  {
    id: "twoGenerations",
    label: "Special focus: Two Generations",
    text: "Childcare integrated with education, TVET, livelihoods, entrepreneurship, health and social protection for adolescent and young mothers and their children",
  },
  {
    id: "indigenousCare",
    label: "Cross-cutting: Indigenous and community care systems",
    text: "African and global indigenous childcare practices; financing, strengthening and recognising them within formal systems",
  },
];

export const CFP_STAKEHOLDERS = [
  "Government",
  "Development partner",
  "Financial institution / investor",
  "Philanthropy / foundation",
  "Employer / private sector",
  "Childcare provider / social enterprise",
  "Research institution",
  "Civil society / women's rights organisation",
  "Health, nutrition or ECD organisation",
  "Youth or community group",
  "Other",
];

export const CFP_FORMATS = [
  "Plenary",
  "Partner-Led Session",
  "Capacity Building Session",
];

export const CFP_DURATIONS = ["90 minutes", "120 minutes"];

export const CFP_TIMINGS = [
  "During the Forum (17–21 May 2027)",
  "Pre-event (16 May 2027)",
  "Post-event",
];

export const CFP_LANGUAGES = ["English", "French"];

export const CFP_AUTHOR_ROLES = [
  "Contact person",
  "Co-organiser",
  "Speaker",
  "Facilitator",
  "Moderator",
];

export const CFP_CONFIRMATION = ["Confirmed", "To be confirmed"];

export const CFP_GENDERS = [
  "Woman",
  "Man",
  "Non-binary / another identity",
  "Prefer not to say",
];

export const CFP_MIN_WORDS = 80;
export const CFP_MAX_WORDS = 300;
export const CFP_MAX_FILE_BYTES = 8 * 1024 * 1024;

export function wordCount(text) {
  return String(text || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

export function subThemesFor(theme) {
  const group = CFP_THEME_GROUPS.find((item) => item.title === theme);
  return group?.subThemes || [];
}

export function isAllowedTheme(theme) {
  return CFP_THEMES.includes(String(theme || "").trim());
}

export function isAllowedSubTheme(theme, subTheme) {
  return subThemesFor(theme).includes(String(subTheme || "").trim());
}

export function isAllowedStakeholder(value) {
  return CFP_STAKEHOLDERS.includes(String(value || "").trim());
}

export function isAllowedFormat(value) {
  return CFP_FORMATS.includes(String(value || "").trim());
}

export const CFP_ABSTRACT_THEME_GROUPS = [
  {
    title: "Sustainable Public Budgeting and Fiscal Policy",
    subThemes: [
      "Domestic tax allocations",
      "Integrating childcare into national development plans, MTEFs, and budget lines",
      "Targeted public subsidies and voucher mechanisms",
      "Blended public-development finance",
      "Joint inter-ministerial budgeting and fiscal strategies",
    ],
  },
  {
    title: "Childcare as Economic Infrastructure and Male Engagement",
    subThemes: [
      "Macroeconomic productivity drag of inadequate care",
      "Female labour force participation",
      "Employer-supported and corporate care models",
      "Informal sector market and smallholder care",
      "Men and fathers as childcare champions",
      "Shared household caregiving and male engagement in financing",
    ],
  },
  {
    title: "Financing Childcare Enterprises and Provider Scalability",
    subThemes: [
      "Credit lines, micro-loans, and catalytic capital for micro-providers",
      "Investment financing for women-led care businesses",
      "Enterprise incubator support and financial management training",
      "Social enterprise, social franchise, and PPP delivery models",
    ],
  },
  {
    title: "Financing Access, Equity and Inclusion",
    subThemes: [
      "Sliding-scale fee subsidies and voucher top-ups",
      "Community-based, kin-based, and mobile care for rural households",
      "Targeted funding for disability-inclusive childcare",
      "Care models for refugee, displaced, and humanitarian-affected populations",
    ],
  },
  {
    title: "Workforce Professionalization and Decent Work",
    subThemes: [
      "Caregiver training, accredited certification, and Recognition of Prior Learning",
      "Career progression pathways",
      "Minimum wage standards, occupational safety, and social security",
      "Partnerships with TVET institutions, universities, and trade unions",
    ],
  },
  {
    title: "Health, Nutrition and Human Capital Synergies",
    subThemes: [
      "Integrated early childhood development (0–47 months, first 1,000 days)",
      "Nutrition-sensitive feeding programmes using local produce",
      "Linkages with immunizations and developmental delay screening",
      "Maternal and caregiver mental health",
      "Cost-benefit evidence of integrated health-care delivery",
    ],
  },
  {
    title: "Quality Assurance, Safeguarding and System Standards",
    subThemes: [
      "Streamlined facility licensing and registration frameworks",
      "Child protection guidelines and mandatory background screening",
      "Physical facility standards, clean water, and sanitation",
      "Digital data platforms for enrollment, quality, and child health",
    ],
  },
  {
    title: "Academic Evidence, Innovative Financing and Deal Pipelines",
    subThemes: [
      "Academic research on hybrid and public-private financing models",
      "Economic return and fiscal multiplier modeling",
      "Comparative cost-effectiveness across delivery models",
      "Bankable deal prospectuses and enterprise investment pipelines",
    ],
  },
];

export const CFP_ABSTRACT_THEMES = CFP_ABSTRACT_THEME_GROUPS.map((group) => group.title);

export const CFP_ABSTRACT_TYPES = [
  "Research Paper (Oral)",
  "Practice and Case Study (Oral)",
  "Poster Presentation",
  "Panel / Pre-Organised Session",
  "Investment Showcase",
];

export function abstractSubThemesFor(theme) {
  const group = CFP_ABSTRACT_THEME_GROUPS.find((item) => item.title === theme);
  return group?.subThemes || [];
}

export function isAllowedAbstractTheme(theme) {
  return CFP_ABSTRACT_THEMES.includes(String(theme || "").trim());
}

export function isAllowedAbstractSubTheme(theme, subTheme) {
  return abstractSubThemesFor(theme).includes(String(subTheme || "").trim());
}

export function isAllowedAbstractType(value) {
  return CFP_ABSTRACT_TYPES.includes(String(value || "").trim());
}
