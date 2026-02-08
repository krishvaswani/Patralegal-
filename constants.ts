import { Scale, Briefcase, Gavel, Building2, ScrollText } from 'lucide-react';
import { PracticeGroup, OfficeLocation, ContactInfo } from './types';

export const BRAND_NAME = "PATRA LEGAL LLP";

export const TAGLINES = [
  "From District Courts to the Supreme Court: Unwavering Advocacy.",
  "Strategic Legal Solutions. Pan-India Presence.",
  "Elite Representation. Comprehensive Counsel."
];

export const INTRO_TEXT = "At Patra Legal LLP, we bridge the gap between intricate corporate maneuvering and high-stakes litigation. Our expertise is not confined by jurisdiction; we seamlessly transition from complex transactional advisory in boardrooms to vigorous advocacy in the Supreme Court of India. With a robust Pan-India presence, we safeguard our clients' interests through a unique fusion of deep-rooted legal scholarship and modern, result-oriented strategy. Whether it is a precedent-setting SLP or a high-value acquisition, we deliver excellence without compromise.";

export const CONTACT_INFO: ContactInfo = {
  emails: ["patrasantanu1972@gmail.com", "hitanshpatra04@gmail.com"],
  phones: ["+91 96500 59372", "+91 87004 32355"]
};

export const OFFICES: OfficeLocation[] = [
  {
    id: "central",
    type: "Central",
    name: "Central Delhi Head Office",
    address: ["15 Shankar Market, Block 2", "Connaught Place"],
    city: "New Delhi",
    state: "Delhi",
    pin: "110001"
  },
  {
    id: "north",
    type: "Branch",
    name: "North Delhi Office",
    address: ["NP 71 B, Pitampura"],
    city: "New Delhi",
    state: "Delhi",
    pin: "110034"
  },
  {
    id: "ncr",
    type: "Corporate",
    name: "NCR Corporate Office",
    address: ["1101 Joy Tower, C-20 1/1A", "11th Floor, Coast Guard Golf Ground Road", "C-Block, Phase 2, Industrial Area, Sector 62"],
    city: "Noida",
    state: "Uttar Pradesh",
    pin: "201309"
  }
];

export const PRACTICE_GROUPS: PracticeGroup[] = [
  {
    id: "sc-appellate",
    title: "Supreme Court & Appellate Litigation",
    icon: Scale,
    description: "Apex court representation specializing in constitutional matters and special leave petitions.",
    services: [
      "Supreme Court SLP (Special Leave Petitions)",
      "Supreme Court PIL (Public Interest Litigation)",
      "Transfer Applications in Supreme Court",
      "High Court Writs and Appeals"
    ]
  },
  {
    id: "corporate-commercial",
    title: "Corporate & Commercial",
    icon: Building2,
    description: "End-to-end strategic advisory for businesses, from incorporation to high-value dispute resolution.",
    services: [
      "Transactional Advisory (Takeovers, Acquisitions)",
      "Corporate Matters & Governance",
      "Commercial Suits",
      "Cheque Bounce (NI Act)",
      "Arbitration (Domestic & International)"
    ]
  },
  {
    id: "regulatory-tribunals",
    title: "Regulatory & Specialized Tribunals",
    icon: Gavel,
    description: "Expert handling of matters before specialized quasi-judicial bodies and tribunals.",
    services: [
      "IBC Proceedings (NCLT/NCLAT)",
      "NCDRC (Consumer Disputes)",
      "TDSAT (Telecom Disputes)",
      "CERC & APTEL (Electricity Regulatory)",
      "Competition Law"
    ]
  },
  {
    id: "tax-ipr",
    title: "Taxation & Intellectual Property",
    icon: ScrollText,
    description: "Protecting assets and ensuring compliance through rigorous prosecution and defense.",
    services: [
      "Income Tax Writ & Prosecution",
      "GST Litigation",
      "Intellectual Property Rights (IPR) Prosecution & Litigation"
    ]
  },
  {
    id: "general-litigation",
    title: "General Litigation",
    icon: Briefcase,
    description: "Comprehensive legal support for civil and criminal matters across all jurisdictions.",
    services: [
      "All District Court Matters",
      "Civil Recovery Suits",
      "Criminal Defense",
      "Bail Matters"
    ]
  }
];