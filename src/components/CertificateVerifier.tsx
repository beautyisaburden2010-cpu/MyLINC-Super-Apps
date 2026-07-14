/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Search, ShieldCheck, AlertCircle, Award, CheckCircle, Clock } from "lucide-react";
import { Certificate } from "../types";
import { getStoredData } from "../data";

export default function CertificateVerifier() {
  const [certQuery, setCertQuery] = useState("");
  const [searched, setSearched] = useState(false);
  const [result, setResult] = useState<Certificate | null>(null);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setSearched(true);
    
    const globalCerts = getStoredData<Certificate[]>("mylinc_certificates", []);
    
    // Support loose checks (ignoring slashes, spaces, or cases)
    const normalizedQuery = certQuery.replace(/[\/\s-]/g, "").toLowerCase();
    
    const found = globalCerts.find(c => {
      const normCertNum = c.certificateNumber.replace(/[\/\s-]/g, "").toLowerCase();
      return normCertNum === normalizedQuery || c.id === certQuery;
    });

    setResult(found || null);
  };

  return (
    <div className="bg-white border border-slate-100 rounded-2xl p-6 md:p-8 max-w-2xl mx-auto shadow-sm space-y-8 animate-fadeIn" id="cert-verifier-widget">
      
      {/* Title */}
      <div className="text-center space-y-2">
        <span className="text-[10px] text-[#006C5B] bg-teal-50 px-2.5 py-1 rounded font-semibold uppercase tracking-wider">
          Public Verification Node
        </span>
        <h1 className="text-xl font-bold text-slate-900 mt-2">LINC Credentials Verification Portal</h1>
        <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
          Verify Universitas Muhammadiyah Yogyakarta language certificates instantly using digital register logs.
        </p>
      </div>

      {/* Verification Form */}
      <form onSubmit={handleVerify} className="space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            required
            placeholder="Enter Certificate No (e.g. LINC/CERT/2026/06-029)"
            value={certQuery}
            onChange={(e) => setCertQuery(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 py-3.5 text-xs outline-none focus:bg-white focus:border-[#006C5B] transition-colors uppercase font-mono tracking-wider"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-[#006C5B] hover:bg-[#005B4C] text-white text-xs font-semibold py-3.5 rounded-xl transition-colors shadow-sm flex items-center justify-center gap-1.5"
          id="verify-submit-btn"
        >
          <ShieldCheck size={16} /> Authenticate Certificate
        </button>
      </form>

      {/* Result Display */}
      {searched && (
        <div className="animate-fadeIn">
          {result ? (
            <div className="border border-emerald-100 rounded-2xl overflow-hidden shadow-sm">
              {/* Verified Header */}
              <div className="bg-emerald-600 p-4 text-white flex items-center gap-2">
                <CheckCircle size={20} />
                <div>
                  <h3 className="font-bold text-xs uppercase tracking-wider">Authenticity Verified</h3>
                  <p className="text-[10px] text-emerald-100">LINC registry check completed successfully</p>
                </div>
              </div>

              {/* Verified Body */}
              <div className="p-6 bg-emerald-50/10 space-y-5 text-xs text-slate-700">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-slate-400 font-mono text-[9px] uppercase">CANDIDATE NAME</span>
                    <div className="font-bold text-slate-800 text-sm mt-0.5">{result.participantName}</div>
                  </div>
                  <div>
                    <span className="text-slate-400 font-mono text-[9px] uppercase">EXAM SERVICE</span>
                    <div className="font-bold text-slate-800 mt-0.5">{result.serviceName}</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-3">
                  <div>
                    <span className="text-slate-400 font-mono text-[9px] uppercase">REGISTRY NO</span>
                    <div className="font-mono font-semibold text-slate-800 mt-0.5">{result.certificateNumber}</div>
                  </div>
                  <div>
                    <span className="text-slate-400 font-mono text-[9px] uppercase">EXAM DATE</span>
                    <div className="font-semibold text-slate-800 mt-0.5">{result.testDate}</div>
                  </div>
                </div>

                {/* Score breakdown */}
                <div className="border-t border-slate-100 pt-4 space-y-3">
                  <span className="text-slate-400 font-mono text-[9px] uppercase">TEST SCORE TRANSCRIPT</span>
                  
                  <div className="grid grid-cols-4 gap-2 text-center">
                    <div className="bg-white border border-slate-200/60 p-2 rounded-lg">
                      <div className="text-[9px] text-slate-400 font-mono">LISTENING</div>
                      <div className="font-bold text-slate-800 mt-0.5">{result.scoreListening}</div>
                    </div>
                    <div className="bg-white border border-slate-200/60 p-2 rounded-lg">
                      <div className="text-[9px] text-slate-400 font-mono">STRUCTURE</div>
                      <div className="font-bold text-slate-800 mt-0.5">{result.scoreStructure}</div>
                    </div>
                    <div className="bg-white border border-slate-200/60 p-2 rounded-lg">
                      <div className="text-[9px] text-slate-400 font-mono">READING</div>
                      <div className="font-bold text-slate-800 mt-0.5">{result.scoreReading}</div>
                    </div>
                    <div className="bg-emerald-50 border border-emerald-100 p-2 rounded-lg">
                      <div className="text-[9px] text-emerald-800 font-bold font-mono">TOTAL PBT</div>
                      <div className="font-black text-emerald-700 mt-0.5">{result.scoreTotal}</div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-3 flex items-center justify-between text-[10px] text-slate-400">
                  <div className="flex items-center gap-1">
                    <Clock size={12} />
                    <span>Issued: {result.issuedDate}</span>
                  </div>
                  <span className="font-mono text-emerald-700 font-bold uppercase">UMY LINC STAMPED</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="border border-rose-100 bg-rose-50/20 rounded-2xl p-6 text-center space-y-3">
              <AlertCircle className="mx-auto text-rose-500" size={32} />
              <h3 className="font-bold text-slate-800 text-sm">Credentials Not Found</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
                The specified certificate number <code className="font-mono bg-slate-100 text-rose-600 px-1 py-0.5 rounded text-xs">{certQuery}</code> does not match any authenticated record in the LINC registry database.
              </p>
            </div>
          )}
        </div>
      )}

      {/* Public Guidelines */}
      <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 text-xs text-slate-500 space-y-2">
        <span className="font-bold text-slate-700">How to authenticate physical documents:</span>
        <ul className="list-disc pl-4 space-y-1">
          <li>Locate the <strong>cryptographic QR code</strong> printed on the bottom-right of your physical score report.</li>
          <li>Scan the QR code using a mobile camera to instantly load this verification link, or enter the <strong>registry ID code</strong> manually above.</li>
        </ul>
      </div>

    </div>
  );
}
