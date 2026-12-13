import {
  Briefcase,
  Building2,
  Calculator,
  Calendar,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  TrendingUp,
  Award,
  ShieldCheck,
  Clock,
  Users,
  Languages,
  Trophy,
  FileCheck2,
  BookOpenCheck,
  type LucideIcon,
} from "lucide-react";

export const profile = {
  name: "Ayush Anil Gaikwad",
  title: "Senior Accountant",
  tagline:
    "4+ years in accounting, taxation, GST compliance & financial reporting across CA firms and agro-industry enterprises.",
  email: "ayushgaikwad1037@gmail.com",
  phone: "+91 87679 92104",
  phoneHref: "+918767992104",
  whatsappHref:
    "https://wa.me/918767992104?text=" +
    encodeURIComponent("Hello Ayush, I found your portfolio and would like to connect."),
  linkedinUrl: "https://www.linkedin.com/in/ayush-gaikwad-23a616321",
  location: "Bhekari Nagar, Hadapasar, Pune, 412308",
  locationShort: "Pune, Maharashtra",
  dob: "24 August 2003",
  resumeUrl: "/Ayush_Gaikwad_Resume.pdf",
  resumeFilename: "Ayush_Gaikwad_Resume.pdf",
  summary:
    "Detail-oriented and result-driven Accountant with over 4 years of progressive experience in accounting, taxation, GST compliance, and financial reporting across CA firms and agro-industry enterprises. Proficient in Tally Prime, Tally ERP9, and Advanced Excel, with proven expertise in maintaining books of accounts, preparing trial balances, profit & loss statements, and balance sheets. Currently serving as Senior Accountant at Aquamatrix Agro Private Limited, Pune, where I manage daily accounting operations, GST/TDS compliance, and financial reporting for the organisation.",
  initials: "AG",
};

export const stats: { value: number; suffix: string; label: string; icon: LucideIcon }[] = [
  { value: 4, suffix: "+", label: "Years of Experience", icon: Clock },
  { value: 4, suffix: "", label: "Organisations Served", icon: Building2 },
  { value: 0, suffix: "", label: "GST / TDS Penalties", icon: ShieldCheck },
  { value: 3, suffix: "", label: "Languages Known", icon: Languages },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Achievements", href: "#achievements" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const personalStrengths: string[] = [
  "Quick learner with strong analytical ability",
  "Hardworking, sincere, and detail-oriented",
  "Self-motivated with a positive attitude",
  "Strong interpersonal & communication skills",
  "Ability to work under pressure and meet deadlines",
];

export const languages = [
  { name: "English", level: "Professional" },
  { name: "Hindi", level: "Fluent" },
  { name: "Marathi", level: "Native" },
];

export const hobbies = ["Cricket", "Swimming", "Football"];

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  current?: boolean;
  highlights: string[];
}

export const experiences: ExperienceItem[] = [
  {
    role: "Senior Accountant",
    company: "Aquamatrix Agro Private Limited",
    period: "Jan 2026 — Present",
    location: "Pune, Maharashtra",
    current: true,
    highlights: [
      "Manage end-to-end daily accounting operations in Tally Prime, ensuring accurate and timely voucher entries, ledger maintenance, and bank reconciliation across multiple accounts.",
      "Handle GST and TDS compliance independently, including monthly/quarterly return preparation, payment challans, and timely filing to avoid penalties.",
      "Prepare and finalise Trial Balance, Profit & Loss Account, and Balance Sheet on a monthly and annual basis for management review.",
      "Coordinate with vendors, clients, and statutory auditors to resolve queries, reconcile outstanding balances, and ensure smooth closure of books.",
      "Maintain stock, purchase, and sales records in Tally Prime, supporting inventory control and operational decision-making.",
    ],
  },
  {
    role: "Junior Accountant",
    company: "Swami Samarth Agro Biotech LLP",
    period: "Jun 2025 — Dec 2025",
    location: "Pune, Maharashtra",
    highlights: [
      "Managed daily accounting operations in Tally Prime for an agro-biotech enterprise, maintaining accurate books of accounts across multiple heads.",
      "Maintained stock, purchase, and sales records, supporting month-end inventory reconciliation and reporting to management.",
      "Assisted in GST compliance and vendor reconciliation, ensuring timely matching of input credits with purchase registers.",
      "Prepared supporting documentation for audit and tax filings, reducing query turnaround time.",
    ],
  },
  {
    role: "Junior Accountant",
    company: "Shanti Sales",
    period: "Apr 2024 — May 2025",
    location: "Maharashtra",
    highlights: [
      "Handled daily accounting entries and voucher posting in Tally, ensuring proper classification and double-entry accuracy.",
      "Maintained purchase and sales registers, supporting GST return preparation and reconciliation with books.",
      "Reconciled vendor and customer ledgers, identifying and resolving discrepancies in a timely manner.",
      "Assisted in preparation of monthly financial summaries and supported senior accountant in finalisation activities.",
    ],
  },
  {
    role: "Accounts Assistant",
    company: "CA Firm — Nikhil Oswal and Associates",
    period: "Aug 2021 — Feb 2024",
    location: "Maharashtra",
    highlights: [
      "Worked on accounting, taxation, and audit support for multiple clients across trading, services, and manufacturing sectors.",
      "Hands-on experience in Tally ERP9 — voucher entries, ledger maintenance, and finalisation of books for clients.",
      "Assisted in preparation of Income Tax returns, GST compliance (GSTR-1, GSTR-3B), and audit working papers for statutory and tax audits.",
      "Compiled audit reports, reconciled bank and tax accounts, and supported senior CAs in client deliverables with consistent accuracy.",
    ],
  },
];

export interface SkillGroup {
  category: string;
  icon: LucideIcon;
  items: { name: string; level: number }[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: "Accounting Software",
    icon: Calculator,
    items: [
      { name: "Tally Prime", level: 95 },
      { name: "Tally ERP9", level: 95 },
    ],
  },
  {
    category: "Office Tools",
    icon: BookOpenCheck,
    items: [
      { name: "Advanced Excel (VLOOKUP, Pivot, Formulas)", level: 90 },
      { name: "Microsoft Word", level: 85 },
    ],
  },
];

export const coreCompetencies: { name: string; icon: LucideIcon }[] = [
  { name: "Accounting & Bookkeeping", icon: Calculator },
  { name: "GST Compliance & Returns", icon: FileCheck2 },
  { name: "TDS Compliance & Payment", icon: ShieldCheck },
  { name: "Income Tax Returns", icon: FileCheck2 },
  { name: "Audit Support", icon: Briefcase },
  { name: "Financial Reporting", icon: TrendingUp },
  { name: "Trial Balance Preparation", icon: Calculator },
  { name: "Vendor & Client Reconciliation", icon: Users },
  { name: "Stock, Purchase & Sales Records", icon: Building2 },
  { name: "Bank Reconciliation", icon: FileCheck2 },
];

export interface Achievement {
  title: string;
  description: string;
  icon: LucideIcon;
}

export const achievements: Achievement[] = [
  {
    title: "Zero-Penalty Compliance Record",
    description:
      "Successfully managed end-to-end GST and TDS compliance for multiple clients during tenure at the CA Firm, ensuring on-time filing and a zero-penalty track record throughout.",
    icon: ShieldCheck,
  },
  {
    title: "Annual Finalisation Ownership",
    description:
      "Prepared and finalised the annual Trial Balance, Profit & Loss Account, and Balance Sheet for an agro-trading enterprise, directly supporting management decision-making and statutory closure.",
    icon: Trophy,
  },
  {
    title: "Streamlined Month-End Closing",
    description:
      "Streamlined daily accounting operations in Tally Prime, contributing to faster month-end closing and more accurate, audit-ready financial reporting.",
    icon: TrendingUp,
  },
  {
    title: "Clean Audit Outcomes",
    description:
      "Maintained accurate stock, purchase, and sales records supporting business growth and clean audit outcomes across multiple organisations.",
    icon: FileCheck2,
  },
  {
    title: "Strong Stakeholder Coordination",
    description:
      "Built strong vendor and client relationships while effectively coordinating with statutory auditors for timely closure of books and resolution of queries.",
    icon: Users,
  },
  {
    title: "Trusted CA Firm Contributor",
    description:
      "Supported senior Chartered Accountants across trading, services, and manufacturing clients, delivering audit working papers, GST returns (GSTR-1, GSTR-3B), and Income Tax filings with consistent accuracy.",
    icon: Award,
  },
];

export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
  score: string;
}

export const education: EducationItem[] = [
  {
    degree: "Bachelor of Commerce (B.Com)",
    institution: "Shivaji University, Kolhapur",
    year: "2025",
    score: "54.94%",
  },
  {
    degree: "Higher Secondary Certificate (HSC) — Commerce",
    institution: "Kolhapur University",
    year: "2021",
    score: "77.33%",
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "Kolhapur University",
    year: "2019",
    score: "56%",
  },
];

export { GraduationCap, Mail, MapPin, Phone, Calendar, Briefcase };