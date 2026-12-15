export const CFP_EVENT = {
  name: "3rd Africa Childcare Forum — Uganda 2027",
  theme: "Financing Africa's Childcare Future",
  venue: "Kampala, Uganda",
  dates: "17–21 May 2027",
  supportEmail: "acf@uthabitiafrica.org",
  feeUsd: 2500,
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
