/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  Service,
  ServiceCategory,
  TestType,
  Schedule,
  User,
  UserRole,
  Registration,
  RegistrationStatus,
  Invoice,
  PaymentStatus,
  PaymentMethod,
  Certificate,
  AuditLog
} from "./types";

export const SERVICES: Service[] = [
  {
    id: "svc-pbt",
    name: "Paper Based Test (PBT)",
    code: "LINC-PBT",
    category: ServiceCategory.LanguageTest,
    type: TestType.PBT,
    price: 150000,
    description: "Standard paper-based English proficiency test designed for internal UMY undergraduate requirements and academic progress checks.",
    isAvailable: true,
    features: ["Physical Score Report", "Recognized inside UMY", "Fast results in 3 days", "Includes preparatory material"]
  },
  {
    id: "svc-cbt",
    name: "Computer Based Test (CBT)",
    code: "LINC-CBT",
    category: ServiceCategory.LanguageTest,
    type: TestType.CBT,
    price: 175000,
    description: "Modern computer-based English proficiency test with direct reading and listening evaluations, conducted in LINC digital labs.",
    isAvailable: true,
    features: ["Instant preliminary results", "Digital & Physical Certificate", "Biometric verification", "Flexible scheduling slots"]
  },
  {
    id: "svc-oept",
    name: "Online English Proficiency Test (OEPT)",
    code: "LINC-OEPT",
    category: ServiceCategory.LanguageTest,
    type: TestType.OEPT,
    price: 200000,
    description: "Secure, remote-proctored online proficiency examination accessible anywhere, ideal for distance learners and flexible academic submissions.",
    isAvailable: true,
    features: ["100% Remote / From home", "AI & Live Proctored", "E-certificate within 48 hours", "Interactive secure browser lock"]
  },
  {
    id: "svc-ods",
    name: "One-Day Service (ODS)",
    code: "LINC-ODS",
    category: ServiceCategory.LanguageTest,
    type: TestType.ODS,
    price: 350000,
    description: "Premium express language testing package featuring morning CBT testing and guaranteed afternoon certificate generation and physical dispatch.",
    isAvailable: true,
    features: ["Priority testing slot", "Express 4-hour certificate", "Free consult & proofing credit", "Premium study materials"]
  },
  {
    id: "svc-toefl",
    name: "TOEFL ITP Home Edition",
    code: "LINC-TOEFL",
    category: ServiceCategory.LanguageTest,
    type: TestType.TOEFL_ITP,
    price: 550000,
    description: "Official ETS TOEFL ITP exam administered online under LINC certified proctoring guidelines, fully certified for national scholarship submissions.",
    isAvailable: true,
    features: ["ETS Certified Proctoring", "International validity (ITP)", "Official ETS score report", "Express digital transmission"]
  },
  {
    id: "svc-course-ielts",
    name: "IELTS Intensive Preparation Course",
    code: "LINC-CRS-IELTS",
    category: ServiceCategory.Course,
    price: 1200000,
    description: "Complete 40-hour preparation course covering Speaking, Listening, Reading, and Writing with mock test evaluations.",
    isAvailable: false, // Coming soon per specifications
    features: ["40 hours of instructions", "Free LINC CBT Mock exam", "Certified Native & Local instructors", "Study materials included"]
  },
  {
    id: "svc-trans-id-en",
    name: "Official Document Translation (ID to EN)",
    code: "LINC-TR-IDEN",
    category: ServiceCategory.Translation,
    price: 75000,
    description: "Sworn document translation service for academic transcripts, certificates, or letters from Indonesian to English.",
    isAvailable: false, // Coming soon
    features: ["Sworn and certified seal", "Double-proofed for accuracy", "Physical & digital formats", "Turnaround within 5 business days"]
  },
  {
    id: "svc-proof-thesis",
    name: "Academic Thesis & Article Proofreading",
    code: "LINC-PR-THESIS",
    category: ServiceCategory.Proofreading,
    price: 25000, // Per page
    description: "Comprehensive English structure, style, and vocabulary check for research papers, journals, and master/doctoral theses.",
    isAvailable: false, // Coming soon
    features: ["Native reviewer oversight", "Grammar & vocabulary correction", "Academic style formatting", "Detailed feedback log"]
  }
];

export const INITIAL_SCHEDULES: Schedule[] = [
  {
    id: "sch-cbt-1",
    serviceId: "svc-cbt",
    serviceName: "Computer Based Test (CBT)",
    batchName: "CBT Academic Batch July - Week 3",
    date: "2026-07-20",
    time: "08:00 - 10:00",
    quota: 30,
    registeredCount: 28,
    location: "LINC Digital Lab, Pascasarjana Building 2nd Floor, UMY",
    status: "Open",
    sessions: ["Session 1: 08:00 - 10:00", "Session 2: 10:30 - 12:30", "Session 3: 13:30 - 15:30"]
  },
  {
    id: "sch-cbt-2",
    serviceId: "svc-cbt",
    serviceName: "Computer Based Test (CBT)",
    batchName: "CBT Graduation Wave 4 Slot A",
    date: "2026-07-21",
    time: "10:30 - 12:30",
    quota: 30,
    registeredCount: 30, // Full
    status: "Full",
    location: "LINC Digital Lab, Pascasarjana Building 2nd Floor, UMY",
    sessions: ["Session 1: 08:00 - 10:00", "Session 2: 10:30 - 12:30"]
  },
  {
    id: "sch-pbt-1",
    serviceId: "svc-pbt",
    serviceName: "Paper Based Test (PBT)",
    batchName: "PBT Regular Batch July-02",
    date: "2026-07-22",
    time: "08:00 - 10:00",
    quota: 50,
    registeredCount: 42,
    status: "Open",
    location: "LINC Seminar Room, Pascasarjana Building Ground Floor, UMY",
    sessions: ["Session 1: 08:00 - 10:00", "Session 2: 13:30 - 15:30"]
  },
  {
    id: "sch-oept-1",
    serviceId: "svc-oept",
    serviceName: "Online English Proficiency Test (OEPT)",
    batchName: "OEPT Online Proctored Batch A",
    date: "2026-07-23",
    time: "13:30 - 15:30",
    quota: 40,
    registeredCount: 39,
    status: "Open",
    location: "Remote Portal (Virtual Zoom & Secure Browser)",
    sessions: ["Session 1: 09:00 - 11:00", "Session 2: 13:30 - 15:30"]
  },
  {
    id: "sch-ods-1",
    serviceId: "svc-ods",
    serviceName: "One-Day Service (ODS)",
    batchName: "ODS Special Fasttrack Monday",
    date: "2026-07-20",
    time: "08:00 - 10:00",
    quota: 10,
    registeredCount: 8,
    status: "Open",
    location: "LINC Executive Lab, Pascasarjana Building 2nd Floor, UMY",
    sessions: ["Session 1: 08:00 - 10:00"]
  },
  {
    id: "sch-toefl-1",
    serviceId: "svc-toefl",
    serviceName: "TOEFL ITP Home Edition",
    batchName: "TOEFL Home Edition Weekend Batch",
    date: "2026-07-25",
    time: "09:00 - 11:30",
    quota: 15,
    registeredCount: 15, // Full, waiting list
    status: "Waiting List",
    location: "Remote ETS Secured Portal (LINC Remote Proctoring)",
    sessions: ["Session 1: 09:00 - 11:30"]
  }
];

export const USERS: User[] = [
  {
    id: "usr-p1",
    name: "Rizky Pratama",
    email: "www.pratamaahdi.com@gmail.com",
    role: UserRole.Participant,
    isActive: true,
    avatarUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80",
    createdAt: "2026-06-01"
  },
  {
    id: "usr-fo",
    name: "Siti Rahmawati",
    email: "fo.linc@umy.ac.id",
    role: UserRole.FrontOffice,
    isActive: true,
    avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
    createdAt: "2026-01-10"
  },
  {
    id: "usr-fin",
    name: "Budi Santoso",
    email: "finance.linc@umy.ac.id",
    role: UserRole.Finance,
    isActive: true,
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
    createdAt: "2026-01-12"
  },
  {
    id: "usr-acad",
    name: "Dewi Lestari",
    email: "academic.linc@umy.ac.id",
    role: UserRole.AcademicStaff,
    isActive: true,
    avatarUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80",
    createdAt: "2026-01-15"
  },
  {
    id: "usr-coord",
    name: "Dr. Muhammad Shiddiq",
    email: "coord.linc@umy.ac.id",
    role: UserRole.TestCoordinator,
    isActive: true,
    avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80",
    createdAt: "2025-11-20"
  },
  {
    id: "usr-sec",
    name: "Novi Amalia",
    email: "secretary.linc@umy.ac.id",
    role: UserRole.Secretary,
    isActive: true,
    avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80",
    createdAt: "2026-01-05"
  },
  {
    id: "usr-dir",
    name: "Prof. Dr. Irfan Wijaya, M.A.",
    email: "director.linc@umy.ac.id",
    role: UserRole.Director,
    isActive: true,
    avatarUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80",
    createdAt: "2025-05-15"
  },
  {
    id: "usr-sa",
    name: "Super Administrator",
    email: "sysadmin.linc@umy.ac.id",
    role: UserRole.SuperAdmin,
    isActive: true,
    avatarUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=150&q=80",
    createdAt: "2025-01-01"
  }
];

export const INITIAL_REGISTRATIONS: Registration[] = [
  {
    id: "reg-1",
    participantId: "usr-p1",
    participantName: "Rizky Pratama",
    participantEmail: "www.pratamaahdi.com@gmail.com",
    serviceId: "svc-cbt",
    serviceName: "Computer Based Test (CBT)",
    scheduleId: "sch-cbt-1",
    scheduleDate: "2026-07-20",
    scheduleTime: "08:00 - 10:00",
    sessionName: "Session 1: 08:00 - 10:00",
    status: RegistrationStatus.Confirmed,
    createdAt: "2026-07-10T10:15:30Z",
    invoiceId: "inv-1",
    eTicketCode: "LINC-CBT-8890A2"
  },
  {
    id: "reg-2",
    participantId: "usr-p2",
    participantName: "Sarah Aliyah",
    participantEmail: "sarah.aliyah@student.umy.ac.id",
    serviceId: "svc-pbt",
    serviceName: "Paper Based Test (PBT)",
    scheduleId: "sch-pbt-1",
    scheduleDate: "2026-07-22",
    scheduleTime: "08:00 - 10:00",
    sessionName: "Session 2: 13:30 - 15:30",
    status: RegistrationStatus.PendingVerification,
    createdAt: "2026-07-12T14:22:00Z",
    invoiceId: "inv-2"
  },
  {
    id: "reg-3",
    participantId: "usr-p3",
    participantName: "Ahmad Maulana",
    participantEmail: "ahmad.m@mail.com",
    serviceId: "svc-oept",
    serviceName: "Online English Proficiency Test (OEPT)",
    scheduleId: "sch-oept-1",
    scheduleDate: "2026-07-23",
    scheduleTime: "13:30 - 15:30",
    sessionName: "Session 2: 13:30 - 15:30",
    status: RegistrationStatus.PendingPayment,
    createdAt: "2026-07-13T09:11:15Z",
    invoiceId: "inv-3"
  },
  {
    id: "reg-4",
    participantId: "usr-p4",
    participantName: "Dina Fitriani",
    participantEmail: "dina.fitri@gmail.com",
    serviceId: "svc-toefl",
    serviceName: "TOEFL ITP Home Edition",
    scheduleId: "sch-toefl-1",
    scheduleDate: "2026-07-25",
    scheduleTime: "09:00 - 11:30",
    sessionName: "Session 1: 09:00 - 11:30",
    status: RegistrationStatus.WaitingList,
    createdAt: "2026-07-13T16:45:00Z",
    invoiceId: "inv-4"
  }
];

export const INITIAL_INVOICES: Invoice[] = [
  {
    id: "inv-1",
    invoiceNumber: "INV-20260710-001",
    registrationId: "reg-1",
    participantName: "Rizky Pratama",
    participantEmail: "www.pratamaahdi.com@gmail.com",
    serviceName: "Computer Based Test (CBT)",
    amount: 175000,
    dueDate: "2026-07-11 10:15",
    status: PaymentStatus.Paid,
    paymentMethod: PaymentMethod.VirtualAccount,
    paymentTime: "2026-07-10 11:30",
    vaNumber: "8823000102938475"
  },
  {
    id: "inv-2",
    invoiceNumber: "INV-20260712-002",
    registrationId: "reg-2",
    participantName: "Sarah Aliyah",
    participantEmail: "sarah.aliyah@student.umy.ac.id",
    serviceName: "Paper Based Test (PBT)",
    amount: 150000,
    dueDate: "2026-07-13 14:22",
    status: PaymentStatus.PendingApproval,
    paymentMethod: PaymentMethod.Transfer,
    paymentTime: "2026-07-12 18:45",
    vaNumber: "9012300055223399"
  },
  {
    id: "inv-3",
    invoiceNumber: "INV-20260713-003",
    registrationId: "reg-3",
    participantName: "Ahmad Maulana",
    participantEmail: "ahmad.m@mail.com",
    serviceName: "Online English Proficiency Test (OEPT)",
    amount: 200000,
    dueDate: "2026-07-14 09:11",
    status: PaymentStatus.Unpaid,
    vaNumber: "8823000109988776"
  },
  {
    id: "inv-4",
    invoiceNumber: "INV-20260713-004",
    registrationId: "reg-4",
    participantName: "Dina Fitriani",
    participantEmail: "dina.fitri@gmail.com",
    serviceName: "TOEFL ITP Home Edition",
    amount: 550000,
    dueDate: "2026-07-14 16:45",
    status: PaymentStatus.Unpaid,
    vaNumber: "8823000105432167"
  }
];

export const INITIAL_CERTIFICATES: Certificate[] = [
  {
    id: "cert-1",
    certificateNumber: "LINC/CERT/2026/06-029",
    registrationId: "reg-past-1",
    participantName: "Rizky Pratama",
    participantEmail: "www.pratamaahdi.com@gmail.com",
    serviceName: "Computer Based Test (CBT)",
    testDate: "2026-06-15",
    scoreListening: 62,
    scoreStructure: 58,
    scoreReading: 60,
    scoreTotal: 560, // mapped to CBT score
    issuedDate: "2026-06-18",
    verificationUrl: "https://my.linc.umy.ac.id/verify/LINC-CERT-2026-06-029",
    qrCodeUrl: "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://my.linc.umy.ac.id/verify/LINC-CERT-2026-06-029"
  },
  {
    id: "cert-2",
    certificateNumber: "LINC/CERT/2026/05-114",
    registrationId: "reg-past-2",
    participantName: "Zackary Wijaya",
    participantEmail: "zackary.w@outlook.com",
    serviceName: "Paper Based Test (PBT)",
    testDate: "2026-05-10",
    scoreListening: 54,
    scoreStructure: 52,
    scoreReading: 50,
    scoreTotal: 520,
    issuedDate: "2026-05-13",
    verificationUrl: "https://my.linc.umy.ac.id/verify/LINC-CERT-2026-05-114",
    qrCodeUrl: "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://my.linc.umy.ac.id/verify/LINC-CERT-2026-05-114"
  }
];

export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  {
    id: "log-1",
    userId: "usr-sa",
    userName: "Super Administrator",
    userRole: UserRole.SuperAdmin,
    action: "USER_AUTHENTICATION",
    details: "Super Admin logged in successfully.",
    ipAddress: "10.150.2.14",
    timestamp: "2026-07-14T08:30:15Z"
  },
  {
    id: "log-2",
    userId: "usr-coord",
    userName: "Dr. Muhammad Shiddiq",
    userRole: UserRole.TestCoordinator,
    action: "SCHEDULE_CREATE",
    details: "Created CBT Test Batch 14 (Batch ID: sch-cbt-1) with 30 slots.",
    ipAddress: "10.150.4.52",
    timestamp: "2026-07-13T10:12:00Z"
  },
  {
    id: "log-3",
    userId: "usr-fin",
    userName: "Budi Santoso",
    userRole: UserRole.Finance,
    action: "PAYMENT_APPROVE",
    details: "Approved bank transfer verification for Sarah Aliyah (Invoice: INV-20260712-002).",
    ipAddress: "10.150.3.11",
    timestamp: "2026-07-13T15:20:44Z"
  }
];

// Helper to initialize LocalStorage with fresh values if not already present
export function initializeLocalStorage() {
  if (typeof window !== "undefined") {
    if (!localStorage.getItem("mylinc_services")) {
      localStorage.setItem("mylinc_services", JSON.stringify(SERVICES));
    }
    if (!localStorage.getItem("mylinc_schedules")) {
      localStorage.setItem("mylinc_schedules", JSON.stringify(INITIAL_SCHEDULES));
    }
    if (!localStorage.getItem("mylinc_users")) {
      localStorage.setItem("mylinc_users", JSON.stringify(USERS));
    }
    if (!localStorage.getItem("mylinc_registrations")) {
      localStorage.setItem("mylinc_registrations", JSON.stringify(INITIAL_REGISTRATIONS));
    }
    if (!localStorage.getItem("mylinc_invoices")) {
      localStorage.setItem("mylinc_invoices", JSON.stringify(INITIAL_INVOICES));
    }
    if (!localStorage.getItem("mylinc_certificates")) {
      localStorage.setItem("mylinc_certificates", JSON.stringify(INITIAL_CERTIFICATES));
    }
    if (!localStorage.getItem("mylinc_audit_logs")) {
      localStorage.setItem("mylinc_audit_logs", JSON.stringify(INITIAL_AUDIT_LOGS));
    }
    if (!localStorage.getItem("mylinc_current_user")) {
      // Default to Participant Rizky Pratama for rich initial testing
      localStorage.setItem("mylinc_current_user", JSON.stringify(USERS[0]));
    }
  }
}

// Accessors with automated state sync
export function getStoredData<T>(key: string, defaultValue: T): T {
  if (typeof window !== "undefined") {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultValue;
  }
  return defaultValue;
}

export function setStoredData<T>(key: string, value: T): void {
  if (typeof window !== "undefined") {
    localStorage.setItem(key, JSON.stringify(value));
  }
}
