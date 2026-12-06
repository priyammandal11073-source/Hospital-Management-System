import {
  Building2,
  CalendarDays,
  ClipboardList,
  CreditCard,
  Eye,
  FileText,
  HeartPulse,
  KeyRound,
  Lock,
  Microscope,
  Pill,
  ReceiptText,
  ScrollText,
  ShieldCheck,
  Siren,
  Stethoscope,
  UserPlus,
  Users,
} from "lucide-react";

/* --------------------------------------------------------------------------
 * Navigation
 * ----------------------------------------------------------------------- */

export const NAV_LINKS = [
  { label: "Home", id: "home" },
  { label: "Features", id: "features" },
  { label: "Departments", id: "departments" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" },
];

/* --------------------------------------------------------------------------
 * Hospital modules — the same nine capabilities the product ships with.
 * `summary` is used by the platform overview rail,
 * `description` by the feature cards.
 * ----------------------------------------------------------------------- */

export const FEATURES = [
  {
    id: "patients",
    title: "Patient Management",
    icon: Users,
    summary: "Register once, open one shared record from every department.",
    description:
      "Front-desk registration, a searchable facility-wide directory and deep links into admissions, documents and care history — a single patient identity that follows the person through every portal.",
    meta: "Patient registry · Directory · Record access",
  },
  {
    id: "staff",
    title: "Doctor & Staff Management",
    icon: Stethoscope,
    summary: "Staff directory, departments, roles and attendance in one place.",
    description:
      "Maintain the staff directory, department structure, role assignments, shift schedules and attendance for clinical and administrative teams.",
    meta: "Staff directory · Departments · Shifts & attendance",
  },
  {
    id: "appointments",
    title: "Appointment Scheduling",
    icon: CalendarDays,
    summary: "Book, reschedule and track OPD consultations across doctors.",
    description:
      "Schedule against live doctor calendars, review online booking requests, and manage waiting-room and queue flow at the front desk.",
    meta: "OPD calendar · Online bookings · Waiting room",
  },
  {
    id: "emr",
    title: "Electronic Medical Records",
    icon: FileText,
    summary: "Consultation notes, prescriptions and a lifelong patient timeline.",
    description:
      "Doctors write consultation notes, orders and prescriptions; nursing documents vitals and SOAP notes; patients see the same history in their own portal — written once, readable everywhere.",
    meta: "Clinical notes · Prescriptions · Patient timeline",
  },
  {
    id: "pharmacy",
    title: "Pharmacy Management",
    icon: Pill,
    summary: "Dispensing, batch tracking, expiry auditing and reorder alerts.",
    description:
      "Work a prescription queue with pharmacist verification, track batches and expiry dates, manage suppliers and purchase orders, and act on low-stock alerts.",
    meta: "Dispensing · Batches & expiry · Stock alerts",
  },
  {
    id: "diagnostics",
    title: "Diagnostic & Radiology Management",
    icon: Microscope,
    summary: "From test order and sample barcode to verified report and PACS.",
    description:
      "Raise test requests, collect barcoded samples, run the lab technician workbench with auto-verification rules, and read imaging studies in the radiology workbench with structured reporting.",
    meta: "Pathology · Sample tracking · Radiology PACS",
  },
  {
    id: "emergency",
    title: "Emergency Management",
    icon: Siren,
    summary: "Fast-track registration, triage queues and resuscitation beds.",
    description:
      "Register emergency cases quickly, work the triage queue, track resuscitation and observation beds, and review department census and metrics from the emergency operations command view.",
    meta: "Triage queue · ER beds · Operations overview",
  },
  {
    id: "billing",
    title: "Billing & Invoicing",
    icon: ReceiptText,
    summary: "Invoices, payments, refunds, claims and revenue reporting.",
    description:
      "Invoice across OPD, pharmacy and diagnostics, take payments, handle refunds, progress insurance and TPA claims, and review revenue analytics from the same ledger.",
    meta: "Invoices · Payments · Insurance claims",
  },
  {
    id: "admin",
    title: "Administrative Management",
    icon: Building2,
    summary: "Departments, calendars, theatres, equipment, settings and audit logs.",
    description:
      "The administration portal ties the hospital together: staff operations, department setup, hospital calendar, operating theatres, equipment maintenance, insurance claims, system settings and the audit trail.",
    meta: "Settings · Calendar · Audit trail",
  },
];

/* --------------------------------------------------------------------------
 * Role-based access — display names and taglines mirror the live login page.
 * ----------------------------------------------------------------------- */

export const ROLES = [
  {
    id: "admin",
    name: "Administrator",
    tagline: "Governance & Operations",
    icon: Building2,
    loginPath: "/login",
    description:
      "Full oversight of the hospital: staff and department setup, revenue and inventory reporting, hospital configuration and the audit trail.",
    scope: ["Staff & departments", "Revenue analytics", "Inventory & equipment", "Settings & audit"],
  },
  {
    id: "doctor",
    name: "Doctor",
    tagline: "Clinical & OPD Consults",
    icon: Stethoscope,
    loginPath: "/login",
    description:
      "The clinical workspace: consultations, orders, specialist referrals, follow-ups, critical-result inboxes and telemedicine sessions.",
    scope: ["Consultation workspace", "Orders & referrals", "Follow-ups & telemedicine"],
  },
  {
    id: "nurse",
    name: "Nurse",
    tagline: "Inpatient Vitals & Wards",
    icon: HeartPulse,
    loginPath: "/login",
    description:
      "The nursing station: inpatient lists, vitals monitoring, medication administration, care tasks and shift handovers.",
    scope: ["Inpatient monitoring", "Vitals & medications", "Tasks & handovers"],
  },
  {
    id: "reception",
    name: "Receptionist",
    tagline: "Front Desk & Triage",
    icon: ClipboardList,
    loginPath: "/login",
    description:
      "Front-desk operations: registration, waiting-room and triage queues, OPD calendar, online bookings and discharge coordination.",
    scope: ["Registration & queue", "OPD calendar", "Discharge coordination"],
  },
  {
    id: "pharmacy",
    name: "Pharmacy",
    tagline: "Dispensing & Stock",
    icon: Pill,
    loginPath: "/login",
    description:
      "The dispensary: prescription queues with pharmacist verification, inventory and batches, expiry auditing and reorder alerts.",
    scope: ["Dispensing queue", "Batches & expiry", "Low-stock alerts"],
  },
  {
    id: "diagnostic",
    name: "Diagnostic & Radiology",
    tagline: "Pathology & Imaging RIS",
    icon: Microscope,
    loginPath: "/login",
    description:
      "Pathology and imaging operations: test requests, sample collection, lab workbench, specialist review and the PACS reporting workbench.",
    scope: ["Test requests & samples", "Lab workbench", "Radiology PACS"],
  },
  {
    id: "emergency",
    name: "Emergency",
    tagline: "ER Triage & Resuscitation",
    icon: Siren,
    loginPath: "/login",
    description:
      "Emergency department command: fast-track registration, triage queue, resuscitation beds and department reports.",
    scope: ["Triage queue", "Resuscitation beds", "Department reports"],
  },
  {
    id: "patient",
    name: "Patient",
    tagline: "Personal Health Portal",
    icon: Users,
    loginPath: "/patient/login",
    description:
      "The self-service portal: book appointments, read prescriptions and reports, follow the personal care timeline and manage billing.",
    scope: ["Book appointments", "Prescriptions & reports", "Records & timeline"],
  },
  {
    id: "billing",
    name: "Billing",
    tagline: "Invoicing & Payments",
    icon: CreditCard,
    loginPath: "/login",
    description:
      "Financial operations shared by administration and the front desk: invoices and receipts, payments and refunds, insurance and TPA claims.",
    scope: ["Invoices & receipts", "Payments & refunds", "Insurance claims"],
  },
];

/* --------------------------------------------------------------------------
 * Hospital workflow
 * ----------------------------------------------------------------------- */

export const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Patient Registration",
    icon: UserPlus,
    note: "Demographics captured once at the front desk, then reused downstream.",
  },
  {
    step: "02",
    title: "Appointment",
    icon: CalendarDays,
    note: "Slots booked against doctor schedules, with queues tracked at reception.",
  },
  {
    step: "03",
    title: "Consultation",
    icon: Stethoscope,
    note: "Notes, orders and prescriptions written in the clinical workspace.",
  },
  {
    step: "04",
    title: "Diagnostics",
    icon: Microscope,
    note: "Samples and imaging tracked from order to verified report.",
  },
  {
    step: "05",
    title: "Pharmacy",
    icon: Pill,
    note: "Prescriptions verified and dispensed against live stock records.",
  },
  {
    step: "06",
    title: "Billing",
    icon: ReceiptText,
    note: "Invoices raised from the services recorded earlier in the journey.",
  },
];

/* --------------------------------------------------------------------------
 * Security — describes controls implemented in this codebase only.
 * ----------------------------------------------------------------------- */

export const SECURITY_POINTS = [
  {
    icon: KeyRound,
    title: "Token-based authentication",
    body: "Staff and patient logins issue signed JWT sessions, and passwords are stored as bcrypt hashes with a per-user salt.",
  },
  {
    icon: ShieldCheck,
    title: "Role-based access control",
    body: "Nine role portals on the client, plus server-side role checks on protected API routes — access follows the signed-in role.",
  },
  {
    icon: Lock,
    title: "Protected application routes",
    body: "Route guards wrap every authenticated area. Unauthenticated visitors are redirected to sign-in before any protected page renders.",
  },
  {
    icon: Eye,
    title: "Controlled patient information",
    body: "The patient portal runs behind its own guard, separate from staff routes, so records only open inside role-scoped views.",
  },
  {
    icon: ScrollText,
    title: "Audit logging",
    body: "Sensitive administrative and clinical actions are written to audit trail views available to administrators and diagnostics teams.",
  },
];
