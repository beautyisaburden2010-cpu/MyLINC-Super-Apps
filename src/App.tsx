/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  Globe, 
  User, 
  Settings, 
  ShieldCheck, 
  FileText, 
  BookOpen, 
  Award, 
  Menu, 
  X, 
  Bell, 
  RefreshCw,
  LogOut
} from "lucide-react";
import { 
  initializeLocalStorage, 
  getStoredData, 
  setStoredData 
} from "./data";
import { 
  User as AppUser, 
  UserRole, 
  Service, 
  Schedule, 
  Registration, 
  Invoice, 
  Certificate, 
  PaymentStatus 
} from "./types";
import { translations, LanguageCode } from "./lib/translations";

// Import custom sub-modules
import LandingPage from "./components/LandingPage";
import RegistrationStepper from "./components/RegistrationStepper";
import CustomerDashboard from "./components/CustomerDashboard";
import AdminDashboard from "./components/AdminDashboard";
import CertificateVerifier from "./components/CertificateVerifier";
import DocumentationHub from "./components/DocumentationHub";

export default function App() {
  // Navigation View Router
  const [view, setView] = useState<"landing" | "register" | "participant" | "admin" | "verify" | "docs">("landing");
  
  // Selected Language: English ("en"), Bahasa Indonesia ("id"), Arabic ("ar")
  const [lang, setLang] = useState<LanguageCode>(() => {
    return (localStorage.getItem("mylinc_lang") as LanguageCode) || "en";
  });

  const t = translations[lang];

  useEffect(() => {
    localStorage.setItem("mylinc_lang", lang);
  }, [lang]);
  
  // Refresher hook to force-update state from LocalStorage
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  // Loaded database arrays
  const [currentUser, setCurrentUser] = useState<AppUser | null>(null);
  const [services, setServices] = useState<Service[]>([]);
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [certificates, setCertificates] = useState<Certificate[]>([]);

  // Selection forwards for Stepper redirection
  const [forwardServiceId, setForwardServiceId] = useState<string | undefined>(undefined);
  const [forwardScheduleId, setForwardScheduleId] = useState<string | undefined>(undefined);

  // Administrative Role state
  const [adminImpersonatedRole, setAdminImpersonatedRole] = useState<UserRole>(UserRole.SuperAdmin);

  // Mobile menu control
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Initialize DB on component mount
  useEffect(() => {
    initializeLocalStorage();
    reloadState();
  }, [refreshTrigger]);

  const reloadState = () => {
    setCurrentUser(getStoredData<AppUser | null>("mylinc_current_user", null));
    setServices(getStoredData<Service[]>("mylinc_services", []));
    setSchedules(getStoredData<Schedule[]>("mylinc_schedules", []));
    setRegistrations(getStoredData<Registration[]>("mylinc_registrations", []));
    setInvoices(getStoredData<Invoice[]>("mylinc_invoices", []));
    setCertificates(getStoredData<Certificate[]>("mylinc_certificates", []));
  };

  // Stepper forward trigger
  const handleStartRegistration = (serviceId: string, scheduleId?: string) => {
    setForwardServiceId(serviceId);
    setForwardScheduleId(scheduleId);
    setView("register");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Simulation handler: switch logged-in profile
  const handleUserImpersonate = (role: UserRole) => {
    const globalUsers = getStoredData<AppUser[]>("mylinc_users", []);
    const foundUser = globalUsers.find(u => u.role === role);
    if (foundUser) {
      setCurrentUser(foundUser);
      setStoredData("mylinc_current_user", foundUser);
      reloadState();
      
      // Automatic route mapping
      if (role === UserRole.Participant) {
        setView("participant");
      } else {
        setAdminImpersonatedRole(role);
        setView("admin");
      }
    }
  };

  // Simulate payment settle trigger from customer dashboard
  const handleSettleInvoice = (invoiceId: string) => {
    const globalInvs = getStoredData<Invoice[]>("mylinc_invoices", []);
    const updatedInvs = globalInvs.map(inv => {
      if (inv.id === invoiceId) {
        // Confirm booking linked to this invoice
        const globalRegs = getStoredData<Registration[]>("mylinc_registrations", []);
        const updatedRegs = globalRegs.map(reg => {
          if (reg.id === inv.registrationId) {
            const ticketCode = "LINC-" + reg.serviceName.split(" ")[0] + "-" + Math.random().toString(36).substr(2, 6).toUpperCase();
            return { ...reg, status: "Confirmed" as any, eTicketCode: ticketCode };
          }
          return reg;
        });
        setStoredData("mylinc_registrations", updatedRegs);

        return {
          ...inv,
          status: PaymentStatus.Paid,
          paymentMethod: "Virtual Account (VA)" as any,
          paymentTime: new Date().toLocaleString()
        };
      }
      return inv;
    });

    setStoredData("mylinc_invoices", updatedInvs);
    setRefreshTrigger(prev => prev + 1);
    alert("Simulation: VA transaction successfully completed via virtual banking logs!");
  };

  return (
    <div className="min-h-screen bg-[#F4F7F6] text-[#2D3436] flex flex-col font-sans" id="app_root" dir={t.dir}>
      
      {/* 1. TOP UTILITY HEADER (Quick Role impersonation control for workspace evaluation) */}
      <div className="bg-slate-900 text-slate-300 text-[11px] font-medium py-2 px-4 border-b border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-2 z-50">
        <div className="flex items-center gap-2">
          <span className="bg-[#D4AF37] text-slate-900 font-extrabold px-2 py-0.5 rounded-sm uppercase tracking-wider text-[9px]">
            UMY DEV PORTAL
          </span>
          <span>Switch User Workspace Role:</span>
        </div>
        <div className="flex gap-2 flex-wrap justify-center">
          <button
            onClick={() => handleUserImpersonate(UserRole.Participant)}
            className={`px-2.5 py-0.5 rounded transition-all ${
              currentUser?.role === UserRole.Participant
                ? "bg-[#D4AF37] text-slate-900 font-bold"
                : "bg-slate-800 text-slate-400 hover:text-white"
            }`}
          >
            👤 Student/Participant
          </button>
          <div className="w-px h-3 bg-slate-700 hidden sm:block self-center"></div>
          <button
            onClick={() => handleUserImpersonate(UserRole.SuperAdmin)}
            className={`px-2.5 py-0.5 rounded transition-all ${
              currentUser && currentUser.role !== UserRole.Participant
                ? "bg-[#006C5B] text-white font-bold"
                : "bg-slate-800 text-slate-400 hover:text-white"
            }`}
          >
            💼 Staff Operations (FO/Finance/SA)
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col md:flex-row">
        {/* DESKTOP SIDEBAR NAVIGATION (Geometric Balance Design Layout) */}
        <aside className="hidden md:flex w-64 bg-white border-r border-slate-200 flex-col shrink-0" id="geometric-sidebar">
          <div className="p-6 flex items-center gap-3">
            <div className="w-10 h-10 bg-[#006C5B] rounded-xl flex items-center justify-center text-white font-black text-xl shadow-md">
              L
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-[#006C5B]">MyLINC</h1>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">UM Yogyakarta</p>
            </div>
          </div>

          <nav className="flex-1 px-4 space-y-1">
            <div className="py-2 text-[11px] font-bold text-gray-400 uppercase px-3 tracking-wider">{t.mainMenu}</div>
            
            <button 
              onClick={() => setView("landing")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-semibold transition-colors ${
                view === "landing" 
                  ? "bg-[#006C5B]/5 text-[#006C5B]" 
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${view === "landing" ? "bg-[#006C5B]" : "bg-slate-300"}`}></span>
              {t.publicCatalog}
            </button>

            <button 
              onClick={() => {
                setForwardServiceId(undefined);
                setForwardScheduleId(undefined);
                setView("register");
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-semibold transition-colors ${
                view === "register" 
                  ? "bg-[#006C5B]/5 text-[#006C5B]" 
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${view === "register" ? "bg-[#006C5B]" : "bg-slate-300"}`}></span>
              {t.bookTest}
            </button>

            <button 
              onClick={() => setView("verify")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-semibold transition-colors ${
                view === "verify" 
                  ? "bg-[#006C5B]/5 text-[#006C5B]" 
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${view === "verify" ? "bg-[#006C5B]" : "bg-slate-300"}`}></span>
              {t.verifyCert}
            </button>

            <div className="py-4 text-[11px] font-bold text-gray-400 uppercase px-3 tracking-wider">{t.workspace}</div>
            
            {currentUser?.role === UserRole.Participant ? (
              <button 
                onClick={() => setView("participant")}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-semibold transition-colors ${
                  view === "participant" 
                    ? "bg-[#006C5B]/5 text-[#006C5B]" 
                    : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${view === "participant" ? "bg-[#006C5B]" : "bg-slate-300"}`}></span>
                {t.myPortal}
              </button>
            ) : (
              <button 
                onClick={() => setView("admin")}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-semibold transition-colors ${
                  view === "admin" 
                    ? "bg-[#D4AF37]/10 text-[#8B7220]" 
                    : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${view === "admin" ? "bg-[#D4AF37]" : "bg-slate-300"}`}></span>
                {t.adminConsole} ({currentUser?.role})
              </button>
            )}
          </nav>

          {/* Need Help CTA block from design HTML */}
          <div className="p-4 mt-auto">
            <div className="bg-gradient-to-br from-[#006C5B] to-[#004D41] p-4 rounded-2xl text-white shadow-md relative overflow-hidden">
              <div className="absolute right-0 top-0 w-32 h-full bg-white/5 skew-x-[-20deg] translate-x-12"></div>
              <p className="text-[10px] uppercase tracking-wider opacity-70 font-semibold mb-1">{t.needHelp}</p>
              <p className="text-xs font-bold mb-3 leading-snug">{t.consultation}</p>
              <a 
                href="mailto:linc@umy.ac.id"
                className="block text-center w-full py-2 bg-[#F27D26] hover:bg-[#d66a1a] text-white text-[10px] font-black rounded-lg shadow-sm transition-colors uppercase tracking-wider"
              >
                {t.contactLinc}
              </a>
            </div>
          </div>
        </aside>

        {/* MAIN BODY VIEWPORT */}
        <div className="flex-1 flex flex-col min-w-0 bg-[#F4F7F6]">
          
          {/* PRIMARY MOBILE/DESKTOP HEADER */}
          <header className="sticky top-0 bg-white border-b border-gray-200 z-40 shadow-sm px-6 h-16 flex items-center md:px-8">
            <div className="flex justify-between items-center w-full">
              {/* Logo / Title Block (Visible on mobile, hides on desktop since sidebar has it) */}
              <div className="flex items-center gap-2.5 cursor-pointer md:hidden" onClick={() => setView("landing")}>
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#006C5B] to-[#004D41] flex items-center justify-center text-white font-black text-xs">
                  L
                </div>
                <div>
                  <span className="text-xs font-black text-slate-900 tracking-tight block">MyLINC</span>
                  <span className="text-[9px] text-[#006C5B] font-semibold -mt-1 block">UM Yogyakarta</span>
                </div>
              </div>

              {/* Page Title descriptor on Desktop */}
              <div className="hidden md:block">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  {view === "landing" ? t.publicExplorer : view === "register" ? t.registrationWorkflow : view === "participant" ? t.studentHub : view === "admin" ? t.staffOperations : view === "verify" ? t.publicRegister : "DOCUMENTATION"}
                </span>
                <h2 className="text-sm font-bold text-slate-800 -mt-0.5">
                  {view === "landing" ? t.catalogTitle : view === "register" ? t.regTitle : view === "participant" ? `${t.welcomeBack}, ${currentUser?.name || t.guest}` : view === "admin" ? `LINC Staff Panel • ${currentUser?.role}` : view === "verify" ? t.verifyTitle : "MyLINC System Specifications"}
                </h2>
              </div>

              {/* User Identity Widget (Matches design HTML) + Language selector */}
              <div className="flex items-center gap-4">
                {/* Language Switcher */}
                <div className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200/70 border border-slate-200 rounded-full px-3 py-1.5 transition-colors text-slate-700">
                  <Globe size={13} className="text-slate-500 shrink-0" />
                  <select
                    value={lang}
                    onChange={(e) => setLang(e.target.value as LanguageCode)}
                    className="bg-transparent border-none outline-none text-[11px] font-bold cursor-pointer text-slate-700"
                  >
                    <option value="en">English</option>
                    <option value="id">Indonesia</option>
                    <option value="ar">العربية (Ar)</option>
                  </select>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right hidden sm:block">
                    <p className="text-sm font-bold text-[#2D3436]">{currentUser?.name || t.guest}</p>
                    <p className="text-[10px] text-gray-500 font-medium uppercase tracking-tight">
                      {currentUser?.role === UserRole.Participant ? `${lang === "id" ? "Peserta" : lang === "ar" ? "مشارك" : "Participant"} • ${currentUser.id}` : (currentUser?.role || t.visitor)}
                    </p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-gray-200 border-2 border-[#D4AF37] overflow-hidden flex items-center justify-center font-bold text-[#006C5B] text-sm">
                    {currentUser?.name ? currentUser.name.split(" ").slice(0, 2).map(n => n[0]).join("").toUpperCase() : "GP"}
                  </div>

                  {/* Mobile Menu Toggle */}
                  <button 
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
                    className="md:hidden p-1.5 hover:bg-slate-50 rounded-lg text-slate-600"
                  >
                    {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
                  </button>
                </div>
              </div>
            </div>

            {/* Mobile Navigation Dropdown */}
            {mobileMenuOpen && (
              <div className="md:hidden border-t border-slate-100 mt-3 pt-3 space-y-1.5 text-xs font-semibold text-slate-600 flex flex-col w-full">
                <button 
                  onClick={() => { setView("landing"); setMobileMenuOpen(false); }}
                  className={`py-2 px-3 rounded-lg text-left ${view === "landing" ? "bg-teal-50 text-[#006C5B]" : "hover:bg-slate-50"}`}
                >
                  {t.publicCatalog}
                </button>
                <button 
                  onClick={() => { setForwardServiceId(undefined); setForwardScheduleId(undefined); setView("register"); setMobileMenuOpen(false); }}
                  className={`py-2 px-3 rounded-lg text-left ${view === "register" ? "bg-teal-50 text-[#006C5B]" : "hover:bg-slate-50"}`}
                >
                  {t.bookTest}
                </button>
                <button 
                  onClick={() => { setView("verify"); setMobileMenuOpen(false); }}
                  className={`py-2 px-3 rounded-lg text-left ${view === "verify" ? "bg-teal-50 text-[#006C5B]" : "hover:bg-slate-50"}`}
                >
                  {t.verifyCert}
                </button>
                
                <div className="h-px bg-slate-100 my-1"></div>
                
                {currentUser?.role === UserRole.Participant ? (
                  <button 
                    onClick={() => { setView("participant"); setMobileMenuOpen(false); }}
                    className={`py-2 px-3 rounded-lg text-left flex items-center gap-2 ${view === "participant" ? "bg-teal-50 text-[#006C5B]" : "text-slate-600 hover:bg-slate-50"}`}
                  >
                    <User size={14} /> {t.myPortal}
                  </button>
                ) : (
                  <button 
                    onClick={() => { setView("admin"); setMobileMenuOpen(false); }}
                    className={`py-2 px-3 rounded-lg text-left flex items-center gap-2 ${view === "admin" ? "bg-amber-50 text-amber-800" : "text-slate-600 hover:bg-slate-50"}`}
                  >
                    <Settings size={14} /> {t.adminConsole} ({currentUser?.role})
                  </button>
                )}
              </div>
            )}
          </header>

          {/* 3. CORE ROUTER PAGE CONTENT */}
          <main className="flex-grow w-full max-w-7xl mx-auto px-4 md:px-8 py-8">
            
            {/* PUBLIC LANDING PAGE */}
            {view === "landing" && (
              <LandingPage
                services={services}
                schedules={schedules}
                onStartRegistration={handleStartRegistration}
                onNavigateToVerify={() => setView("verify")}
                lang={lang}
              />
            )}

            {/* REGISTRATION STEPPER */}
            {view === "register" && currentUser && (
              <RegistrationStepper
                services={services}
                schedules={schedules}
                currentUser={currentUser}
                initialServiceId={forwardServiceId}
                initialScheduleId={forwardScheduleId}
                onComplete={() => {
                  setView("participant");
                  setRefreshTrigger(prev => prev + 1);
                }}
              />
            )}

            {/* CUSTOMER PORTAL */}
            {view === "participant" && currentUser && (
              <CustomerDashboard
                currentUser={currentUser}
                registrations={registrations}
                invoices={invoices}
                certificates={certificates}
                onStartNewTest={() => {
                  setForwardServiceId(undefined);
                  setForwardScheduleId(undefined);
                  setView("register");
                }}
                onSettleInvoice={handleSettleInvoice}
                onVerifyCert={(certId) => {
                  setView("verify");
                }}
              />
            )}

            {/* ADMINISTRATIVE OPERATION WORKSPACE */}
            {view === "admin" && currentUser && (
              <AdminDashboard
                currentRole={adminImpersonatedRole}
                onRoleChange={(role) => {
                  setAdminImpersonatedRole(role);
                  handleUserImpersonate(role);
                }}
                services={services}
              />
            )}

            {/* CERTIFICATE VERIFICATION HUB */}
            {view === "verify" && (
              <CertificateVerifier />
            )}

            {/* TECHNICAL BLUEPRINT & DESIGN SYSTEM HUB */}
            {view === "docs" && (
              <DocumentationHub />
            )}

          </main>

          {/* 4. DIGITAL FOOTER */}
          <footer className="bg-white border-t border-slate-200 py-5 px-6 md:px-8 text-center text-[11px] text-slate-400 font-medium">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
              <p>© 2026 Universitas Muhammadiyah Yogyakarta (UMY) Language and Intercultural Institute. {t.allRightsReserved}</p>
              <div className="flex gap-6 uppercase tracking-wider text-[10px]">
                <span>{t.systemStatus}: <span className="text-emerald-600 font-bold">ONLINE</span></span>
                <span>{t.serverInstance}: Active (Port 3000)</span>
              </div>
            </div>
          </footer>

        </div>
      </div>

    </div>
  );
}

