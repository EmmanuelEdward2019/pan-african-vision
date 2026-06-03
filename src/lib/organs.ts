export type Organ = {
  slug: string;
  number: string;
  name: string;
  tagline: string;
  color: "primary" | "gold" | "green" | "orange" | "red";
  functions: string[];
};

export const ORGANS: Organ[] = [
  {
    slug: "consultative-forum",
    number: "01",
    name: "Pan African Women Consultative Forum",
    tagline: "The decision-making arm of the movement.",
    color: "primary",
    functions: [
      "Board of Trustees and Managing Executives",
      "Internal and external auditors",
      "Regional ambassadors and country representatives",
      "Policy, project, and event review",
      "Setting continental strategic direction",
    ],
  },
  {
    slug: "education-foundation",
    number: "02",
    name: "Pan African Women Education Foundation",
    tagline: "Education is the cornerstone of a free Africa.",
    color: "gold",
    functions: [
      "Building and funding schools in remote communities",
      "Advocacy for free and compulsory primary education",
      "Adult education programs for rural women",
      "Scholarships for gifted African children up to university",
    ],
  },
  {
    slug: "health-trust",
    number: "03",
    name: "Pan African Women Health Trust",
    tagline: "Healthy mothers, thriving children, stronger nations.",
    color: "red",
    functions: [
      "Building maternity centers and community pharmacies",
      "Maternal health advocacy and infant mortality reduction",
      "Medical outreaches and preventive health campaigns",
      "Screening, vision and hearing programs",
      "Treatment of VVF victims",
    ],
  },
  {
    slug: "model-homes",
    number: "04",
    name: "Pan African Women Model Homes",
    tagline: "Sanctuary, dignity and care for the most vulnerable.",
    color: "orange",
    functions: [
      "Orphanages and homes for persons with disabilities",
      "Elderly support and rehabilitation centers",
      "War victim resettlement programs",
      "Rehabilitation for street children and drug recovery",
    ],
  },
  {
    slug: "womanhood-mission",
    number: "05",
    name: "Pan African Womanhood Mission",
    tagline: "Defending the rights and dignity of every woman.",
    color: "green",
    functions: [
      "Election observation missions",
      "Anti-domestic violence and anti-FGM advocacy",
      "Anti-child labor and anti-trafficking campaigns",
      "Anti-forced marriage advocacy",
      "Women's representation and human rights promotion",
    ],
  },
  {
    slug: "investment-corporation",
    number: "06",
    name: "Pan African Women Investment Corporation",
    tagline: "Capital, skills and ownership in African women's hands.",
    color: "primary",
    functions: [
      "Women cooperatives and entrepreneurship funding",
      "Youth enterprise support",
      "Skills acquisition centers",
      "PWD empowerment programs",
      "Equity participation in national industries",
    ],
  },
  {
    slug: "trust-fund-bank",
    number: "07",
    name: "Pan African Women Trust Fund / Bank",
    tagline: "A continental development bank by women, for Africa.",
    color: "gold",
    functions: [
      "Fundraising for all PAWP projects",
      "Pan African Women Development Bank",
      "Microfinance support",
      "Women-focused financial inclusion",
    ],
  },
];

export const ORGAN_COLOR: Record<Organ["color"], string> = {
  primary: "var(--primary)",
  gold: "var(--gold)",
  green: "var(--green-pa)",
  orange: "var(--orange-pa)",
  red: "var(--red-pa)",
};
