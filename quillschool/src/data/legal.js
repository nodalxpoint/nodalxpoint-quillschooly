// Privacy Policy and Terms of Service text.
// Written only from facts in CLAUDE.md section 2 and from how this website actually works
// (no backend, no analytics, no cookies, fonts self-hosted by next/font).
// Do NOT add claims that are not confirmed (encryption type, server location, uptime %, certifications).
// Have a lawyer review before launch; record every change in docs/CHANGELOG.md and update LEGAL_UPDATED in site.js.
// Body items: a string is a paragraph, an array of strings is a bullet list.
import { SITE, BILLING } from "@/data/site";

const contact = `${SITE.company}, email ${SITE.email}, phone ${SITE.phone}.`;

export const PRIVACY = {
  title: "Privacy Policy",
  intro:
    `This policy explains what information ${SITE.company} ("NodalXpoint", "we", "us") collects through the QuillSchool website (quillschool.com) and the QuillSchool school ERP, how we use it, and the choices you have.`,
  sections: [
    {
      id: "who", h: "Who we are",
      body: [
        `QuillSchool is a school ERP product of ${SITE.company}. NodalXpoint operates this website and provides the QuillSchool service to schools.`,
        `Contact: ${contact}`,
      ],
    },
    {
      id: "website", h: "Information from this website",
      body: [
        "You can read this website without giving us any personal information. We do not use analytics tools, advertising trackers or cookies on this website.",
        "The demo request form does not store or send your details to our servers. When you press \"Send by email\" or \"Send on WhatsApp\", the form opens your own email app or WhatsApp with your details filled in. We receive only what you choose to send from there:",
        ["Your name and role", "School name and city", "Phone number and email address", "Approximate number of active students and the plan you are interested in", "Your message"],
        "WhatsApp and email are run by their own providers, and their privacy policies apply to messages sent through them.",
      ],
    },
    {
      id: "use", h: "How we use demo and contact requests",
      body: [
        ["To reply to you and arrange a demo", "To prepare a price estimate for your school", "To help you get started if your school chooses QuillSchool"],
        "We do not sell your information, and we do not use it for advertising.",
      ],
    },
    {
      id: "erp", h: "Information inside QuillSchool (the ERP)",
      body: [
        "Schools that use QuillSchool enter and manage their own records, which can include:",
        ["Student details: name, gender, date of birth, admission date, roll number, class, section and session", "Parent details linked to a student", "UDISE+ records such as PEN and filing status", "Faculty details: name, official email, employee code, qualification and joining date", "Attendance, timetable, exam marks, report cards, remarks and notices", "Fee records: fee structure, payments, payment mode, reference number, discounts, fines and invoices"],
        "The school decides what information is entered and who in the school can see it. NodalXpoint processes this information only to provide QuillSchool to that school.",
      ],
    },
    {
      id: "messages", h: "WhatsApp and SMS notifications",
      body: [
        "When a school uses notifications, QuillSchool sends messages to the parent phone numbers that the school has entered, for example an absence alert when a child is marked absent. Messages go out on WhatsApp, and by SMS where needed.",
        "Parents who do not want these messages should contact their school.",
      ],
    },
    {
      id: "children", h: "Children's information",
      body: [
        "Student records in QuillSchool are entered by the school, not collected by us directly from children. The school is responsible for having the consent required by law, including verifiable parental consent where it applies, before entering a child's information.",
      ],
    },
    {
      id: "access", h: "Access and safeguards",
      body: [
        "QuillSchool uses role-based access: Super Admin and School Admin have full access, the Accountant can see only Fee Collection, and the Exam Controller can see only Exams. Each school controls which users it creates and which roles they get.",
        "Data in QuillSchool is backed up automatically on every plan.",
        "Schools are responsible for keeping their users' login details private and for removing users who should no longer have access.",
      ],
    },
    {
      id: "sharing", h: "When information is shared",
      body: [
        "We share information only:",
        ["With service providers we need to run QuillSchool, such as hosting and message delivery (WhatsApp and SMS), and only for that purpose", "When the law requires it, or to protect the rights and safety of users and the public", "With the school's own authorised users, according to their roles"],
      ],
    },
    {
      id: "retention", h: "How long we keep information",
      body: [
        "We keep a school's QuillSchool data for as long as the school uses the service. When a school stops using QuillSchool, it can ask us to return or delete its data, subject to anything we must keep by law.",
        "We keep demo and contact requests for as long as needed to reply and follow up.",
      ],
    },
    {
      id: "rights", h: "Your rights",
      body: [
        "You can ask to see, correct or delete your personal information. If your information is in a school's QuillSchool account (for example as a parent or student), please contact the school first; we will help the school respond. For anything else, contact us at " + SITE.email + ".",
        "These rights apply as provided under Indian law, including the Digital Personal Data Protection Act, 2023 once its provisions are in force.",
      ],
    },
    {
      id: "grievance", h: "Questions and grievances",
      body: [`For privacy questions or complaints, contact ${contact} We will reply as soon as we can.`],
    },
    {
      id: "changes", h: "Changes to this policy",
      body: ["We may update this policy. The date at the top shows when it last changed. Significant changes will be communicated to schools using QuillSchool."],
    },
  ],
};

export const TERMS = {
  title: "Terms of Service",
  intro:
    `These terms apply to the QuillSchool school ERP and this website, provided by ${SITE.company} ("NodalXpoint", "we", "us"). By using QuillSchool, a school ("you") agrees to these terms. The plan, price and student count agreed in your order or invoice form part of these terms.`,
  sections: [
    {
      id: "service", h: "The service",
      body: [
        "QuillSchool is a web-based school ERP. Every plan includes all 15 modules: Dashboard, Students, Faculty, Classes, Sessions, Attendance, Timetable, Exams, Fee Collection, Reports, Notice Board, UDISE+, Users & Roles, Remarks and Configuration. Your staff sign in at quillschool.com/login.",
        "We may improve or change features over time. We will not remove a module included in your plan during a paid billing period.",
      ],
    },
    {
      id: "accounts", h: "Accounts and users",
      body: [
        "You create users for your school and give each one a role. You are responsible for everything done through your school's accounts, for keeping login details private, and for removing access for people who leave.",
      ],
    },
    {
      id: "pricing", h: "Plans, pricing and billing",
      body: [
        ["Prices are per active student per month: Basic ₹6, Premium ₹9 and Pro ₹14, excluding " + BILLING.gst + "% GST.", "Billing is once per academic session, on the active student count.", "Minimum billing is ₹" + BILLING.minMonthly.toLocaleString("en-IN") + " per school per month.", "GST is charged as applicable."],
      ],
    },
    {
      id: "whatsapp", h: "WhatsApp message credits",
      body: [
        ["Premium includes 5 and Pro includes Multiple WhatsApp messages per student per month. Basic does not include WhatsApp messages.", "WhatsApp absence alerts are free on Premium and Pro.", "Credits renew every month and unused credits do not carry forward.", "Extra messages cost ₹" + BILLING.extraMsg + " each."],
        "Message delivery depends on WhatsApp, mobile networks and the phone numbers you enter. SMS is used where needed.",
      ],
    },
    {
      id: "data", h: "Your school's data",
      body: [
        "Your school owns the data it enters in QuillSchool. You give us permission to store and process it only to provide the service to you, as described in our Privacy Policy.",
        "You confirm that you have the right and the consents needed to enter student, parent and staff information, and that the information is accurate.",
        "Data is backed up automatically on every plan. Pro also includes a year-end printout of all records.",
      ],
    },
    {
      id: "use", h: "Acceptable use",
      body: [
        "You agree not to:",
        ["Use QuillSchool for anything unlawful, or to send messages that are spam, abusive or unrelated to school communication", "Try to access other schools' data or parts of the system your role does not allow", "Copy, resell or reverse engineer the software", "Upload harmful code or interfere with the service"],
      ],
    },
    {
      id: "support", h: "Support and training",
      body: [
        "We help every school get started. Pro includes same-day priority support and on-site staff training. Contact us at " + SITE.phone + " or " + SITE.email + ".",
      ],
    },
    {
      id: "end", h: "Ending the service",
      body: [
        "You can stop using QuillSchool at the end of a billing period by telling us in writing. We may suspend or end the service if fees are unpaid or these terms are seriously broken, after giving notice where reasonable. When the service ends you can ask us to return or delete your data, as set out in the Privacy Policy.",
      ],
    },
    {
      id: "liability", h: "Warranties and liability",
      body: [
        "We work to keep QuillSchool available and accurate, but the service is provided \"as is\" and we cannot promise it will always be uninterrupted or error-free. Please check important outputs, such as fee totals and report cards, before relying on them.",
        "To the extent the law allows, NodalXpoint is not liable for indirect or consequential losses, and our total liability for any claim is limited to the fees you paid for QuillSchool in the 12 months before the claim.",
      ],
    },
    {
      id: "law", h: "Governing law",
      body: ["These terms are governed by the laws of India. We will first try to settle any dispute by talking to you directly."],
    },
    {
      id: "changes", h: "Changes and contact",
      body: [`We may update these terms. The date at the top shows when they last changed, and we will tell schools about significant changes. Questions: ${contact}`],
    },
  ],
};
