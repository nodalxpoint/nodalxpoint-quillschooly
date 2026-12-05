// Single source of truth for all product facts on the website.
// Facts come from the QuillSchool brochure. See CLAUDE.md section 2 before adding anything.

export const SITE = {
  name: "QuillSchool",
  url: "https://quillschool.com",
  tagline: "One Platform. Complete School Management.",
  description:
    "A centralised digital platform to manage students, teachers, academics, attendance, examinations, fees, communication and school operations, all from one place.",
  email: "lesani@nodalxpoint.com",
  phone: "+91 84308 64255",
  wa: "918430864255",
  company: "NodalXpoint Private Limited",
  companyShort: "NodalXpoint",
  companyUrl: "https://nodalxpoint.com",
  loginUrl: "https://quillschool.com/login",
};

// "" on quillschool.com, "/quillschool" on the zone served at nodalxpoint.com/quillschool.
// next/image and plain <img> do not add basePath, so files in /public go through asset().
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const asset = (p) => BASE_PATH + p;

export const tel = "tel:" + SITE.phone.replace(/\s/g, "");
export const waLink = (text = "Hi, I would like a demo of QuillSchool.") =>
  "https://wa.me/" + SITE.wa + "?text=" + encodeURIComponent(text);
export const inr = (n) => "₹" + Number(n).toLocaleString("en-IN");

/* ---------- Company (About page, home band, JSON-LD) ---------- */

export const ABOUT = {
  summary:
    "QuillSchool is a school ERP for Indian schools. It brings students, UDISE+ records, faculty, classes, sessions, attendance, timetable, exams, fees, reports, notices, remarks and user roles into one web platform, with WhatsApp alerts for parents. It is priced per active student, from ₹6 per student per month.",
  company:
    "QuillSchool is a product of NodalXpoint Private Limited, an IT solutions company. NodalXpoint builds and maintains the software, and the same team runs your demo, sets up your school and supports you after go-live.",
  facts: [
    ["Product", "QuillSchool school ERP"],
    ["Company", "NodalXpoint Private Limited (IT solutions)"],
    ["Built for", "Schools in India"],
    ["Modules", "15, included in every plan"],
    ["Pricing", "₹6, ₹9 or ₹14 per active student per month, excl. 18% GST"],
    ["Notifications", "WhatsApp, and SMS where needed"],
    ["Access", "Web browser, sign in at quillschool.com/login"],
  ],
};

/* ---------- Real product screenshots (public/images) ---------- */
// Real screens from the QuillSchool app (demo school account). Mocks in Mocks.js are only for screens we have no screenshot of.
export const SHOTS = {
  dashboard: {
    src: asset("/images/quillschool-dashboard.png"), w: 1920, h: 892, url: "quillschool.com",
    alt: "QuillSchool admin dashboard showing total active students, faculty members, total notices, attendance rate and the operational launchpad shortcuts",
    caption: "The real QuillSchool admin dashboard, from a demo school account.",
  },
};

/* ---------- Legal ---------- */
export const LEGAL_UPDATED = "5 December 2026";

/* ---------- Roles ---------- */

export const ROLES = [
  {
    slug: "super-admin", icon: "shield", name: "Super Admin", who: "School owner or management",
    tag: "Complete control of the school",
    text: "Full control of every module, including users and roles. See the whole school on one dashboard and act on it.",
    points: ["Live dashboard and weekly attendance", "Students, UDISE+ and faculty records", "Fees, exams and reports", "Users, roles and configuration"],
    stats: [["1,248", "Active students"], ["64", "Faculty"], ["94%", "Attendance"]],
    rows: ["New student admitted to Class 8-A", "Session 2026-27 activated", "Notice sent to entire school"],
    h1: "Complete control, from one dashboard",
    cards: [
      { t: "Dashboard and launchpad", p: ["Active students, faculty, notices and attendance rate", "Weekly institutional attendance chart", "Shortcuts: Add Student, Add Faculty, Exam Marks, Assign Class Teacher"] },
      { t: "Users and roles", p: ["Create users and give each one a role", "Accountant sees only fees; Exam Controller sees only exams", "Configuration for your school's setup"] },
      { t: "Academic setup", p: ["New sessions stay inactive until you activate them", "Add, view and edit classes (standards)", "Subjects with a title and a unique course code"] },
      { t: "Students and UDISE+", p: ["Directory filtered by name, session, class and section", "Create or link a parent at admission", "UDISE+ records with PEN and filing status"] },
      { t: "Fees and exams", p: ["Fee structure, late fee rules, discounts and invoices", "Exam terms, subject papers, teachers and marks", "Report cards in bulk"] },
      { t: "Notices and reports", p: ["Notices to the school, a class, a student or teachers", "Student directory export to CSV", "Fee reports export to Excel"] },
    ],
  },
  {
    slug: "school-admin", icon: "building", name: "School Admin", who: "Principal or office head",
    tag: "Run the school day to day",
    text: "The same full access as Super Admin, built for running the school every day: admissions, attendance, timetable, notices and reports.",
    points: ["Admissions with parent linkage", "Class teacher assignment", "Attendance, timetable and remarks", "Notices and report cards"],
    stats: [["32", "Classes"], ["12", "Notices"], ["4", "Periods today"]],
    rows: ["Mrs. R. Verma assigned to 8-A", "Timetable updated for Class 9", "PTM notice published"],
    h1: "Everything the office needs, every day",
    cards: [
      { t: "Admissions", p: ["Name, gender, date of birth and admission date", "Roll number, class, section and target session", "Create a new parent or link an existing one"] },
      { t: "Faculty and class teachers", p: ["Register teachers with employee code and qualification", "Assign class teachers by session, class and section", "Remove an assignment when needed"] },
      { t: "Attendance and remarks", p: ["View, take or change attendance by date", "Student remarks with category and severity", "Parent-view toggle on each remark"] },
      { t: "Timetable", p: ["Day, period, subject, teacher and room or lab", "Start and end time for every period", "Daily and weekly views"] },
      { t: "Notices", p: ["Title, description, publish and expiry date", "Send to the entire school, a class, a student or teachers", "Notice board with recent notices"] },
      { t: "Reports", p: ["Report cards by session, class, section and exam", "Bulk download", "Student directory with gender filter, CSV export"] },
    ],
  },
  {
    slug: "accountant", icon: "coin", name: "Accountant", who: "Fees and accounts team",
    tag: "Every rupee, accounted for",
    text: "Access only to Fee Collection: fee structure, late fee rules, discounts, payments, reports and history, with an invoice for every transaction.",
    points: ["Record payments with mode and reference", "Waive fees, remove fines, apply discounts", "Advance payment for 3, 6 or all months", "Fee reports exported to Excel"],
    stats: [["₹4,500", "Tuition"], ["₹100", "Late fine"], ["₹4,600", "Line total"]],
    rows: ["Payment recorded, invoice generated", "Late fee rule applied to Class 8", "Reminder sent for October dues"],
    h1: "Simplify fees. Improve financial visibility.",
    seoTitle: "Accountant | School Fee Management Software",
    cards: [
      { t: "Collect and control", p: ["Record payment with mode, reference number and remarks", "Waive a fee or remove a fine, with a reason", "Pay in advance: 3 months, 6 months or all remaining"] },
      { t: "Fee structure", p: ["Tuition, admission, facility, examination, registration and other fees", "Amount and an optional due day", "Set per class and session"] },
      { t: "Late fee rules", p: ["Flat fine per overdue month", "Grace days after the due date", "Per class and session"] },
      { t: "Discounts and reminders", p: ["Percentage discounts by fee type", "Discount status you can manage", "Send reminders for pending dues"] },
      { t: "Reports and export", p: ["Filter by session, class, section, status, fee type and month", "Export to Excel", "Complete fee history per student and session"] },
      { t: "Invoices", p: ["An invoice for every transaction", "Line totals with fines shown clearly"] },
    ],
  },
  {
    slug: "exam-controller", icon: "exam", name: "Exam Controller", who: "Examination cell",
    tag: "From exam term to marks",
    text: "Access only to Exams: set up terms, allocate subject papers, assign examination teachers and manage marks in one workflow.",
    points: ["One active exam term at a time", "Paper dates checked against the exam period", "Teachers assigned to conduct or evaluate", "Marks entry and updates"],
    stats: [["1", "Active term"], ["100", "Max marks"], ["33", "Pass marks"]],
    rows: ["Term 1 set as active", "Mathematics paper added for Class 8", "Marks updated for 8-A"],
    h1: "Plan. Conduct. Evaluate.",
    cards: [
      { t: "1. Exam term setup", p: ["Session, term name, start and end date", "One active exam at a time", "Activate from the exam list"] },
      { t: "2. Subject paper allocation", p: ["Class, subject and exam date", "Date checked against the exam period", "Maximum and passing marks"] },
      { t: "3. Examination teacher", p: ["Assign by session, class, section, subject and exam", "Role: conduct or evaluate"] },
      { t: "4. Exam marks", p: ["Filter by student, session, class, section and exam", "Enter and update marks", "Ready for report cards"] },
    ],
  },
  {
    slug: "teachers", icon: "board", name: "Teachers", who: "Class and subject teachers",
    tag: "Less paperwork in class",
    text: "Teachers take attendance, record remarks, enter marks as examination teachers and promote students when a new session starts.",
    points: ["Fetch a class and mark attendance", "Remarks with a parent-view toggle", "Marks entry for assigned papers", "Promote students to the next class"],
    stats: [["28", "Present"], ["2", "Absent"], ["4", "Periods"]],
    rows: ["Class 8-A attendance saved", "Term 1 marks updated", "Class notice published"],
    h1: "Classroom work without the registers",
    cards: [
      { t: "Attendance", p: ["Choose session, class, section and date", "Fetch students and mark present or absent", "Parents get a WhatsApp alert when a child is absent (Premium and Pro)"] },
      { t: "Remarks", p: ["Category, severity and observation", "Choose whether parents can see it"] },
      { t: "Exam marks", p: ["Assigned to conduct or evaluate a paper", "Enter and update marks"] },
      { t: "Promotion and notices", p: ["Promote students when a new session is activated", "Class notices with publish and expiry dates", "Timetable with periods, subjects and rooms"] },
    ],
  },
  {
    slug: "parents", icon: "users", name: "Parents", who: "Parents and guardians",
    tag: "Always in the loop",
    text: "Parents are linked to their children at admission and stay informed through WhatsApp notifications, with SMS where needed.",
    points: ["Absence alert when a child is marked absent", "School and class notices", "Fee reminders for pending dues", "Teacher remarks marked for parents"],
    stats: [["Free", "Absence alerts on Premium & Pro"], ["5 / 12", "Messages per student / month"], ["₹0.25", "Per extra message"]],
    rows: ["Aarav Sharma was marked absent today", "Fee reminder: October tuition", "PTM on Saturday, 10 am"],
    h1: "Keep every parent informed",
    cards: [
      { t: "Absence alerts", p: ["Sent on WhatsApp when a child is marked absent", "Free on Premium and Pro plans"] },
      { t: "WhatsApp messages", p: ["5 messages per student per month on Premium, 12 on Pro", "Credits renew monthly", "Extra messages at ₹0.25 each"] },
      { t: "Parent linkage", p: ["Create a new parent at admission", "Or link an existing parent, so siblings share one parent record"] },
      { t: "Remarks for parents", p: ["Teachers choose which remarks parents can view", "Category and severity shown with the remark"] },
    ],
  },
];

/* ---------- Navigation ---------- */

const R = (r) => ({ label: r.name, href: "/solutions/" + r.slug, note: r.who });
export const NAV = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/features" },
  { label: "Solutions", href: "/solutions", children: ROLES.map(R) },
  { label: "Pricing", href: "/pricing" },
  { label: "Resources", children: [
    { label: "How it works", href: "/resources/how-it-works", note: "From demo to go-live" },
    { label: "FAQs", href: "/resources/faqs", note: "Pricing, WhatsApp, setup" },
    { label: "About us", href: "/about", note: "QuillSchool by NodalXpoint" },
    { label: "Contact", href: "/contact", note: "Book a demo" },
  ] },
];

export const FOOT = [
  { h: "Product", links: [{ label: "Features", href: "/features" }, { label: "Pricing", href: "/pricing" }, { label: "How it works", href: "/resources/how-it-works" }, { label: "FAQs", href: "/resources/faqs" }, { label: "About us", href: "/about" }] },
  { h: "Solutions", links: ROLES.map((r) => ({ label: r.name, href: "/solutions/" + r.slug })) },
];

/* ---------- Modules ---------- */

export const MODULES = [
  { name: "Dashboard", icon: "home", sec: "administration", d: "Live stats, weekly attendance and shortcuts." },
  { name: "Students", icon: "cap", sec: "students", d: "Admissions, directory and parent linkage." },
  { name: "Faculty", icon: "users", sec: "faculty", d: "Teacher profiles and class teachers." },
  { name: "Classes", icon: "layers", sec: "administration", d: "Classes (standards) and sections." },
  { name: "Sessions", icon: "cal", sec: "administration", d: "Academic sessions and promotion." },
  { name: "Attendance", icon: "check", sec: "attendance", d: "Daily attendance by class and date." },
  { name: "Timetable", icon: "clock", sec: "attendance", d: "Periods, teachers, rooms and labs." },
  { name: "Exams", icon: "exam", sec: "exams", d: "Terms, papers, teachers and marks." },
  { name: "Fee Collection", icon: "wallet", sec: "fees", d: "Dues, fines, discounts and invoices." },
  { name: "Reports", icon: "chart", sec: "reports", d: "Report cards and exports." },
  { name: "Notice Board", icon: "bell", sec: "reports", d: "Targeted notices with expiry." },
  { name: "UDISE+", icon: "file", sec: "students", d: "PEN records and filing status." },
  { name: "Users & Roles", icon: "shield", sec: "access", d: "Role-based access for every user." },
  { name: "Remarks", icon: "chat", sec: "attendance", d: "Observations with parent view." },
  { name: "Configuration", icon: "gear", sec: "access", d: "Set QuillSchool up your way." },
];

export const STRIP = [
  { icon: "cap", label: "Students & UDISE+", href: "/features#students" },
  { icon: "check", label: "Attendance & Timetable", href: "/features#attendance" },
  { icon: "exam", label: "Exams & Results", href: "/features#exams" },
  { icon: "wallet", label: "Fees & Invoices", href: "/features#fees" },
  { icon: "whatsapp", label: "WhatsApp Alerts", href: "/features#communication" },
  { icon: "chart", label: "Reports & Notices", href: "/features#reports" },
  { icon: "shield", label: "Roles & Access", href: "/features#access" },
];

/* ---------- Sample data for UI mocks (illustrative) ---------- */

export const MOCK = {
  side: ["Dashboard", "Students", "Faculty", "Exams", "Attendance", "Fees", "Reports", "Notices"],
  dash: [["1,248", "Active Students"], ["64", "Faculty Members"], ["12", "Total Notices"], ["94%", "Attendance Rate"]],
  week: [62, 74, 70, 84, 82, 70, 96],
  launch: ["Add New Student", "Add Faculty", "Exam Marks", "Assign Class Teacher"],
  attendance: { cols: ["Roll", "Student", "Status"], rows: [["12", "Aarav Sharma", ["Present", "ok"]], ["13", "Diya Meena", ["Present", "ok"]], ["14", "Kabir Singh", ["Absent", "warn"]]] },
  udise: { cols: ["Student", "PEN", "Status"], rows: [["Aarav Sharma", "•••• 4821", ["Filed", "ok"]], ["Diya Meena", "•••• 7730", ["Pending", "warn"]], ["Kabir Singh", "•••• 1206", ["Filed", "ok"]]] },
  classTeachers: { cols: ["Class", "Section", "Class Teacher"], rows: [["8", "A", "Mrs. R. Verma"], ["8", "B", "Mr. A. Khan"], ["9", "A", "Ms. S. Gupta"]] },
  timetable: { cols: ["Period", "Time", "Subject", "Teacher", "Room"], rows: [["1", "09:00–09:45", "Mathematics", "Mrs. Verma", "101"], ["2", "09:45–10:30", "English", "Mr. Khan", "101"], ["3", "10:45–11:30", "Science", "Ms. Gupta", "Lab 2"], ["4", "11:30–12:15", "Hindi", "Mr. Joshi", "101"]] },
  marks: { cols: ["Student", "Subject", "Max", "Pass", "Marks"], rows: [["Aarav Sharma", "Mathematics", "100", "33", ["86", "b"]], ["Diya Meena", "Mathematics", "100", "33", ["91", "b"]], ["Kabir Singh", "Mathematics", "100", "33", ["72", "b"]]] },
  fees: { cols: ["Fee Type", "Period", "Amount", "Fine", "Line Total"], rows: [["Tuition", "Oct", "₹4,500", "₹100", ["₹4,600", "b"]], ["Examination", "Term 1", "₹800", "—", ["₹800", "b"]], ["Facility", "Oct", "₹500", "—", ["₹500", "b"]]] },
  feeActions: ["Record Payment", "Waive Fee", "Remove Fine", "Apply Discount", "Send Reminder", "Pay in Advance", "Invoice"],
  reportCard: { cols: ["Student", "Result"], rows: [["Aarav Sharma", ["Pass", "ok"]], ["Diya Meena", ["Pass", "ok"]], ["Kabir Singh", ["Pass", "ok"]]] },
  addStudent: [["First Name · Last Name", "Required"], ["Gender · Date of Birth"], ["Admission Date"], ["Roll Number"], ["Class · Section"], ["Target Academic Session"]],
  addFaculty: [["First Name · Last Name"], ["Official Email"], ["Employee Code", "EMP-024"], ["Highest Qualification", "M.Sc., B.Ed."], ["Joining Date"]],
  remark: [["Category", "Discipline"], ["Severity", "Low"], ["Remark / Observation", "", true]],
  notice: [["Title"], ["Description", "", true], ["Send To", "Entire School"], ["Publish Date"], ["Expiry Date"]],
};

/* ---------- Features page sections ---------- */

export const FEATURE_SECTIONS = [
  {
    id: "administration", eyebrow: "School administration", title: "Complete control from one dashboard",
    lead: "Live school statistics, one-click shortcuts and a weekly attendance view, the moment you log in.",
    mock: "dashboard",
    cards: [
      { t: "Academic sessions", p: ["New sessions stay inactive until you activate them.", "Teachers then promote their students to the next class."] },
      { t: "Class management", p: ["Add, view and edit the classes (standards) your school offers."] },
      { t: "Subject management", p: ["Maintain subjects with a title and a unique course code."] },
    ],
  },
  {
    id: "students", eyebrow: "Students & UDISE+", title: "Know every student. Keep every record ready.",
    lead: "Structured admission records, parent linkage and UDISE+ compliance in one place.",
    mock: "students",
    cards: [
      { t: "Student directory", p: ["Filter by name, session, class and section.", "View, edit and delete records."] },
      { t: "Parent linkage", p: ["Create a new parent at admission.", "Or search and link an existing parent."] },
      { t: "UDISE+ compliance", p: ["Search a student, then add the record.", "Track PEN and filing status. Update records any time."] },
    ],
  },
  {
    id: "faculty", eyebrow: "Faculty management", title: "Manage your faculty. Assign with clarity.",
    lead: "Register teachers, assign class teachers and organise subjects without paperwork.",
    mock: "faculty",
    cards: [
      { t: "Faculty profiles", p: ["Add, view, edit and delete teachers.", "Employee code and qualification on record."] },
      { t: "Class teacher assignment", p: ["Class, section and faculty lead.", "Linked to the active academic session.", "Remove an assignment when needed."] },
      { t: "Subjects", p: ["Title and a unique course code.", "Add, edit and delete subjects."] },
    ],
  },
  {
    id: "attendance", eyebrow: "Attendance & timetable", title: "Everyday academics, simplified.",
    lead: "Fetch a class, mark attendance and keep every period, teacher and room organised.",
    mock: "attendance",
    cards: [
      { t: "Attendance", p: ["View, take or change attendance by session, class, section and date."] },
      { t: "Student remarks", p: ["Record category, severity and observation, with a parent-view toggle."] },
      { t: "Timetable", p: ["Day, period, subject, teacher, start and end time, room or lab.", "Daily and weekly views."] },
    ],
  },
  {
    id: "exams", eyebrow: "Examination management", title: "Plan. Conduct. Evaluate.",
    lead: "A single workflow from exam term to marks, built for the Exam Controller.",
    mock: "exams", dark: true,
    cards: [
      { t: "01 · Exam term setup", p: ["Session, term name, start and end date.", "One active exam at a time.", "Activate from the exam list."] },
      { t: "02 · Subject paper allocation", p: ["Class, subject and exam date.", "Date checked against the exam period.", "Maximum and passing marks."] },
      { t: "03 · Examination teacher", p: ["Assign by session, class, section, subject and exam.", "Role: conduct or evaluate."] },
      { t: "04 · Exam marks", p: ["Filter by student, session, class, section and exam.", "Enter and update marks."] },
    ],
  },
  {
    id: "fees", eyebrow: "Fee management", title: "Simplify fees. Improve financial visibility.",
    lead: "Dues, fines, discounts and payments, with an invoice for every transaction.",
    mock: "fees",
    cards: [
      { t: "Collect and control", p: ["Waive a fee or remove a fine, with a reason.", "Pay in advance: 3 months, 6 months or all remaining.", "Payment mode, reference number and remarks."] },
      { t: "Fee structure", p: ["Tuition, admission, facility, examination, registration and other fees.", "Amount and an optional due day."] },
      { t: "Late fee rules", p: ["Set per class and session.", "Flat fine per overdue month.", "Grace days after the due date."] },
      { t: "Discounts", p: ["Percentage discounts by fee type, with status."] },
      { t: "Student fee report", p: ["Filter by session, class, section, status, fee type and month.", "Export to Excel."] },
      { t: "Fee history", p: ["Complete payment history per student and session."] },
    ],
  },
  {
    id: "reports", eyebrow: "Reports & notices", title: "Turn school data into actionable information.",
    lead: "Download results in bulk and reach exactly the right audience.",
    mock: "reports",
    cards: [
      { t: "Reports", p: ["Report cards by session, class, section and exam.", "Student directory with gender filter.", "Export as CSV."] },
      { t: "Notice audience", p: ["The entire school.", "A specific student or class.", "One teacher or all teachers."] },
      { t: "Notice board", p: ["Recent notices from teachers and admin.", "Class notices by session, class and section."] },
    ],
  },
  {
    id: "communication", eyebrow: "Parent communication", title: "Parents hear from you the moment it matters.",
    lead: "WhatsApp notifications reach parents where they already are, with SMS used where needed.",
    mock: "whatsapp",
    cards: [
      { t: "Absence alerts", p: ["Sent on WhatsApp when a child is marked absent.", "Free on Premium and Pro."] },
      { t: "Monthly WhatsApp credits", p: ["5 messages per student per month on Premium, 12 on Pro.", "Credits grow with your student count and renew monthly."] },
      { t: "Extra messages", p: ["₹0.25 per extra message.", "Unused credits do not carry forward."] },
    ],
  },
  {
    id: "access", eyebrow: "Role-based access", title: "The right access. For the right people.",
    lead: "Every team gets the tools it needs, without unnecessary complexity.",
    mock: "access",
    cards: [
      { t: "Super Admin and School Admin", p: ["Full access to all modules, including users."] },
      { t: "Accountant", p: ["Fee Collection only."] },
      { t: "Exam Controller", p: ["Exams only."] },
    ],
  },
];

export const ACCESS = {
  cols: ["Super Admin", "School Admin", "Accountant", "Exam Controller"],
  rows: [
    ["Students, UDISE+, Faculty", 1, 1, 0, 0],
    ["Classes, Sessions, Subjects", 1, 1, 0, 0],
    ["Attendance, Timetable, Remarks", 1, 1, 0, 0],
    ["Exams", 1, 1, 0, 1],
    ["Fee Collection", 1, 1, 1, 0],
    ["Reports, Notices, Configuration", 1, 1, 0, 0],
    ["Users", 1, 1, 0, 0],
  ],
};

/* ---------- Home ---------- */

export const HIGHLIGHTS = [
  { icon: "check", title: "Attendance in minutes", text: "Fetch a class, mark present or absent, and parents of absent children get a WhatsApp alert.", tag: "Absence alerts", href: "/features#attendance" },
  { icon: "wallet", title: "Fees without the ledger", text: "Fee structure, late fee rules, discounts, advance payments and an invoice for every transaction.", tag: "Excel export", href: "/features#fees" },
  { icon: "exam", title: "Exams in one flow", text: "Exam term, subject papers, examination teachers and marks, then report cards in bulk.", tag: "4-step workflow", href: "/features#exams" },
  { icon: "clock", title: "Timetable that fits", text: "Day, period, subject, teacher, start and end time, room or lab, in daily and weekly views.", tag: "Daily + weekly", href: "/features#attendance" },
  { icon: "bell", title: "Notices that reach the right people", text: "Send to the whole school, a class, one student, one teacher or all teachers, with an expiry date.", tag: "Targeted", href: "/features#reports" },
  { icon: "file", title: "UDISE+ ready", text: "Keep PEN and filing status for every student and update records any time.", tag: "Compliance", href: "/features#students" },
];

export const STATS = [
  { n: 15, pre: "", suf: "", label: "ERP modules in every plan" },
  { n: 4, pre: "", suf: "", label: "Admin roles with tailored access" },
  { n: 6, pre: "₹", suf: "", label: "Per student per month, from" },
  { n: 12, pre: "", suf: "", label: "WhatsApp messages per student on Pro" },
];

export const WHY = [
  ["Centralised management", "All school operations on one platform.", "layers"],
  ["Less manual work", "Fewer repetitive administrative tasks.", "bolt"],
  ["Better visibility", "Dashboards and reports at your fingertips.", "chart"],
  ["Organised records", "Student, parent and academic data, structured.", "file"],
  ["Smarter fees", "Dues, fines, discounts and fee structures tracked.", "wallet"],
  ["Streamlined exams", "Terms, papers, teachers and marks in one flow.", "exam"],
  ["Better communication", "Targeted notices and WhatsApp alerts.", "chat"],
  ["Role-based access", "Access matched to responsibility.", "shield"],
];

export const STEPS = [
  { t: "Set up your school", d: "Create the academic session, classes, sections and subjects." },
  { t: "Add people and roles", d: "Add students with parents, register faculty and give each user a role." },
  { t: "Run it every day", d: "Attendance, fees, exams and notices from one dashboard." },
];

export const ONBOARD = [
  { t: "Book a demo", d: "We walk you through QuillSchool using your school's structure and answer your questions." },
  { t: "Choose a plan", d: "Basic, Premium or Pro, priced per active student. Billed once per academic session." },
  { t: "Configure your school", d: "Academic session, classes, sections and subjects are set up." },
  { t: "Add data and roles", d: "Students, parents and faculty are added, and users get their roles." },
  { t: "Go live", d: "Your staff start using QuillSchool. Pro includes on-site staff training and same-day priority support." },
];

/* ---------- Pricing ---------- */

export const PLANS = [
  { id: "basic", name: "Basic", price: 6, year: 72, wa: 0, blurb: "All 15 modules and automatic backup." },
  { id: "premium", name: "Premium", price: 9, year: 108, wa: 5, pop: true, blurb: "Adds free absence alerts and WhatsApp credits." },
  { id: "pro", name: "Pro", price: 14, year: 168, wa: 12, blurb: "More credits, priority support and on-site training." },
];

export const PLAN_ROWS = [
  ["All 15 ERP modules", "", true, true, true],
  ["Absence alerts on WhatsApp", "Sent when a child is marked absent", false, "Free", "Free"],
  ["Automatic data backup", "", true, true, true],
  ["WhatsApp messages", "Per student, every month", false, "5", "12"],
  ["Same-day priority support", "", false, false, true],
  ["On-site staff training", "", false, false, true],
  ["Year-end printout of all records", "", false, false, true],
];

export const BILLING = {
  minMonthly: 1500, gst: 18, extraMsg: 0.25,
  notes: [
    "Prices are per active student and exclude 18% GST.",
    "Billed once per academic session on the active student count.",
    "Minimum billing ₹1,500 per school per month.",
    "Extra WhatsApp messages ₹0.25 each. Unused credits do not carry forward.",
  ],
};

/* ---------- FAQs ---------- */

export const FAQS = [
  { q: "What is QuillSchool?", a: "QuillSchool is a school ERP that brings students, faculty, classes, sessions, attendance, timetable, exams, fees, reports, notices, UDISE+ records and user roles into one platform.", tags: ["general"] },
  { q: "Who makes QuillSchool?", a: "QuillSchool is a product of NodalXpoint Private Limited (nodalxpoint.com). NodalXpoint builds the software and runs demos, onboarding and support for schools.", tags: ["general"] },
  { q: "Which modules are included?", a: "All 15: Dashboard, Students, Faculty, Classes, Sessions, Attendance, Timetable, Exams, Fee Collection, Reports, Notice Board, UDISE+, Users & Roles, Remarks and Configuration. Every plan includes all of them.", tags: ["general", "pricing"] },
  { q: "How is QuillSchool priced?", a: "Per active student per month: Basic ₹6, Premium ₹9 and Pro ₹14. Prices exclude 18% GST and are billed once per academic session on the active student count.", tags: ["pricing"] },
  { q: "Is there a minimum bill?", a: "Yes. Minimum billing is ₹1,500 per school per month.", tags: ["pricing"] },
  { q: "How do WhatsApp credits work?", a: "Premium includes 5 and Pro includes Multiple WhatsApp messages per student every month. Credits grow with your student count and renew monthly. Extra messages cost ₹0.25 each, and unused credits do not carry forward.", tags: ["pricing", "whatsapp"] },
  { q: "What is an absence alert?", a: "When a child is marked absent, their parent gets a WhatsApp alert. Absence alerts are free on Premium and Pro.", tags: ["whatsapp"] },
  { q: "Do you send SMS as well?", a: "Notifications go out on WhatsApp, and SMS is used in some cases where needed. Talk to us about your school's requirement.", tags: ["whatsapp"] },
  { q: "Who can access what?", a: "Super Admin and School Admin have full access. The Accountant sees only Fee Collection, and the Exam Controller sees only Exams.", tags: ["general"] },
  { q: "Does it help with UDISE+?", a: "Yes. You can keep UDISE+ records for each student with PEN, academic session and filing status, and update them any time.", tags: ["general"] },
  { q: "Can we record cash and cheque payments?", a: "Yes. Each payment is recorded with its payment mode, reference number and remarks, and an invoice is generated for every transaction.", tags: ["general"] },
  { q: "Is our data backed up?", a: "Yes. Automatic data backup is included in every plan. Pro also includes a year-end printout of all records.", tags: ["general", "pricing"] },
  { q: "Do we need to install anything?", a: "No. QuillSchool works in the web browser, and your staff sign in at quillschool.com/login.", tags: ["general"] },
  { q: "How do we get a demo?", a: "Book a demo from the contact page, call +91 84308 64255, or message us on WhatsApp.", tags: ["general"] },
];
