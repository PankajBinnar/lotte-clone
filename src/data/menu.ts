export interface MenuCategory {
  title: string;
  linkId: string; // The section id to scroll to
  rows: string[][]; // Supports multi-line sub-links
}

export const MEGA_MENU_DATA: MenuCategory[] = [
  {
    title: "CSV",
    linkId: "csv",
    rows: [
      ["Infants · Toddlers", "Children · Adolescents", "Youth", "A middle aged man", "Etc."]
    ]
  },
  {
    title: "BUSINESS",
    linkId: "business",
    rows: [
      ["Food", "Retail", "Chemical/Construction/Manufacturing", "Tourism/Service/Finance"]
    ]
  },
  {
    title: "ABOUT LOTTE",
    linkId: "about",
    rows: [
      ["Mission", "Vision", "Core Value", "CEO", "Corporate Culture", "History", "CI"],
      ["Statement on Human Rights", "Statement on Environmental Management", "AI Ethics Charter"]
    ]
  },
  {
    title: "ESG",
    linkId: "esg",
    rows: [
      ["Lotte ESG", "Sustainability Report", "ESG evaluation", "ESG News"]
    ]
  },
  {
    title: "COMPLIANCE",
    linkId: "lotte", // Map compliance to the main page or lock it
    rows: [
      ["LOTTE COMPLIANCE", "Compliance Committee", "LOTTE Personnel Code of Conduct"],
      ["Code of Conduct for Partner Companies", "Global Anti-Corruption Guideline", "ISO37301 Compliance Management System"],
      ["Ethical Management"]
    ]
  }
];
