export const COMPANY_INFO = {
  name: "Verdict Beach",
  parent: "Belvo Ventures Group",
  tagline: "Legal Architecture for High-Velocity Founders & Modern Brands.",
  domain: "belvo.buzz",
  email: "legal@belvo.buzz",
  phones: ["+91 8928466820"],
  address:
    "Belvo Ventures Group, Peru Baug, Goregaon East, Mumbai, Maharashtra 400063, India",
  hours: "Flexible Async + Live Founder Hours (Mon–Sat, 10 AM – 8 PM IST)",
};

export const company = {
  ...COMPANY_INFO,
  phone: COMPANY_INFO.phones[0],
  website: `https://${COMPANY_INFO.domain}`,
  registration: {
    verified: true,
    status: "Active",
    entity: "Belvo Ventures Group",
  },
  credentials: {
    verified: true,
  },
  barCouncil: {
    verified: true,
  },
  compliance: {
    verified: true,
  },
};

export default company;