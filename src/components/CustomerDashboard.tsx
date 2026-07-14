/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Calendar, 
  Clock, 
  MapPin, 
  FileCheck, 
  Award, 
  CreditCard, 
  Download, 
  CheckCircle, 
  AlertCircle,
  TrendingUp,
  User,
  ExternalLink,
  Sparkles,
  QrCode
} from "lucide-react";
import { User as AppUser, Registration, Invoice, Certificate, RegistrationStatus, PaymentStatus } from "../types";

interface CustomerDashboardProps {
  currentUser: AppUser;
  registrations: Registration[];
  invoices: Invoice[];
  certificates: Certificate[];
  onStartNewTest: () => void;
  onSettleInvoice: (invoiceId: string) => void;
  onVerifyCert: (certId: string) => void;
}

export default function CustomerDashboard({
  currentUser,
  registrations,
  invoices,
  certificates,
  onStartNewTest,
  onSettleInvoice,
  onVerifyCert
}: CustomerDashboardProps) {
  const [activeTab, setActiveTab] = useState<"bookings" | "billing" | "scores">("bookings");
  
  // Filter participant data
  const myRegistrations = registrations.filter(r => r.participantId === currentUser.id);
  const myInvoices = invoices.filter(i => i.participantEmail === currentUser.email);
  const myCertificates = certificates.filter(c => c.participantEmail === currentUser.email);

  const upcomingTests = myRegistrations.filter(r => 
    r.status === RegistrationStatus.Confirmed || 
    r.status === RegistrationStatus.WaitingList ||
    r.status === RegistrationStatus.PendingVerification
  );

  // Dynamic recommendations based on latest certificate score
  const latestCertificate = myCertificates[0];
  const needsImprovement = latestCertificate && latestCertificate.scoreTotal < 500;

  return (
    <div className="space-y-8 animate-fadeIn" id="customer-dashboard">
      
      {/* 1. WELCOME BANNER & STATS */}
      <section className="bg-slate-50 border border-slate-100 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-[#006C5B]/10 flex items-center justify-center text-[#006C5B] text-lg font-bold">
            {currentUser.name.split(" ").map(n => n[0]).join("")}
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-900">Assalamu'alaikum, {currentUser.name}!</h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Welcome to your MyLINC Portal. Settle payments, download tickets, and verify language transcripts.
            </p>
          </div>
        </div>

        <div className="flex gap-4">
          <button
            onClick={onStartNewTest}
            className="bg-[#006C5B] hover:bg-[#005B4C] text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition-colors flex items-center gap-1.5"
            id="dash-book-btn"
          >
            <Calendar size={14} /> Book Language Test
          </button>
        </div>
      </section>

      {/* 2. ANALYTICS METRICS */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4" id="dashboard-metrics">
        <div className="bg-white border border-slate-100 rounded-xl p-5 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-slate-400 font-mono text-[10px] uppercase">Registered Tests</span>
            <div className="text-2xl font-black text-slate-800 mt-1">{myRegistrations.length}</div>
          </div>
          <div className="p-3 bg-teal-50 rounded-xl text-[#006C5B]">
            <Calendar size={20} />
          </div>
        </div>

        <div className="bg-white border border-slate-100 rounded-xl p-5 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-slate-400 font-mono text-[10px] uppercase">Unsettled Billing</span>
            <div className="text-2xl font-black text-slate-800 mt-1">
              {myInvoices.filter(i => i.status === PaymentStatus.Unpaid).length} Invoice(s)
            </div>
          </div>
          <div className="p-3 bg-amber-50 rounded-xl text-amber-600">
            <CreditCard size={20} />
          </div>
        </div>

        <div className="bg-white border border-slate-100 rounded-xl p-5 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-slate-400 font-mono text-[10px] uppercase">Latest Certified Score</span>
            <div className="text-2xl font-black text-slate-800 mt-1">
              {latestCertificate ? `${latestCertificate.scoreTotal} PBT` : "N/A"}
            </div>
          </div>
          <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600">
            <Award size={20} />
          </div>
        </div>
      </section>

      {/* 3. ADAPTIVE AI RECOMMENDATION */}
      {latestCertificate && (
        <section className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-100/70 rounded-xl p-5 flex items-start gap-4 shadow-sm">
          <div className="p-2.5 bg-white rounded-lg text-amber-600 shrink-0">
            <Sparkles size={20} />
          </div>
          <div className="space-y-1 flex-grow">
            <h4 className="text-sm font-bold text-amber-900">LINC Service Intelligence Recommendation</h4>
            <p className="text-xs text-amber-700 leading-relaxed">
              {needsImprovement 
                ? `Your latest total score of ${latestCertificate.scoreTotal} is below UMY's target graduation standard (500). LINC recommends booking our upcoming 'TOEFL Intensive Preparation Course' to strengthen your grammar structure and reading mechanics.`
                : `Superb! Your score of ${latestCertificate.scoreTotal} meets university postgraduate targets. LINC suggests our sworn 'Official Document Translation' package for translating your graduation transcripts ahead of foreign applications.`
              }
            </p>
            <div className="pt-2">
              <button 
                onClick={onStartNewTest}
                className="text-xs font-semibold text-amber-900 hover:underline inline-flex items-center gap-1"
              >
                Explore LINC Catalog <ExternalLink size={12} />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* 4. TABS SYSTEM */}
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden" id="dashboard-tabs">
        <div className="flex border-b border-slate-100 bg-slate-50/50">
          <button
            onClick={() => setActiveTab("bookings")}
            className={`flex-1 md:flex-none px-6 py-4 text-xs font-semibold uppercase tracking-wider border-b-2 transition-colors ${
              activeTab === "bookings"
                ? "border-[#006C5B] text-[#006C5B] bg-white"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            Active Registrations ({myRegistrations.length})
          </button>
          <button
            onClick={() => setActiveTab("billing")}
            className={`flex-1 md:flex-none px-6 py-4 text-xs font-semibold uppercase tracking-wider border-b-2 transition-colors ${
              activeTab === "billing"
                ? "border-[#006C5B] text-[#006C5B] bg-white"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            Invoices & Settle ({myInvoices.length})
          </button>
          <button
            onClick={() => setActiveTab("scores")}
            className={`flex-1 md:flex-none px-6 py-4 text-xs font-semibold uppercase tracking-wider border-b-2 transition-colors ${
              activeTab === "scores"
                ? "border-[#006C5B] text-[#006C5B] bg-white"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            Score Transcripts & QR ({myCertificates.length})
          </button>
        </div>

        <div className="p-6">
          
          {/* TAB A: ACTIVE REGISTRATIONS */}
          {activeTab === "bookings" && (
            <div className="space-y-4">
              {upcomingTests.length === 0 ? (
                <div className="text-center py-12 bg-slate-50/50 rounded-xl border border-dashed border-slate-200">
                  <Calendar className="mx-auto text-slate-400 mb-2" size={24} />
                  <p className="text-xs text-slate-500">You have no upcoming test reservations.</p>
                  <button 
                    onClick={onStartNewTest}
                    className="text-xs font-semibold text-[#006C5B] mt-2 hover:underline"
                  >
                    Schedule one now
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {upcomingTests.map((reg) => (
                    <div key={reg.id} className="border border-slate-100 rounded-xl p-5 shadow-sm space-y-4">
                      <div className="flex justify-between items-start gap-2">
                        <div>
                          <span className="text-[10px] text-[#006C5B] bg-teal-50 px-2 py-0.5 rounded font-mono uppercase">
                            {reg.eTicketCode || "PENDING TICKET"}
                          </span>
                          <h3 className="font-bold text-slate-900 text-sm mt-1.5">{reg.serviceName}</h3>
                        </div>
                        <span className={`text-[9px] px-2 py-0.5 rounded font-bold uppercase ${
                          reg.status === RegistrationStatus.Confirmed 
                            ? "bg-emerald-100 text-emerald-800" 
                            : reg.status === RegistrationStatus.WaitingList 
                              ? "bg-amber-100 text-amber-800"
                              : "bg-blue-100 text-blue-800"
                        }`}>
                          {reg.status}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-xs text-slate-600">
                        <div className="flex items-center gap-1.5">
                          <Calendar size={12} className="text-slate-400" />
                          <span>{reg.scheduleDate}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Clock size={12} className="text-slate-400" />
                          <span>{reg.scheduleTime}</span>
                        </div>
                        <div className="col-span-2 flex items-start gap-1.5 mt-1">
                          <MapPin size={12} className="text-slate-400 shrink-0 mt-0.5" />
                          <span className="line-clamp-1">{reg.sessionName}</span>
                        </div>
                      </div>

                      {reg.status === RegistrationStatus.Confirmed && (
                        <div className="border-t border-slate-50 pt-3 flex justify-between items-center text-xs">
                          <span className="text-slate-400">Status: Seat locked</span>
                          <button
                            onClick={() => alert("E-ticket printable layout is ready! (See Step 8 of Stepper)")}
                            className="text-xs font-semibold text-[#006C5B] hover:underline flex items-center gap-1"
                          >
                            <Download size={12} /> Save Ticket PDF
                          </button>
                        </div>
                      )}

                      {reg.status === RegistrationStatus.PendingPayment && (
                        <div className="border-t border-slate-50 pt-3 flex justify-between items-center text-xs">
                          <span className="text-slate-400 font-medium text-amber-600">Awaiting payment settle</span>
                          <button
                            onClick={() => setActiveTab("billing")}
                            className="text-xs font-bold text-white bg-amber-500 hover:bg-amber-600 px-3 py-1.5 rounded"
                          >
                            Pay Invoice
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB B: BILLING & INVOICES */}
          {activeTab === "billing" && (
            <div className="space-y-4">
              {myInvoices.length === 0 ? (
                <div className="text-center py-10 bg-slate-50/50 rounded-xl">
                  <p className="text-xs text-slate-500">No invoice statements bound to this student profile.</p>
                </div>
              ) : (
                <div className="overflow-x-auto rounded-xl border border-slate-100">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-50 text-slate-600 border-b border-slate-100">
                        <th className="p-4 font-semibold">Invoice No</th>
                        <th className="p-4 font-semibold">Service Description</th>
                        <th className="p-4 font-semibold">Total Cost</th>
                        <th className="p-4 font-semibold">Status</th>
                        <th className="p-4 font-semibold">Virtual Account No</th>
                        <th className="p-4 font-semibold text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {myInvoices.map((inv) => (
                        <tr key={inv.id}>
                          <td className="p-4 font-mono font-medium text-slate-900">{inv.invoiceNumber}</td>
                          <td className="p-4 text-slate-700">{inv.serviceName}</td>
                          <td className="p-4 font-semibold text-slate-800">
                            IDR {inv.amount.toLocaleString("id-ID")}
                          </td>
                          <td className="p-4">
                            <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${
                              inv.status === PaymentStatus.Paid 
                                ? "bg-emerald-100 text-emerald-800" 
                                : inv.status === PaymentStatus.Unpaid 
                                  ? "bg-amber-100 text-amber-800"
                                  : "bg-blue-100 text-blue-800"
                            }`}>
                              {inv.status}
                            </span>
                          </td>
                          <td className="p-4 font-mono font-medium text-slate-600">{inv.vaNumber || "N/A"}</td>
                          <td className="p-4 text-right">
                            {inv.status === PaymentStatus.Unpaid ? (
                              <button
                                onClick={() => onSettleInvoice(inv.id)}
                                className="bg-[#006C5B] hover:bg-[#005B4C] text-white font-bold px-3 py-1.5 rounded transition-all text-[11px]"
                              >
                                Settle VA Bill
                              </button>
                            ) : (
                              <span className="text-slate-400 text-[11px] font-mono">
                                Paid {inv.paymentTime?.split(" ")[0]}
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* TAB C: SCORE TRANSCRIPTS */}
          {activeTab === "scores" && (
            <div className="space-y-4">
              {myCertificates.length === 0 ? (
                <div className="text-center py-10 bg-slate-50/50 rounded-xl">
                  <p className="text-xs text-slate-500">No score transcripts issued yet. Transcripts unlock post testing cycles.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {myCertificates.map((cert) => (
                    <div key={cert.id} className="border border-slate-100 rounded-xl p-5 shadow-sm space-y-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-[10px] text-slate-400 font-mono">CERTIFICATE NO</span>
                          <div className="font-mono font-bold text-slate-800 text-xs mt-0.5">{cert.certificateNumber}</div>
                        </div>
                        <Award className="text-[#006C5B]" size={20} />
                      </div>

                      <div className="bg-slate-50/50 rounded-lg p-3 grid grid-cols-4 gap-2 text-center border border-slate-100">
                        <div className="p-1">
                          <div className="text-[9px] text-slate-400 font-mono">LISTENING</div>
                          <div className="text-sm font-bold text-slate-800 mt-1">{cert.scoreListening}</div>
                        </div>
                        <div className="p-1 border-l border-slate-200">
                          <div className="text-[9px] text-slate-400 font-mono">STRUCTURE</div>
                          <div className="text-sm font-bold text-slate-800 mt-1">{cert.scoreStructure}</div>
                        </div>
                        <div className="p-1 border-l border-slate-200">
                          <div className="text-[9px] text-slate-400 font-mono">READING</div>
                          <div className="text-sm font-bold text-slate-800 mt-1">{cert.scoreReading}</div>
                        </div>
                        <div className="p-1 border-l border-slate-200 bg-teal-50/30 rounded">
                          <div className="text-[9px] text-[#006C5B] font-mono font-bold">TOTAL</div>
                          <div className="text-sm font-black text-[#006C5B] mt-1">{cert.scoreTotal}</div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-50">
                        <div className="text-slate-400">
                          Issued: <strong className="text-slate-700">{cert.issuedDate}</strong>
                        </div>
                        <div className="flex gap-3">
                          <button
                            onClick={() => onVerifyCert(cert.id)}
                            className="text-[#006C5B] hover:underline font-semibold flex items-center gap-1"
                          >
                            <QrCode size={12} /> Verify Online
                          </button>
                          <a
                            href={cert.qrCodeUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-[#006C5B] hover:underline font-semibold flex items-center gap-1"
                          >
                            <Download size={12} /> Save PDF
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </div>
      </div>

    </div>
  );
}
