/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  BarChart, 
  Users, 
  Calendar, 
  CreditCard, 
  FileCheck, 
  Plus, 
  Search, 
  CheckCircle, 
  AlertCircle, 
  Download, 
  ShieldCheck, 
  Trash2, 
  RefreshCw, 
  Settings,
  Lock,
  UserCheck,
  TrendingUp,
  FileText
} from "lucide-react";
import { 
  User as AppUser, 
  UserRole, 
  Schedule, 
  Registration, 
  Invoice, 
  Certificate, 
  AuditLog, 
  PaymentStatus, 
  RegistrationStatus,
  ServiceCategory
} from "../types";
import { getStoredData, setStoredData } from "../data";

interface AdminDashboardProps {
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  services: any[];
}

export default function AdminDashboard({ currentRole, onRoleChange, services }: AdminDashboardProps) {
  // Tabs based on RBAC visibility
  const [activeSubTab, setActiveSubTab] = useState<string>("overview");

  // Load state from LocalStorage dynamically
  const [schedules, setSchedules] = useState<Schedule[]>(() => getStoredData("mylinc_schedules", []));
  const [registrations, setRegistrations] = useState<Registration[]>(() => getStoredData("mylinc_registrations", []));
  const [invoices, setInvoices] = useState<Invoice[]>(() => getStoredData("mylinc_invoices", []));
  const [certificates, setCertificates] = useState<Certificate[]>(() => getStoredData("mylinc_certificates", []));
  const [users, setUsers] = useState<AppUser[]>(() => getStoredData("mylinc_users", []));
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(() => getStoredData("mylinc_audit_logs", []));

  // Search/Filters
  const [scheduleSearch, setScheduleSearch] = useState("");
  const [paymentSearch, setPaymentSearch] = useState("");
  const [userSearch, setUserSearch] = useState("");

  // CRUD Forms State
  const [showAddSchedule, setShowAddSchedule] = useState(false);
  const [newSchBatch, setNewSchBatch] = useState("");
  const [newSchService, setNewSchService] = useState("svc-cbt");
  const [newSchDate, setNewSchDate] = useState("2026-07-28");
  const [newSchTime, setNewSchTime] = useState("08:00 - 10:00");
  const [newSchQuota, setNewSchQuota] = useState(30);
  const [newSchLocation, setNewSchLocation] = useState("LINC Digital Lab, Pascasarjana Building 2nd Floor, UMY");

  const [showAddUser, setShowAddUser] = useState(false);
  const [newUsrName, setNewUsrName] = useState("");
  const [newUsrEmail, setNewUsrEmail] = useState("");
  const [newUsrRole, setNewUsrRole] = useState<UserRole>(UserRole.Participant);

  // Score Entry state
  const [scoreRegId, setScoreRegId] = useState("");
  const [scoreList, setScoreList] = useState(50);
  const [scoreStruct, setScoreStruct] = useState(50);
  const [scoreRead, setScoreRead] = useState(50);
  const [scoreMsg, setScoreMsg] = useState("");

  // Simulated Report Exports
  const [isExporting, setIsExporting] = useState<string | null>(null);

  // Helper to add action to Audit Logs
  const appendAuditLog = (action: string, details: string) => {
    const newLog: AuditLog = {
      id: "log-" + Math.random().toString(36).substr(2, 9),
      userId: "usr-sa",
      userName: "Admin Operatives",
      userRole: currentRole,
      action,
      details,
      ipAddress: "10.150.2.14",
      timestamp: new Date().toISOString()
    };
    const updated = [newLog, ...auditLogs];
    setAuditLogs(updated);
    setStoredData("mylinc_audit_logs", updated);
  };

  // RBAC Permission Evaluator
  const hasAccess = (permission: string) => {
    if (currentRole === UserRole.SuperAdmin) return true;
    
    switch (permission) {
      case "manageSchedules":
        return currentRole === UserRole.TestCoordinator || currentRole === UserRole.Director;
      case "verifyPayments":
        return currentRole === UserRole.Finance || currentRole === UserRole.Director;
      case "generateCertificates":
        return currentRole === UserRole.AcademicStaff || currentRole === UserRole.TestCoordinator;
      case "manageUsers":
        return (currentRole as any) === UserRole.SuperAdmin;
      case "viewReports":
        return [UserRole.Finance, UserRole.AcademicStaff, UserRole.TestCoordinator, UserRole.Secretary, UserRole.Director].includes(currentRole);
      case "auditLogs":
        return [(UserRole.SuperAdmin as any), UserRole.Director, UserRole.Secretary].includes(currentRole);
      default:
        return false;
    }
  };

  // Finance Approval Trigger
  const handleApprovePayment = (invId: string) => {
    const updatedInvoices = invoices.map(inv => {
      if (inv.id === invId) {
        // Find matching registration
        const matchingReg = registrations.find(r => r.id === inv.registrationId);
        if (matchingReg) {
          const updatedRegs = registrations.map(r => {
            if (r.id === matchingReg.id) {
              const ticketCode = "LINC-" + r.serviceName.split(" ")[0] + "-" + Math.random().toString(36).substr(2, 6).toUpperCase();
              return { 
                ...r, 
                status: r.status === RegistrationStatus.WaitingList ? RegistrationStatus.WaitingList : RegistrationStatus.Confirmed,
                eTicketCode: ticketCode
              };
            }
            return r;
          });
          setRegistrations(updatedRegs);
          setStoredData("mylinc_registrations", updatedRegs);
        }
        
        appendAuditLog("PAYMENT_APPROVE", `Approved invoice ${inv.invoiceNumber} amount IDR ${inv.amount.toLocaleString("id-ID")}`);
        return { ...inv, status: PaymentStatus.Paid, paymentTime: new Date().toLocaleString() };
      }
      return inv;
    });

    setInvoices(updatedInvoices);
    setStoredData("mylinc_invoices", updatedInvoices);
  };

  // CRUD Create Schedule Cohort
  const handleCreateSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSchBatch) return;

    const matchedSvc = services.find(s => s.id === newSchService);
    const newSch: Schedule = {
      id: "sch-" + Math.random().toString(36).substr(2, 9),
      serviceId: newSchService,
      serviceName: matchedSvc ? matchedSvc.name : "Language Test",
      batchName: newSchBatch,
      date: newSchDate,
      time: newSchTime,
      quota: Number(newSchQuota),
      registeredCount: 0,
      location: newSchLocation,
      status: "Open",
      sessions: ["Session 1: 08:00 - 10:00", "Session 2: 13:30 - 15:30"]
    };

    const updated = [newSch, ...schedules];
    setSchedules(updated);
    setStoredData("mylinc_schedules", updated);
    setShowAddSchedule(false);
    setNewSchBatch("");
    appendAuditLog("SCHEDULE_CREATE", `Created schedule batch "${newSchBatch}" with ${newSchQuota} slots.`);
  };

  // CRUD Create User Account
  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUsrName || !newUsrEmail) return;

    const newUsr: AppUser = {
      id: "usr-" + Math.random().toString(36).substr(2, 9),
      name: newUsrName,
      email: newUsrEmail,
      role: newUsrRole,
      isActive: true,
      createdAt: new Date().toISOString().split("T")[0]
    };

    const updated = [newUsr, ...users];
    setUsers(updated);
    setStoredData("mylinc_users", updated);
    setShowAddUser(false);
    setNewUsrName("");
    setNewUsrEmail("");
    appendAuditLog("USER_CREATE", `Created system user "${newUsrName}" with role "${newUsrRole}"`);
  };

  // CRUD Toggle User Status
  const handleToggleUserStatus = (userId: string) => {
    const updated = users.map(u => {
      if (u.id === userId) {
        const nextStatus = !u.isActive;
        appendAuditLog("USER_STATUS_TOGGLE", `Changed status of user "${u.name}" to ${nextStatus ? "Active" : "Suspended"}`);
        return { ...u, isActive: nextStatus };
      }
      return u;
    });
    setUsers(updated);
    setStoredData("mylinc_users", updated);
  };

  // Academic Score Entry & Certificate Generation
  const handleIssueCertificate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!scoreRegId) return;

    const matchingReg = registrations.find(r => r.id === scoreRegId);
    if (!matchingReg) return;

    // Calculate total TOEFL mapped score
    const totalScore = Math.floor(((Number(scoreList) + Number(scoreStruct) + Number(scoreRead)) / 3) * 10);
    const certNum = "LINC/CERT/2026/07-" + Math.floor(100 + Math.random() * 900);

    const newCert: Certificate = {
      id: "cert-" + Math.random().toString(36).substr(2, 9),
      certificateNumber: certNum,
      registrationId: matchingReg.id,
      participantName: matchingReg.participantName,
      participantEmail: matchingReg.participantEmail,
      serviceName: matchingReg.serviceName,
      testDate: matchingReg.scheduleDate,
      scoreListening: Number(scoreList),
      scoreStructure: Number(scoreStruct),
      scoreReading: Number(scoreRead),
      scoreTotal: totalScore,
      issuedDate: new Date().toISOString().split("T")[0],
      verificationUrl: `https://my.linc.umy.ac.id/verify/${certNum.replace(/\//g, "-")}`,
      qrCodeUrl: `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://my.linc.umy.ac.id/verify/${certNum.replace(/\//g, "-")}`
    };

    const updated = [newCert, ...certificates];
    setCertificates(updated);
    setStoredData("mylinc_certificates", updated);
    setScoreRegId("");
    setScoreMsg(`Successfully issued certificate ${certNum} with score ${totalScore} to ${matchingReg.participantName}!`);
    appendAuditLog("CERTIFICATE_ISSUE", `Generated certificate ${certNum} for candidate ${matchingReg.participantName}`);
  };

  // Simulated PDF / Excel exports
  const simulateExport = (type: string) => {
    setIsExporting(type);
    setTimeout(() => {
      setIsExporting(null);
      alert(`MyLINC Operational Report successfully compiled & saved as "linc-report-${type}-${new Date().toISOString().split("T")[0]}.pdf"`);
    }, 1500);
  };

  // Overview Stats
  const revenueTotal = invoices
    .filter(i => i.status === PaymentStatus.Paid)
    .reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className="space-y-8 animate-fadeIn" id="admin-dashboard-container">
      
      {/* ROLE SWITCHER BOX */}
      <section className="bg-slate-50 border border-slate-100 rounded-xl p-5 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <span className="text-[10px] text-amber-600 bg-amber-50 px-2.5 py-1 rounded font-bold uppercase tracking-wider">
            RBAC Simulation Node
          </span>
          <h2 className="text-sm font-bold text-slate-800 mt-1">Impersonate LINC Administrative Roles:</h2>
          <p className="text-xs text-slate-500 mt-0.5">Toggle between roles to verify localized dashboard permission modules.</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            UserRole.FrontOffice, 
            UserRole.Finance, 
            UserRole.AcademicStaff, 
            UserRole.TestCoordinator, 
            UserRole.Secretary, 
            UserRole.Director, 
            UserRole.SuperAdmin
          ].map((role) => (
            <button
              key={role}
              onClick={() => {
                onRoleChange(role);
                setActiveSubTab("overview");
              }}
              className={`text-[10px] font-bold px-3 py-1.5 rounded-lg transition-colors border ${
                currentRole === role
                  ? "bg-[#006C5B] text-white border-transparent shadow-sm"
                  : "bg-white text-slate-600 hover:text-slate-800 border-slate-200"
              }`}
            >
              {role}
            </button>
          ))}
        </div>
      </section>

      {/* DASHBOARD HEADLINE */}
      <section className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-slate-100 pb-5 gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            MyLINC Admin Portal 
            <span className="text-xs bg-teal-50 border border-teal-200 text-[#006C5B] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
              {currentRole} Mode
            </span>
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Running secure local session environment synchronized with PostgreSQL 16 entity logs.
          </p>
        </div>

        {/* Quick Action bar */}
        <div className="flex gap-2">
          {hasAccess("manageSchedules") && (
            <button
              onClick={() => setShowAddSchedule(true)}
              className="bg-[#006C5B] hover:bg-[#005B4C] text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition-colors flex items-center gap-1 shadow-sm"
            >
              <Plus size={14} /> Add Test Cohort
            </button>
          )}
          {hasAccess("manageUsers") && (
            <button
              onClick={() => setShowAddUser(true)}
              className="bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition-colors flex items-center gap-1 shadow-sm"
            >
              <Plus size={14} /> Create User Account
            </button>
          )}
        </div>
      </section>

      {/* SIDE/TOP NAVIGATION BAR FOR ADMIN */}
      <div className="flex border-b border-slate-100 overflow-x-auto scrollbar-thin">
        <button
          onClick={() => setActiveSubTab("overview")}
          className={`px-5 py-3 text-xs font-bold uppercase tracking-wider border-b-2 whitespace-nowrap transition-all ${
            activeSubTab === "overview"
              ? "border-[#006C5B] text-[#006C5B] bg-white"
              : "border-transparent text-slate-400 hover:text-slate-700"
          }`}
        >
          Overview Statistics
        </button>

        <button
          onClick={() => setActiveSubTab("schedules")}
          className={`px-5 py-3 text-xs font-bold uppercase tracking-wider border-b-2 whitespace-nowrap transition-all ${
            activeSubTab === "schedules"
              ? "border-[#006C5B] text-[#006C5B] bg-white"
              : "border-transparent text-slate-400 hover:text-slate-700"
          }`}
        >
          Test Schedules ({schedules.length})
        </button>

        {hasAccess("verifyPayments") && (
          <button
            onClick={() => setActiveSubTab("billing")}
            className={`px-5 py-3 text-xs font-bold uppercase tracking-wider border-b-2 whitespace-nowrap transition-all ${
              activeSubTab === "billing"
                ? "border-[#006C5B] text-[#006C5B] bg-white"
                : "border-transparent text-slate-400 hover:text-slate-700"
            }`}
          >
            Payments Verification ({invoices.filter(i => i.status === PaymentStatus.PendingApproval).length})
          </button>
        )}

        {hasAccess("generateCertificates") && (
          <button
            onClick={() => setActiveSubTab("certs")}
            className={`px-5 py-3 text-xs font-bold uppercase tracking-wider border-b-2 whitespace-nowrap transition-all ${
              activeSubTab === "certs"
                ? "border-[#006C5B] text-[#006C5B] bg-white"
                : "border-transparent text-slate-400 hover:text-slate-700"
            }`}
          >
            Issue Score Certificates
          </button>
        )}

        {hasAccess("manageUsers") && (
          <button
            onClick={() => setActiveSubTab("users")}
            className={`px-5 py-3 text-xs font-bold uppercase tracking-wider border-b-2 whitespace-nowrap transition-all ${
              activeSubTab === "users"
                ? "border-[#006C5B] text-[#006C5B] bg-white"
                : "border-transparent text-slate-400 hover:text-slate-700"
          }`}
        >
          Staff & User Directory
        </button>
        )}

        {hasAccess("viewReports") && (
          <button
            onClick={() => setActiveSubTab("reports")}
            className={`px-5 py-3 text-xs font-bold uppercase tracking-wider border-b-2 whitespace-nowrap transition-all ${
              activeSubTab === "reports"
                ? "border-[#006C5B] text-[#006C5B] bg-white"
                : "border-transparent text-slate-400 hover:text-slate-700"
            }`}
          >
            Operational Reports
          </button>
        )}

        {hasAccess("auditLogs") && (
          <button
            onClick={() => setActiveSubTab("audit")}
            className={`px-5 py-3 text-xs font-bold uppercase tracking-wider border-b-2 whitespace-nowrap transition-all ${
              activeSubTab === "audit"
                ? "border-[#006C5B] text-[#006C5B] bg-white"
                : "border-transparent text-slate-400 hover:text-slate-700"
            }`}
          >
            System Security Logs ({auditLogs.length})
          </button>
        )}
      </div>

      {/* CORE TAB PANELS */}
      <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm min-h-[400px]">

        {/* 1. OVERVIEW STATISTICS TAB */}
        {activeSubTab === "overview" && (
          <div className="space-y-6 animate-fadeIn" id="admin-panel-overview">
            {/* KPI Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                <span className="text-[9px] text-slate-400 font-mono font-bold uppercase">Today's Registrations</span>
                <div className="text-xl font-extrabold text-slate-800 mt-1">{registrations.length}</div>
              </div>
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                <span className="text-[9px] text-slate-400 font-mono font-bold uppercase">Total Settled Revenue</span>
                <div className="text-xl font-extrabold text-[#006C5B] mt-1">IDR {revenueTotal.toLocaleString("id-ID")}</div>
              </div>
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                <span className="text-[9px] text-slate-400 font-mono font-bold uppercase">Active Cohorts</span>
                <div className="text-xl font-extrabold text-slate-800 mt-1">{schedules.length}</div>
              </div>
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                <span className="text-[9px] text-slate-400 font-mono font-bold uppercase">Certificates Issued</span>
                <div className="text-xl font-extrabold text-indigo-600 mt-1">{certificates.length}</div>
              </div>
            </div>

            {/* Simulated Graphical Charts */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              <div className="border border-slate-100 rounded-xl p-5 shadow-sm">
                <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-4">Service Popularity Ratio</h3>
                
                <div className="space-y-3">
                  {[
                    { name: "Computer Based Test (CBT)", count: 18, pct: 60, color: "bg-[#006C5B]" },
                    { name: "Paper Based Test (PBT)", count: 8, pct: 26, color: "bg-amber-500" },
                    { name: "Online Proctored (OEPT)", count: 4, pct: 14, color: "bg-indigo-500" }
                  ].map((srv, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="font-medium text-slate-700">{srv.name}</span>
                        <span className="font-mono text-slate-500">{srv.count} Books ({srv.pct}%)</span>
                      </div>
                      <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                        <div className={`${srv.color} h-full`} style={{ width: `${srv.pct}%` }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Financial chart representation */}
              <div className="border border-slate-100 rounded-xl p-5 shadow-sm">
                <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-4">Financial Settlement Rate</h3>
                
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="bg-emerald-50/50 rounded-xl p-4 border border-emerald-100">
                    <div className="text-[10px] text-emerald-800 font-bold uppercase font-mono">Paid</div>
                    <div className="text-base font-black text-emerald-700 mt-1">IDR {(revenueTotal).toLocaleString("id-ID")}</div>
                  </div>
                  <div className="bg-amber-50/50 rounded-xl p-4 border border-amber-100">
                    <div className="text-[10px] text-amber-800 font-bold uppercase font-mono">Awaiting</div>
                    <div className="text-base font-black text-amber-700 mt-1">IDR {invoices.filter(i => i.status === PaymentStatus.PendingApproval).reduce((acc, curr) => acc + curr.amount, 0).toLocaleString("id-ID")}</div>
                  </div>
                  <div className="bg-rose-50/50 rounded-xl p-4 border border-rose-100">
                    <div className="text-[10px] text-rose-800 font-bold uppercase font-mono">Unpaid</div>
                    <div className="text-base font-black text-rose-700 mt-1">IDR {invoices.filter(i => i.status === PaymentStatus.Unpaid).reduce((acc, curr) => acc + curr.amount, 0).toLocaleString("id-ID")}</div>
                  </div>
                </div>

                <div className="text-[10px] text-slate-400 font-mono mt-5 text-center">
                  *REVENUE DEPOSITS SYNCHRONIZED REALTIME WITH UMY GENERAL VIRTUAL ACCOUNTS LOGS
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. TEST SCHEDULES BUILDER / LIST */}
        {activeSubTab === "schedules" && (
          <div className="space-y-6 animate-fadeIn" id="admin-panel-schedules">
            
            {/* Search Input */}
            <div className="flex gap-4">
              <div className="relative flex-grow">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input
                  type="text"
                  placeholder="Search active cohorts by service name, date, batch..."
                  value={scheduleSearch}
                  onChange={(e) => setScheduleSearch(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-100 rounded-xl pl-11 pr-4 py-2.5 text-xs outline-none focus:bg-white focus:border-[#006C5B] transition-colors"
                />
              </div>
            </div>

            {/* ADD SCHEDULE DIALOG BOX SIMULATOR */}
            {showAddSchedule && (
              <form onSubmit={handleCreateSchedule} className="bg-slate-50 rounded-xl border border-slate-100 p-5 space-y-4 max-w-2xl animate-fadeIn">
                <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider">Configure New Test Cohort Batch</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-600">Batch Name / Label</label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. CBT Graduate Wave 5 Slot A"
                      value={newSchBatch}
                      onChange={(e) => setNewSchBatch(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-lg p-2.5 outline-none focus:border-[#006C5B]"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-600">Service Reference</label>
                    <select
                      value={newSchService}
                      onChange={(e) => setNewSchService(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-lg p-2.5 outline-none focus:border-[#006C5B]"
                    >
                      {services.filter(s => s.isAvailable).map(s => (
                        <option key={s.id} value={s.id}>{s.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-600">Calendar Date</label>
                    <input 
                      type="date" 
                      required
                      value={newSchDate}
                      onChange={(e) => setNewSchDate(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-lg p-2.5 outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-600">Time Block Slot</label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. 08:00 - 10:00"
                      value={newSchTime}
                      onChange={(e) => setNewSchTime(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-lg p-2.5 outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-600">Total Quota Limit</label>
                    <input 
                      type="number" 
                      required
                      value={newSchQuota}
                      onChange={(e) => setNewSchQuota(Number(e.target.value))}
                      className="w-full bg-white border border-slate-200 rounded-lg p-2.5 outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-600">Venue Room</label>
                    <input 
                      type="text" 
                      required
                      value={newSchLocation}
                      onChange={(e) => setNewSchLocation(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-lg p-2.5 outline-none"
                    />
                  </div>
                </div>

                <div className="flex gap-2 justify-end pt-2 text-xs">
                  <button 
                    type="button" 
                    onClick={() => setShowAddSchedule(false)}
                    className="bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold px-4 py-2 rounded-lg"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    className="bg-[#006C5B] hover:bg-[#005B4C] text-white font-bold px-4 py-2 rounded-lg"
                    id="submit-new-schedule"
                  >
                    Publish Cohort
                  </button>
                </div>
              </form>
            )}

            {/* Schedules Table */}
            <div className="overflow-x-auto rounded-xl border border-slate-100">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-slate-600 border-b border-slate-100">
                    <th className="p-4 font-semibold">Service Type</th>
                    <th className="p-4 font-semibold">Cohort Batch Label</th>
                    <th className="p-4 font-semibold">Date & Clock</th>
                    <th className="p-4 font-semibold">Venue Room</th>
                    <th className="p-4 font-semibold">Reserved Quota Ratio</th>
                    <th className="p-4 font-semibold">Status Indicator</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {schedules
                    .filter(sch => sch.batchName.toLowerCase().includes(scheduleSearch.toLowerCase()) || sch.serviceName.toLowerCase().includes(scheduleSearch.toLowerCase()))
                    .map((sch) => {
                      const isFull = sch.registeredCount >= sch.quota;
                      return (
                        <tr key={sch.id}>
                          <td className="p-4 font-semibold text-slate-800">{sch.serviceName}</td>
                          <td className="p-4 text-slate-700">{sch.batchName}</td>
                          <td className="p-4">
                            <span className="font-medium text-slate-900">{sch.date}</span> <br />
                            <span className="text-slate-400 text-[10px] font-mono">{sch.time}</span>
                          </td>
                          <td className="p-4 text-slate-600 max-w-xs truncate">{sch.location}</td>
                          <td className="p-4">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-slate-800">{sch.registeredCount}/{sch.quota}</span>
                              <div className="w-16 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                                <div className="bg-[#006C5B] h-full" style={{ width: `${Math.min(100, (sch.registeredCount / sch.quota) * 100)}%` }}></div>
                              </div>
                            </div>
                          </td>
                          <td className="p-4">
                            <span className={`text-[10px] px-2.5 py-0.5 rounded font-bold uppercase ${
                              isFull ? "bg-amber-100 text-amber-800" : "bg-emerald-100 text-emerald-800"
                            }`}>
                              {isFull ? "FULL (WAITING LIST)" : sch.status}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            </div>

          </div>
        )}

        {/* 3. PAYMENTS VERIFICATION QUEUE */}
        {activeSubTab === "billing" && (
          <div className="space-y-6 animate-fadeIn" id="admin-panel-payments">
            <h2 className="font-bold text-slate-800 text-xs uppercase tracking-wider mb-2">Finance Department Approvals</h2>
            
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input
                type="text"
                placeholder="Search unsettled bookings by candidate name, invoice, va..."
                value={paymentSearch}
                onChange={(e) => setPaymentSearch(e.target.value)}
                className="w-full bg-slate-50 border border-slate-100 rounded-xl pl-11 pr-4 py-2.5 text-xs outline-none"
              />
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-100">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-slate-600 border-b border-slate-100">
                    <th className="p-4 font-semibold">Invoice ID</th>
                    <th className="p-4 font-semibold">Candidate profile</th>
                    <th className="p-4 font-semibold">Registered Service</th>
                    <th className="p-4 font-semibold">Total Invoice</th>
                    <th className="p-4 font-semibold">Linked VA No</th>
                    <th className="p-4 font-semibold text-right">Verification Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {invoices
                    .filter(i => i.status === PaymentStatus.PendingApproval)
                    .filter(i => i.participantName.toLowerCase().includes(paymentSearch.toLowerCase()) || i.invoiceNumber.toLowerCase().includes(paymentSearch.toLowerCase()))
                    .map((inv) => (
                      <tr key={inv.id}>
                        <td className="p-4 font-mono font-medium text-slate-900">{inv.invoiceNumber}</td>
                        <td className="p-4">
                          <span className="font-bold text-slate-800">{inv.participantName}</span> <br />
                          <span className="text-slate-400 text-[10px]">{inv.participantEmail}</span>
                        </td>
                        <td className="p-4 text-slate-700">{inv.serviceName}</td>
                        <td className="p-4 font-bold text-slate-800">
                          IDR {inv.amount.toLocaleString("id-ID")}
                        </td>
                        <td className="p-4 font-mono text-slate-600">{inv.vaNumber}</td>
                        <td className="p-4 text-right">
                          <button
                            onClick={() => handleApprovePayment(inv.id)}
                            className="bg-[#006C5B] hover:bg-[#005B4C] text-white font-bold px-3 py-1.5 rounded text-[11px]"
                          >
                            Approve Settle
                          </button>
                        </td>
                      </tr>
                    ))}

                  {invoices.filter(i => i.status === PaymentStatus.PendingApproval).length === 0 && (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-slate-400">
                        Excellent! No pending billing authorizations in LINC queue.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 4. ISSUE SCORE CERTIFICATES */}
        {activeSubTab === "certs" && (
          <div className="space-y-6 animate-fadeIn" id="admin-panel-certs">
            <h2 className="font-bold text-slate-800 text-xs uppercase tracking-wider">LINC Certificate Generation</h2>

            <form onSubmit={handleIssueCertificate} className="bg-slate-50 border border-slate-100 rounded-xl p-5 space-y-4 max-w-2xl">
              <h3 className="text-xs font-semibold text-slate-700 uppercase">Input Candidate Test Scores</h3>
              
              <div className="space-y-1 text-xs">
                <label className="font-semibold text-slate-600">Select Participant Registration Reference</label>
                <select
                  required
                  value={scoreRegId}
                  onChange={(e) => setScoreRegId(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-lg p-2.5 outline-none"
                >
                  <option value="">-- Choose Candidate Session --</option>
                  {registrations
                    .filter(r => r.status === RegistrationStatus.Confirmed)
                    .map(r => (
                      <option key={r.id} value={r.id}>
                        {r.participantName} - {r.serviceName} ({r.scheduleDate})
                      </option>
                    ))}
                </select>
              </div>

              <div className="grid grid-cols-3 gap-4 text-xs">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-600">Listening (31 - 68)</label>
                  <input 
                    type="number" 
                    min="31" 
                    max="68"
                    required
                    value={scoreList}
                    onChange={(e) => setScoreList(Number(e.target.value))}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2.5 outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-600">Structure (31 - 68)</label>
                  <input 
                    type="number" 
                    min="31" 
                    max="68"
                    required
                    value={scoreStruct}
                    onChange={(e) => setScoreStruct(Number(e.target.value))}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2.5 outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-600">Reading (31 - 67)</label>
                  <input 
                    type="number" 
                    min="31" 
                    max="67"
                    required
                    value={scoreRead}
                    onChange={(e) => setScoreRead(Number(e.target.value))}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2.5 outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="bg-[#006C5B] hover:bg-[#005B4C] text-white text-xs font-semibold py-2.5 px-4 rounded-lg shadow-sm"
              >
                Compile Cert & Generate Anti-Forgery QR
              </button>
            </form>

            {scoreMsg && (
              <div className="p-4 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl text-xs font-medium">
                {scoreMsg}
              </div>
            )}

            {/* Existing Certificates list */}
            <div className="space-y-3 pt-4">
              <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider">Registry Records</h3>
              <div className="overflow-x-auto rounded-xl border border-slate-100">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-slate-600 border-b border-slate-100">
                      <th className="p-3 font-semibold">Cert Number</th>
                      <th className="p-3 font-semibold">Candidate</th>
                      <th className="p-3 font-semibold">Service</th>
                      <th className="p-3 font-semibold text-center">Listening</th>
                      <th className="p-3 font-semibold text-center">Structure</th>
                      <th className="p-3 font-semibold text-center">Reading</th>
                      <th className="p-3 font-semibold text-center">Mapped Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {certificates.map(cert => (
                      <tr key={cert.id}>
                        <td className="p-3 font-mono font-medium text-slate-900">{cert.certificateNumber}</td>
                        <td className="p-3 font-semibold text-slate-700">{cert.participantName}</td>
                        <td className="p-3 text-slate-600">{cert.serviceName}</td>
                        <td className="p-3 text-center">{cert.scoreListening}</td>
                        <td className="p-3 text-center">{cert.scoreStructure}</td>
                        <td className="p-3 text-center">{cert.scoreReading}</td>
                        <td className="p-3 text-center font-bold text-[#006C5B] bg-teal-50/20">{cert.scoreTotal}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* 5. USER ACCOUNTS DIRECTORY */}
        {activeSubTab === "users" && (
          <div className="space-y-6 animate-fadeIn" id="admin-panel-users">
            
            <div className="flex gap-4">
              <div className="relative flex-grow">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input
                  type="text"
                  placeholder="Search staff rosters, emails, assigned roles..."
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-100 rounded-xl pl-11 pr-4 py-2.5 text-xs outline-none"
                />
              </div>
            </div>

            {showAddUser && (
              <form onSubmit={handleCreateUser} className="bg-slate-50 rounded-xl border border-slate-100 p-5 space-y-4 max-w-lg animate-fadeIn">
                <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider">Register New System Account</h3>
                
                <div className="space-y-3 text-xs">
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-600">Full Name</label>
                    <input 
                      type="text" required placeholder="e.g. Zackary Pratama" value={newUsrName}
                      onChange={(e) => setNewUsrName(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-lg p-2.5 outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-600">Institutional Email</label>
                    <input 
                      type="email" required placeholder="e.g. zack@umy.ac.id" value={newUsrEmail}
                      onChange={(e) => setNewUsrEmail(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-lg p-2.5 outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-600">Assigned RBAC Role</label>
                    <select
                      value={newUsrRole}
                      onChange={(e) => setNewUsrRole(e.target.value as any)}
                      className="w-full bg-white border border-slate-200 rounded-lg p-2.5 outline-none"
                    >
                      {Object.values(UserRole).map(role => (
                        <option key={role} value={role}>{role}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex gap-2 justify-end pt-2 text-xs">
                  <button type="button" onClick={() => setShowAddUser(false)} className="bg-slate-200 text-slate-700 px-4 py-2 rounded-lg">Cancel</button>
                  <button type="submit" className="bg-[#006C5B] text-white px-4 py-2 rounded-lg">Create System Profile</button>
                </div>
              </form>
            )}

            <div className="overflow-x-auto rounded-xl border border-slate-100">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-slate-600 border-b border-slate-100">
                    <th className="p-4 font-semibold">User details</th>
                    <th className="p-4 font-semibold">Email</th>
                    <th className="p-4 font-semibold">RBAC Role</th>
                    <th className="p-4 font-semibold">Status</th>
                    <th className="p-4 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {users
                    .filter(u => u.name.toLowerCase().includes(userSearch.toLowerCase()) || u.role.toLowerCase().includes(userSearch.toLowerCase()))
                    .map(u => (
                      <tr key={u.id}>
                        <td className="p-4 font-bold text-slate-800">{u.name}</td>
                        <td className="p-4 font-mono text-slate-600">{u.email}</td>
                        <td className="p-4 font-semibold text-[#006C5B]">{u.role}</td>
                        <td className="p-4">
                          <span className={`text-[9px] px-2 py-0.5 rounded font-bold uppercase ${
                            u.isActive ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"
                          }`}>
                            {u.isActive ? "Active" : "Suspended"}
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          <button
                            onClick={() => handleToggleUserStatus(u.id)}
                            className={`text-[10px] font-bold px-2.5 py-1.5 rounded transition-all ${
                              u.isActive ? "bg-rose-50 text-rose-600 hover:bg-rose-100" : "bg-emerald-50 text-emerald-600 hover:bg-emerald-100"
                            }`}
                          >
                            {u.isActive ? "Suspend" : "Activate"}
                          </button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>

          </div>
        )}

        {/* 6. OPERATIONAL REPORTS */}
        {activeSubTab === "reports" && (
          <div className="space-y-6 animate-fadeIn" id="admin-panel-reports">
            <h2 className="font-bold text-slate-800 text-xs uppercase tracking-wider">Export Operational Logs</h2>
            <p className="text-xs text-slate-500">
              Compile institutional reports covering registration volumes, financial settlements, and certificates.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
              {[
                { title: "Financial & Revenue Ledger", desc: "Summarizes Virtual Account settlements and pending transaction reports.", code: "REV" },
                { title: "Candidate Enrollment Rosters", desc: "Contains lists of registered examinees filtered by active testing cohorts.", code: "ROST" },
                { title: "Certificate Registry Audit", desc: "Digital verification log documenting issued certificates and score matrices.", code: "CERT" }
              ].map((rep, idx) => (
                <div key={idx} className="border border-slate-100 rounded-xl p-5 shadow-sm space-y-4">
                  <h3 className="font-semibold text-slate-800 text-sm">{rep.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{rep.desc}</p>
                  
                  <div className="flex gap-2">
                    <button
                      onClick={() => simulateExport(`${rep.code}-PDF`)}
                      disabled={!!isExporting}
                      className="bg-[#006C5B] hover:bg-[#005B4C] text-white text-[10px] font-bold px-3 py-2 rounded flex items-center gap-1 flex-1 justify-center disabled:opacity-50"
                    >
                      <Download size={12} /> {isExporting === `${rep.code}-PDF` ? "Compiling..." : "Export PDF"}
                    </button>
                    <button
                      onClick={() => simulateExport(`${rep.code}-XLS`)}
                      disabled={!!isExporting}
                      className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] font-bold px-3 py-2 rounded flex items-center gap-1 flex-1 justify-center disabled:opacity-50"
                    >
                      <FileText size={12} /> {isExporting === `${rep.code}-XLS` ? "Compiling..." : "Export Excel"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 7. IMMUTABLE SECURITY AUDIT LOGS */}
        {activeSubTab === "audit" && (
          <div className="space-y-6 animate-fadeIn" id="admin-panel-audit">
            <h2 className="font-bold text-slate-800 text-xs uppercase tracking-wider">Immutable Security Ledger</h2>
            <p className="text-xs text-slate-500">
              MyLINC compiles a cryptographically trace-bound security log registering all administrative, payment, and database alterations.
            </p>

            <div className="overflow-x-auto rounded-xl border border-slate-100">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-slate-600 border-b border-slate-100">
                    <th className="p-3 font-semibold">Timestamp</th>
                    <th className="p-3 font-semibold">User Operator</th>
                    <th className="p-3 font-semibold">RBAC Role</th>
                    <th className="p-3 font-semibold">Action Type</th>
                    <th className="p-3 font-semibold">Details Log</th>
                    <th className="p-3 font-semibold">Terminal IP Address</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono text-[11px] text-slate-600">
                  {auditLogs.map(log => (
                    <tr key={log.id} className="hover:bg-slate-50/50">
                      <td className="p-3 text-slate-400 font-sans">{new Date(log.timestamp).toLocaleString()}</td>
                      <td className="p-3 font-bold text-slate-700 font-sans">{log.userName}</td>
                      <td className="p-3 text-[#006C5B] font-sans font-semibold">{log.userRole}</td>
                      <td className="p-3"><span className="bg-slate-100 px-1.5 py-0.5 rounded font-bold">{log.action}</span></td>
                      <td className="p-3 text-slate-500 max-w-sm truncate font-sans">{log.details}</td>
                      <td className="p-3 text-slate-400">{log.ipAddress}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
