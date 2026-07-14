/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  FileText, 
  Database, 
  Globe, 
  Cpu, 
  GitBranch, 
  Network, 
  CheckCircle,
  Copy,
  ChevronRight,
  Info
} from "lucide-react";

export default function DocumentationHub() {
  const [activeTab, setActiveTab] = useState<"brd" | "srs" | "erd" | "api" | "roadmap">("brd");
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2000);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden" id="doc_hub_container">
      {/* Doc Hub Header */}
      <div className="bg-gradient-to-r from-[#006C5B] to-[#004D41] p-6 text-white">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="bg-teal-500/20 text-teal-300 text-xs font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider">
              Developer & Architect Suite
            </span>
            <h1 className="text-2xl font-bold mt-1 text-white">MyLINC Architecture & System Blueprint</h1>
            <p className="text-teal-100 text-sm mt-1">
              Enterprise-grade specifications, REST API patterns, and normalized PostgreSQL schemas.
            </p>
          </div>
          <div className="flex gap-2">
            <span className="text-xs bg-white/10 px-3 py-1.5 rounded-lg border border-white/10 flex items-center gap-1.5 text-teal-50">
              <Network size={14} className="text-teal-300" /> System Active
            </span>
            <span className="text-xs bg-white/10 px-3 py-1.5 rounded-lg border border-white/10 flex items-center gap-1.5 text-teal-50">
              <CheckCircle size={14} className="text-teal-300" /> PostgreSQL 16 Normalized
            </span>
          </div>
        </div>
      </div>

      {/* Nav Menu */}
      <div className="flex border-b border-slate-100 overflow-x-auto bg-slate-50/50">
        <button
          onClick={() => setActiveTab("brd")}
          className={`flex items-center gap-2 px-5 py-4 text-sm font-medium border-b-2 whitespace-nowrap transition-colors ${
            activeTab === "brd"
              ? "border-[#006C5B] text-[#006C5B] bg-white"
              : "border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-100/50"
          }`}
          id="tab-brd"
        >
          <FileText size={16} /> Business Requirements (BRD/SRS)
        </button>
        <button
          onClick={() => setActiveTab("erd")}
          className={`flex items-center gap-2 px-5 py-4 text-sm font-medium border-b-2 whitespace-nowrap transition-colors ${
            activeTab === "erd"
              ? "border-[#006C5B] text-[#006C5B] bg-white"
              : "border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-100/50"
          }`}
          id="tab-erd"
        >
          <Database size={16} /> Database ERD & Schema
        </button>
        <button
          onClick={() => setActiveTab("api")}
          className={`flex items-center gap-2 px-5 py-4 text-sm font-medium border-b-2 whitespace-nowrap transition-colors ${
            activeTab === "api"
              ? "border-[#006C5B] text-[#006C5B] bg-white"
              : "border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-100/50"
          }`}
          id="tab-api"
        >
          <Globe size={16} /> REST API Endpoints
        </button>
        <button
          onClick={() => setActiveTab("roadmap")}
          className={`flex items-center gap-2 px-5 py-4 text-sm font-medium border-b-2 whitespace-nowrap transition-colors ${
            activeTab === "roadmap"
              ? "border-[#006C5B] text-[#006C5B] bg-white"
              : "border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-100/50"
          }`}
          id="tab-roadmap"
        >
          <Cpu size={16} /> AI Readiness & Roadmap
        </button>
      </div>

      {/* Tab Content Panels */}
      <div className="p-6 md:p-8 max-w-none text-slate-700">
        
        {/* TAB 1: BRD / SRS */}
        {activeTab === "brd" && (
          <div className="space-y-8 animate-fadeIn" id="brd-content">
            {/* Section: BRD */}
            <div>
              <div className="flex items-center gap-2.5 mb-3 border-b border-slate-100 pb-2">
                <div className="w-2.5 h-6 bg-[#006C5B] rounded-full"></div>
                <h2 className="text-xl font-bold text-slate-900">1. Business Requirement Document (BRD)</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                <div className="bg-slate-50/50 p-4 rounded-xl border border-slate-100">
                  <h3 className="font-semibold text-[#006C5B] mb-2 text-sm uppercase tracking-wider">Project Objective</h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    To construct a unified Language and Intercultural digital service portal (MyLINC) for Universitas Muhammadiyah Yogyakarta (UMY) that automates paper and computer testing registrations, virtual payments, score processing, and secure certification, preparing LINC for future native mobile applications.
                  </p>
                </div>
                <div className="bg-slate-50/50 p-4 rounded-xl border border-slate-100">
                  <h3 className="font-semibold text-[#006C5B] mb-2 text-sm uppercase tracking-wider">LINC Core Services</h3>
                  <ul className="text-sm text-slate-600 space-y-1.5 list-disc pl-4">
                    <li><strong>Language Testing:</strong> PBT, CBT, OEPT, ODS, and TOEFL Home Edition (Primary Phase).</li>
                    <li><strong>Language Training:</strong> TOEFL/IELTS preparation (Upcoming).</li>
                    <li><strong>Translation & Proofreading:</strong> Sworn papers & research editing (Upcoming).</li>
                  </ul>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="font-semibold text-slate-900 text-sm uppercase tracking-wider mb-3">Functional Core Requirements</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 rounded-lg border border-slate-100 shadow-sm">
                    <span className="font-bold text-[#006C5B] text-lg">01</span>
                    <h4 className="font-medium text-slate-900 mt-1 mb-1.5 text-sm">Automated Quota & Batching</h4>
                    <p className="text-xs text-slate-500">Schedules track real-time attendee ratios. When maximum limits are reached, participants auto-queue into structured Waiting Lists.</p>
                  </div>
                  <div className="p-4 rounded-lg border border-slate-100 shadow-sm">
                    <span className="font-bold text-[#006C5B] text-lg">02</span>
                    <h4 className="font-medium text-slate-900 mt-1 mb-1.5 text-sm">Virtual Payment Bridging</h4>
                    <p className="text-xs text-slate-500">Integrates with UMY's Virtual Account (VA) backend. Generates instant 16-digit billing and handles webhooks for auto-verification.</p>
                  </div>
                  <div className="p-4 rounded-lg border border-slate-100 shadow-sm">
                    <span className="font-bold text-[#006C5B] text-lg">03</span>
                    <h4 className="font-medium text-slate-900 mt-1 mb-1.5 text-sm">Secure E-Verification</h4>
                    <p className="text-xs text-slate-500">Generates secure digital score reports coupled with dynamic cryptographic QR codes, preventing document forgery.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Section: SRS & RBAC */}
            <div>
              <div className="flex items-center gap-2.5 mb-4 border-b border-slate-100 pb-2">
                <div className="w-2.5 h-6 bg-amber-500 rounded-full"></div>
                <h2 className="text-xl font-bold text-slate-900">2. Software Requirement Specifications (SRS)</h2>
              </div>
              <p className="text-sm text-slate-600 mb-4 leading-relaxed">
                MyLINC operates on a high-availability architecture utilizing RESTful endpoints, encrypted session JWT tokens, and detailed security validations. A robust RBAC model isolates student data from staff tools.
              </p>

              {/* RBAC Matrix Table */}
              <h3 className="font-semibold text-slate-900 text-sm uppercase tracking-wider mb-2.5">System RBAC Permissions Matrix</h3>
              <div className="overflow-x-auto rounded-xl border border-slate-100">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-slate-600 border-b border-slate-100">
                      <th className="p-3 font-semibold">User Role Type</th>
                      <th className="p-3 font-semibold text-center">Register tests</th>
                      <th className="p-3 font-semibold text-center">View Schedules</th>
                      <th className="p-3 font-semibold text-center">Manage Schedules</th>
                      <th className="p-3 font-semibold text-center">Verify Payments</th>
                      <th className="p-3 font-semibold text-center">View Reports</th>
                      <th className="p-3 font-semibold text-center">Manage Users</th>
                      <th className="p-3 font-semibold text-center">System Audit Logs</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="p-3 font-medium text-slate-900 bg-slate-50/20">Participant</td>
                      <td className="p-3 text-center text-emerald-600 font-bold">✓</td>
                      <td className="p-3 text-center text-emerald-600 font-bold">✓</td>
                      <td className="p-3 text-center text-rose-400">✗</td>
                      <td className="p-3 text-center text-rose-400">✗</td>
                      <td className="p-3 text-center text-rose-400">✗</td>
                      <td className="p-3 text-center text-rose-400">✗</td>
                      <td className="p-3 text-center text-rose-400">✗</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium text-slate-900 bg-slate-50/20">Front Office</td>
                      <td className="p-3 text-center text-rose-400">✗</td>
                      <td className="p-3 text-center text-emerald-600 font-bold">✓</td>
                      <td className="p-3 text-center text-rose-400">✗</td>
                      <td className="p-3 text-center text-rose-400">✗</td>
                      <td className="p-3 text-center text-rose-400">✗</td>
                      <td className="p-3 text-center text-rose-400">✗</td>
                      <td className="p-3 text-center text-rose-400">✗</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium text-slate-900 bg-slate-50/20">Finance</td>
                      <td className="p-3 text-center text-rose-400">✗</td>
                      <td className="p-3 text-center text-emerald-600 font-bold">✓</td>
                      <td className="p-3 text-center text-rose-400">✗</td>
                      <td className="p-3 text-center text-emerald-600 font-bold">✓</td>
                      <td className="p-3 text-center text-emerald-600 font-bold">✓</td>
                      <td className="p-3 text-center text-rose-400">✗</td>
                      <td className="p-3 text-center text-rose-400">✗</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium text-slate-900 bg-slate-50/20">Academic Staff</td>
                      <td className="p-3 text-center text-rose-400">✗</td>
                      <td className="p-3 text-center text-emerald-600 font-bold">✓</td>
                      <td className="p-3 text-center text-rose-400">✗</td>
                      <td className="p-3 text-center text-rose-400">✗</td>
                      <td className="p-3 text-center text-emerald-600 font-bold">✓</td>
                      <td className="p-3 text-center text-rose-400">✗</td>
                      <td className="p-3 text-center text-rose-400">✗</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium text-slate-900 bg-slate-50/20">Test Coordinator</td>
                      <td className="p-3 text-center text-rose-400">✗</td>
                      <td className="p-3 text-center text-emerald-600 font-bold">✓</td>
                      <td className="p-3 text-center text-emerald-600 font-bold">✓</td>
                      <td className="p-3 text-center text-rose-400">✗</td>
                      <td className="p-3 text-center text-emerald-600 font-bold">✓</td>
                      <td className="p-3 text-center text-rose-400">✗</td>
                      <td className="p-3 text-center text-rose-400">✗</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium text-slate-900 bg-slate-50/20">Director</td>
                      <td className="p-3 text-center text-rose-400">✗</td>
                      <td className="p-3 text-center text-emerald-600 font-bold">✓</td>
                      <td className="p-3 text-center text-rose-400">✗</td>
                      <td className="p-3 text-center text-rose-400">✗</td>
                      <td className="p-3 text-center text-emerald-600 font-bold">✓</td>
                      <td className="p-3 text-center text-rose-400">✗</td>
                      <td className="p-3 text-center text-rose-400">✗</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium text-slate-900 bg-slate-50/20">Super Administrator</td>
                      <td className="p-3 text-center text-emerald-600 font-bold">✓</td>
                      <td className="p-3 text-center text-emerald-600 font-bold">✓</td>
                      <td className="p-3 text-center text-emerald-600 font-bold">✓</td>
                      <td className="p-3 text-center text-emerald-600 font-bold">✓</td>
                      <td className="p-3 text-center text-emerald-600 font-bold">✓</td>
                      <td className="p-3 text-center text-emerald-600 font-bold">✓</td>
                      <td className="p-3 text-center text-emerald-600 font-bold">✓</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Information Architecture & Sitemap */}
            <div>
              <div className="flex items-center gap-2.5 mb-4 border-b border-slate-100 pb-2">
                <div className="w-2.5 h-6 bg-teal-600 rounded-full"></div>
                <h2 className="text-xl font-bold text-slate-900">3. Information Architecture & System Flow</h2>
              </div>
              <div className="bg-[#0D1B2A] text-slate-300 font-mono text-xs p-5 rounded-xl border border-slate-800 overflow-x-auto whitespace-pre">
{`MyLINC Application Sitemap
├── 🌐 Public Landing Page
│   ├── 🏠 Hero, Stats, Categories & Register Stepper Entrance
│   └── 🔍 Certificate Verification Tool (QR Authenticator)
├── 🔑 Identity Portal (Auth & Security Controls)
│   ├── 🛡️ Login & Dual-Factor Validation
│   └── 📂 User Profile & RBAC Key Assignment
├── 🧑‍🎓 Participant Dashboard
│   ├── 🎫 Active Test Bookings & Session E-Tickets
│   ├── 💳 Invoice Management & Virtual Payment Simulator
│   └── 📜 Cryptographic Digital Certificates Download
└── 💼 Administration Control Console (FO, Finance, Admin, Director)
    ├── 📊 Real-time Revenue & Attendance Visualization
    ├── 🗓️ Schedule Architect (Batch, Quota, Quota-to-Waiting List triggers)
    ├── 💸 Financial Settlement Engine (Pending Transaction Auditing)
    ├── 👥 System User Management & Strict RBAC Mapping
    └── 📈 Operational Reports & Analytics (PDF/Excel simulator)`}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: DATABASE SCHEMA & ERD */}
        {activeTab === "erd" && (
          <div className="space-y-8 animate-fadeIn" id="erd-content">
            <div>
              <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-2.5 h-6 bg-[#006C5B] rounded-full"></div>
                  <h2 className="text-xl font-bold text-slate-900">Entity Relationship Diagram (PostgreSQL 16 Normalized)</h2>
                </div>
                <button 
                  onClick={() => handleCopy(`-- MyLINC DDL Schema --
CREATE TABLE roles (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE permissions (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL,
    module VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    role_id INT REFERENCES roles(id),
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);`, "DDL")}
                  className="flex items-center gap-1 text-xs text-[#006C5B] hover:underline bg-teal-50 px-3 py-1 rounded-lg"
                >
                  <Copy size={12} /> {copiedText === "DDL" ? "Copied!" : "Copy SQL Script"}
                </button>
              </div>

              <p className="text-sm text-slate-600 mb-6">
                Designed under strict third-normal form (3NF) requirements to guarantee strong transaction atomicity (ACID) and future-proof replication. Supports indexing on foreign key constraints for fast query plans on large student logs.
              </p>

              {/* Graphical Schema Block */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Entity Column 1 */}
                <div className="space-y-4">
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 shadow-sm">
                    <div className="flex items-center justify-between border-b border-slate-200 pb-2 mb-2">
                      <span className="font-bold text-slate-900 font-mono text-xs">users (Primary Table)</span>
                      <span className="text-[10px] bg-teal-100 text-teal-800 px-1.5 py-0.5 rounded font-mono">3NF</span>
                    </div>
                    <ul className="space-y-1 font-mono text-xs text-slate-600">
                      <li>🔑 <strong className="text-slate-800">id</strong>: UUID (PK)</li>
                      <li>🔗 <strong className="text-slate-800">role_id</strong>: INT (FK)</li>
                      <li>👤 <strong className="text-slate-800">name</strong>: VARCHAR(100)</li>
                      <li>📧 <strong className="text-slate-800">email</strong>: VARCHAR(100)</li>
                      <li>🔒 <strong className="text-slate-800">password_hash</strong>: VARCHAR</li>
                      <li>🟢 <strong className="text-slate-800">is_active</strong>: BOOLEAN</li>
                    </ul>
                  </div>

                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 shadow-sm">
                    <div className="flex items-center justify-between border-b border-slate-200 pb-2 mb-2">
                      <span className="font-bold text-slate-900 font-mono text-xs">registrations</span>
                      <span className="text-[10px] bg-indigo-100 text-indigo-800 px-1.5 py-0.5 rounded font-mono">FK-Linked</span>
                    </div>
                    <ul className="space-y-1 font-mono text-xs text-slate-600">
                      <li>🔑 <strong className="text-slate-800">id</strong>: UUID (PK)</li>
                      <li>🔗 <strong className="text-slate-800">user_id</strong>: UUID (FK)</li>
                      <li>🔗 <strong className="text-slate-800">service_id</strong>: UUID (FK)</li>
                      <li>🔗 <strong className="text-slate-800">schedule_id</strong>: UUID (FK)</li>
                      <li>🎫 <strong className="text-slate-800">session_name</strong>: VARCHAR</li>
                      <li>🏷️ <strong className="text-slate-800">status</strong>: registration_status</li>
                    </ul>
                  </div>
                </div>

                {/* Entity Column 2 */}
                <div className="space-y-4">
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 shadow-sm">
                    <div className="flex items-center justify-between border-b border-slate-200 pb-2 mb-2">
                      <span className="font-bold text-slate-900 font-mono text-xs">schedules</span>
                      <span className="text-[10px] bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded font-mono">Dynamic</span>
                    </div>
                    <ul className="space-y-1 font-mono text-xs text-slate-600">
                      <li>🔑 <strong className="text-slate-800">id</strong>: UUID (PK)</li>
                      <li>🔗 <strong className="text-slate-800">service_id</strong>: UUID (FK)</li>
                      <li>📅 <strong className="text-slate-800">date</strong>: DATE</li>
                      <li>⏰ <strong className="text-slate-800">time</strong>: VARCHAR</li>
                      <li>🔢 <strong className="text-slate-800">quota</strong>: INT</li>
                      <li>🧑‍🤝‍🧑 <strong className="text-slate-800">registered_count</strong>: INT</li>
                      <li>🏷️ <strong className="text-slate-800">status</strong>: schedule_status</li>
                    </ul>
                  </div>

                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 shadow-sm">
                    <div className="flex items-center justify-between border-b border-slate-200 pb-2 mb-2">
                      <span className="font-bold text-slate-900 font-mono text-xs">invoices</span>
                      <span className="text-[10px] bg-rose-100 text-rose-800 px-1.5 py-0.5 rounded font-mono">1-to-1</span>
                    </div>
                    <ul className="space-y-1 font-mono text-xs text-slate-600">
                      <li>🔑 <strong className="text-slate-800">id</strong>: UUID (PK)</li>
                      <li>🔗 <strong className="text-slate-800">registration_id</strong>: UUID (FK)</li>
                      <li>🧾 <strong className="text-slate-800">invoice_no</strong>: VARCHAR</li>
                      <li>💵 <strong className="text-slate-800">amount</strong>: NUMERIC(12,2)</li>
                      <li>🏷️ <strong className="text-slate-800">status</strong>: payment_status</li>
                      <li>🔢 <strong className="text-slate-800">va_number</strong>: VARCHAR(16)</li>
                    </ul>
                  </div>
                </div>

                {/* Entity Column 3 */}
                <div className="space-y-4">
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 shadow-sm">
                    <div className="flex items-center justify-between border-b border-slate-200 pb-2 mb-2">
                      <span className="font-bold text-slate-900 font-mono text-xs">certificates</span>
                      <span className="text-[10px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded font-mono">Post-Test</span>
                    </div>
                    <ul className="space-y-1 font-mono text-xs text-slate-600">
                      <li>🔑 <strong className="text-slate-800">id</strong>: UUID (PK)</li>
                      <li>🔗 <strong className="text-slate-800">registration_id</strong>: UUID (FK)</li>
                      <li>📜 <strong className="text-slate-800">certificate_no</strong>: VARCHAR</li>
                      <li>🔢 <strong className="text-slate-800">score_listening</strong>: INT</li>
                      <li>🔢 <strong className="text-slate-800">score_structure</strong>: INT</li>
                      <li>🔢 <strong className="text-slate-800">score_reading</strong>: INT</li>
                      <li>🏆 <strong className="text-slate-800">score_total</strong>: INT</li>
                    </ul>
                  </div>

                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 shadow-sm">
                    <div className="flex items-center justify-between border-b border-slate-200 pb-2 mb-2">
                      <span className="font-bold text-slate-900 font-mono text-xs">audit_logs</span>
                      <span className="text-[10px] bg-slate-200 text-slate-800 px-1.5 py-0.5 rounded font-mono">Trace</span>
                    </div>
                    <ul className="space-y-1 font-mono text-xs text-slate-600">
                      <li>🔑 <strong className="text-slate-800">id</strong>: SERIAL (PK)</li>
                      <li>👤 <strong className="text-slate-800">user_name</strong>: VARCHAR</li>
                      <li>🛠️ <strong className="text-slate-800">action</strong>: VARCHAR(100)</li>
                      <li>📝 <strong className="text-slate-800">details</strong>: TEXT</li>
                      <li>🌐 <strong className="text-slate-800">ip_address</strong>: VARCHAR(45)</li>
                      <li>⏰ <strong className="text-slate-800">timestamp</strong>: TIMESTAMP</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: REST API DOCUMENTATION */}
        {activeTab === "api" && (
          <div className="space-y-8 animate-fadeIn" id="api-content">
            <div>
              <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-2.5 h-6 bg-[#006C5B] rounded-full"></div>
                  <h2 className="text-xl font-bold text-slate-900">Enterprise REST API Specifications</h2>
                </div>
                <span className="text-xs bg-slate-100 text-slate-600 px-3 py-1 rounded-full font-mono">
                  v1.2.0-Production
                </span>
              </div>
              <p className="text-sm text-slate-600 mb-6">
                All requests require header authorization matching: <code className="font-mono bg-slate-100 text-slate-800 px-1.5 py-0.5 rounded text-xs">Authorization: Bearer &lt;jwt_token&gt;</code>. Status codes follow strict HTTP schemas (200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 403 Forbidden).
              </p>

              {/* Endpoint 1 */}
              <div className="border border-slate-200 rounded-xl overflow-hidden mb-6">
                <div className="bg-slate-50 px-4 py-3 border-b border-slate-200 flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2 font-mono text-xs">
                    <span className="bg-emerald-600 text-white font-bold px-2 py-0.5 rounded">POST</span>
                    <strong className="text-slate-800">/api/v1/auth/login</strong>
                  </div>
                  <span className="text-xs text-slate-500">Dual-factor credentials validator</span>
                </div>
                <div className="p-4 bg-slate-900 text-teal-300 font-mono text-xs overflow-x-auto">
                  <div className="flex justify-between text-slate-400 border-b border-slate-800 pb-2 mb-2">
                    <span>Request Body</span>
                    <button 
                      onClick={() => handleCopy(`{
  "email": "www.pratamaahdi.com@gmail.com",
  "password": "•••••••••••••"
}`, "API_REQ_AUTH")} 
                      className="hover:text-white text-[10px] flex items-center gap-1"
                    >
                      <Copy size={10} /> {copiedText === "API_REQ_AUTH" ? "Copied" : "Copy"}
                    </button>
                  </div>
                  <pre>{`{
  "email": "www.pratamaahdi.com@gmail.com",
  "password": "your_secure_password"
}`}</pre>
                  
                  <div className="flex justify-between text-slate-400 border-b border-slate-800 pb-2 mt-4 mb-2">
                    <span>Response Payload (200 OK)</span>
                  </div>
                  <pre>{`{
  "status": "success",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "usr-p1",
    "name": "Rizky Pratama",
    "email": "www.pratamaahdi.com@gmail.com",
    "role": "Participant"
  }
}`}</pre>
                </div>
              </div>

              {/* Endpoint 2 */}
              <div className="border border-slate-200 rounded-xl overflow-hidden mb-6">
                <div className="bg-slate-50 px-4 py-3 border-b border-slate-200 flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2 font-mono text-xs">
                    <span className="bg-[#006C5B] text-white font-bold px-2 py-0.5 rounded">GET</span>
                    <strong className="text-slate-800">/api/v1/schedules</strong>
                  </div>
                  <span className="text-xs text-slate-500">Query testing sessions by service filters</span>
                </div>
                <div className="p-4 bg-slate-900 text-teal-300 font-mono text-xs overflow-x-auto">
                  <div className="flex justify-between text-slate-400 border-b border-slate-800 pb-2 mb-2">
                    <span>Response Payload (200 OK)</span>
                  </div>
                  <pre>{`{
  "status": "success",
  "data": [
    {
      "id": "sch-cbt-1",
      "service_name": "Computer Based Test (CBT)",
      "date": "2026-07-20",
      "time": "08:00 - 10:00",
      "quota": 30,
      "registered": 28,
      "status": "Open",
      "location": "LINC Digital Lab, UMY"
    }
  ]
}`}</pre>
                </div>
              </div>

              {/* Endpoint 3 */}
              <div className="border border-slate-200 rounded-xl overflow-hidden">
                <div className="bg-slate-50 px-4 py-3 border-b border-slate-200 flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2 font-mono text-xs">
                    <span className="bg-blue-600 text-white font-bold px-2 py-0.5 rounded">PUT</span>
                    <strong className="text-slate-800">/api/v1/payments/:invoice_id/approve</strong>
                  </div>
                  <span className="text-xs text-slate-500">Internal finance-level validation trigger</span>
                </div>
                <div className="p-4 bg-slate-900 text-teal-300 font-mono text-xs overflow-x-auto">
                  <div className="flex justify-between text-slate-400 border-b border-slate-800 pb-2 mb-2">
                    <span>Response Payload (200 OK)</span>
                  </div>
                  <pre>{`{
  "status": "success",
  "message": "Invoice INV-20260712-002 successfully verified and settled.",
  "invoice_id": "inv-2",
  "settlement_time": "2026-07-14T05:40:41Z",
  "e_ticket_code": "LINC-PBT-4428F1"
}`}</pre>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* TAB 4: AI & ROADMAP */}
        {activeTab === "roadmap" && (
          <div className="space-y-8 animate-fadeIn" id="roadmap-content">
            <div>
              <div className="flex items-center gap-2.5 mb-4 border-b border-slate-100 pb-2">
                <div className="w-2.5 h-6 bg-teal-600 rounded-full"></div>
                <h2 className="text-xl font-bold text-slate-900">AI-Ready Microservices Architecture</h2>
              </div>
              <p className="text-sm text-slate-600 mb-6 leading-relaxed">
                While the primary implementation restricts operations to pure client/server transaction processing, we have structured the database, system layers, and modular router handlers with robust hooks for future AI modules.
              </p>

              {/* AI Architecture Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-5 border border-slate-100 shadow-sm rounded-xl bg-slate-50/50">
                  <div className="flex items-center gap-2 text-[#006C5B] font-semibold text-sm uppercase tracking-wider mb-2.5">
                    <Cpu size={16} /> 1. Predictive Quota Scheduling
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    By recording registration timestamps, cancellation behaviors, and university graduation waves, an upcoming XGBoost machine learning model will predict peak schedules up to 3 months in advance. Academic coordinators can auto-provision batches based on forecasted demand.
                  </p>
                </div>

                <div className="p-5 border border-slate-100 shadow-sm rounded-xl bg-slate-50/50">
                  <div className="flex items-center gap-2 text-amber-600 font-semibold text-sm uppercase tracking-wider mb-2.5">
                    <Globe size={16} /> 2. Adaptive Course Placement
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Once courses go online, an integrated language LLM will analyze students' specific CBT/PBT scoring weaknesses (e.g., poor Reading comprehension vs. high Listening scores) to auto-recommend customized preparatory course paths and translation tools.
                  </p>
                </div>
              </div>

              {/* Future Roadmap Timeline */}
              <div className="mt-8">
                <h3 className="font-semibold text-slate-900 text-sm uppercase tracking-wider mb-6">Future Development Roadmap</h3>
                
                <div className="space-y-6 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-100">
                  {/* Step 1 */}
                  <div className="flex gap-4 relative">
                    <div className="w-6 h-6 rounded-full bg-[#006C5B] flex items-center justify-center text-white text-[10px] font-bold z-10 border-4 border-white shadow-sm">1</div>
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold text-slate-900">Phase 1: Digital Platform Core (Current)</h4>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                        Complete digitizing LINC's language testing cycle. Launch responsive web experience for desktop and mobile browsers, integrated with Virtual Account payment simulations and cryptographic certificate lookups.
                      </p>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="flex gap-4 relative">
                    <div className="w-6 h-6 rounded-full bg-slate-300 flex items-center justify-center text-white text-[10px] font-bold z-10 border-4 border-white shadow-sm">2</div>
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold text-slate-700">Phase 2: Sworn Translation & Prep Courses</h4>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                        Expand catalogue to incorporate digital document translations and prep classes. Launch secure file upload/download pipelines and interactive online assignments for students.
                      </p>
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className="flex gap-4 relative">
                    <div className="w-6 h-6 rounded-full bg-slate-300 flex items-center justify-center text-white text-[10px] font-bold z-10 border-4 border-white shadow-sm">3</div>
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold text-slate-700">Phase 3: Hybrid Mobile App Releases</h4>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                        Compile MyLINC components using standard Flutter webviews or native frameworks, deploying full-scale Android (APK) and iOS compatibility to App stores, bridging student e-tickets with local device calendars.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
