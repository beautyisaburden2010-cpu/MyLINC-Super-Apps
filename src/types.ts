/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum UserRole {
  Participant = "Participant",
  FrontOffice = "Front Office",
  Finance = "Finance",
  AcademicStaff = "Academic Staff",
  TestCoordinator = "Test Coordinator",
  Secretary = "Secretary",
  Director = "Director",
  SuperAdmin = "Super Administrator"
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  isActive: boolean;
  avatarUrl?: string;
  createdAt: string;
}

export enum ServiceCategory {
  LanguageTest = "Language Test",
  Course = "Course",
  Translation = "Translation",
  Proofreading = "Proofreading"
}

export enum TestType {
  PBT = "Paper Based Test (PBT)",
  CBT = "Computer Based Test (CBT)",
  OEPT = "Online English Proficiency Test (OEPT)",
  ODS = "One-Day Service (ODS)",
  TOEFL_ITP = "TOEFL ITP Home Edition"
}

export interface Service {
  id: string;
  name: string;
  code: string;
  category: ServiceCategory;
  type?: TestType;
  price: number;
  description: string;
  isAvailable: boolean;
  features: string[];
}

export interface Schedule {
  id: string;
  serviceId: string;
  serviceName: string;
  batchName: string;
  date: string;
  time: string;
  quota: number;
  registeredCount: number;
  location: string;
  status: "Open" | "Full" | "Waiting List" | "Closed";
  sessions: string[]; // e.g. ["Session 1: 08:00 - 10:00", "Session 2: 10:30 - 12:30"]
}

export enum PaymentMethod {
  VirtualAccount = "Virtual Account (VA)",
  Transfer = "Bank Transfer",
  QRIS = "QRIS (Future)",
  EWallet = "E-Wallet (Future)"
}

export enum PaymentStatus {
  Unpaid = "Unpaid",
  PendingApproval = "Pending Approval",
  Paid = "Paid",
  Refunded = "Refunded",
  Expired = "Expired"
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  registrationId: string;
  participantName: string;
  participantEmail: string;
  serviceName: string;
  amount: number;
  dueDate: string;
  status: PaymentStatus;
  paymentMethod?: PaymentMethod;
  paymentTime?: string;
  vaNumber?: string;
}

export enum RegistrationStatus {
  PendingPayment = "Pending Payment",
  PendingVerification = "Pending Verification",
  Confirmed = "Confirmed",
  WaitingList = "Waiting List",
  Cancelled = "Cancelled"
}

export interface Registration {
  id: string;
  participantId: string;
  participantName: string;
  participantEmail: string;
  serviceId: string;
  serviceName: string;
  scheduleId: string;
  scheduleDate: string;
  scheduleTime: string;
  sessionName: string;
  status: RegistrationStatus;
  createdAt: string;
  invoiceId?: string;
  eTicketCode?: string;
}

export interface Certificate {
  id: string;
  certificateNumber: string;
  registrationId: string;
  participantName: string;
  participantEmail: string;
  serviceName: string;
  testDate: string;
  scoreListening: number;
  scoreStructure: number;
  scoreReading: number;
  scoreTotal: number;
  issuedDate: string;
  verificationUrl: string;
  qrCodeUrl: string;
}

export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  userRole: UserRole;
  action: string;
  details: string;
  ipAddress: string;
  timestamp: string;
}

export interface RolePermission {
  role: UserRole;
  permissions: {
    canRegisterTest: boolean;
    canViewSchedules: boolean;
    canManageSchedules: boolean;
    canVerifyPayments: boolean;
    canManageUsers: boolean;
    canManageRoles: boolean;
    canViewReports: boolean;
    canGenerateCertificates: boolean;
    canAuditLogs: boolean;
  };
}
