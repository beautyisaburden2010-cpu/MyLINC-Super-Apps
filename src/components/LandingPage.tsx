/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Search, 
  MapPin, 
  Calendar, 
  Clock, 
  ChevronRight, 
  Sparkles, 
  CheckCircle, 
  Award, 
  BookOpen, 
  Globe2, 
  ShieldCheck, 
  Users, 
  TrendingUp, 
  MessageSquare 
} from "lucide-react";
import { Service, Schedule, ServiceCategory } from "../types";
import { translations } from "../lib/translations";

interface LandingPageProps {
  services: Service[];
  schedules: Schedule[];
  onStartRegistration: (serviceId: string, scheduleId?: string) => void;
  onNavigateToVerify: () => void;
  lang?: "en" | "id" | "ar";
}

export default function LandingPage({ 
  services, 
  schedules, 
  onStartRegistration, 
  onNavigateToVerify,
  lang = "en"
}: LandingPageProps) {
  const t = translations[lang];
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | "All">("All");

  const filteredServices = services.filter(svc => {
    const matchesSearch = svc.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          svc.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          svc.code.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || svc.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-16 pb-16 animate-fadeIn" id="landing-container">
      
      {/* 1. HERO SECTION (Geometric Balance styling) */}
      <section className="relative bg-gradient-to-br from-[#006C5B] via-[#005B4C] to-[#004237] text-white rounded-[2rem] overflow-hidden shadow-xl px-6 py-12 md:p-16 border-b-4 border-[#D4AF37]">
        {/* Sleek diagonal geometric panels */}
        <div className="absolute right-0 top-0 w-64 h-full bg-white/5 skew-x-[-20deg] translate-x-20"></div>
        <div className="absolute right-20 top-0 w-32 h-full bg-white/5 skew-x-[-20deg] translate-x-10"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_var(--tw-gradient-stops))] from-teal-500/10 via-transparent to-transparent opacity-60"></div>
        
        <div className="relative max-w-3xl z-10 space-y-6">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-teal-200 text-xs font-semibold tracking-wider uppercase">
            <Sparkles size={14} className="text-[#D4AF37]" /> UMY Language & Intercultural Institute
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
            {t.heroTitle}
          </h1>
          <p className="text-slate-100 text-base md:text-lg font-light leading-relaxed max-w-2xl">
            {t.heroDesc}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              onClick={() => onStartRegistration(services[0].id)}
              className="bg-white hover:bg-slate-100 text-[#006C5B] font-bold px-6 py-3.5 rounded-full transition-all duration-200 flex items-center justify-center gap-2 shadow-lg animate-pulse"
              id="hero-register-btn"
            >
              {t.bookNow} <ChevronRight size={18} className={lang === "ar" ? "rotate-180" : ""} />
            </button>
            <button
              onClick={onNavigateToVerify}
              className="bg-[#D4AF37] hover:bg-[#c2a032] text-white font-bold px-6 py-3.5 rounded-full shadow-lg transition-all duration-200 flex items-center justify-center gap-2"
              id="hero-verify-btn"
            >
              {t.verifyQr} <ShieldCheck size={18} />
            </button>
          </div>
        </div>

        {/* Float Statistics Badge */}
        <div className="hidden lg:grid grid-cols-3 gap-6 absolute right-12 bottom-12 bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-6 text-center max-w-md">
          <div>
            <div className="text-2xl font-bold text-[#D4AF37]">15K+</div>
            <div className="text-[10px] text-teal-100 font-mono uppercase tracking-wider mt-0.5">Alumni Assisted</div>
          </div>
          <div className="border-x border-white/10 px-2">
            <div className="text-2xl font-bold text-teal-300">98.4%</div>
            <div className="text-[10px] text-teal-100 font-mono uppercase tracking-wider mt-0.5">Passing Rate</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-[#E07A5F]">5</div>
            <div className="text-[10px] text-teal-100 font-mono uppercase tracking-wider mt-0.5">Test Architectures</div>
          </div>
        </div>
      </section>

      {/* 2. STATS & ABOUT QUICK OVERVIEW */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4" id="landing-stats">
        {[
          { icon: <Award className="text-[#006C5B]" size={20} />, title: "ETS Certified", desc: "Official TOEFL provider" },
          { icon: <Users className="text-amber-500" size={20} />, title: "Instant Payments", desc: "Automated VA processing" },
          { icon: <Globe2 className="text-teal-600" size={20} />, title: "Dual Formats", desc: "Digital & Printed files" },
          { icon: <ShieldCheck className="text-rose-500" size={20} />, title: "Anti-Forgery QR", desc: "Encrypted verification keys" }
        ].map((item, index) => (
          <div key={index} className="bg-white border border-slate-100 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
            <div className="p-2.5 bg-slate-50 rounded-lg inline-block mb-3">
              {item.icon}
            </div>
            <h4 className="font-semibold text-slate-800 text-sm">{item.title}</h4>
            <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
          </div>
        ))}
      </section>

      {/* 3. CATALOGUE EXPLORER */}
      <section className="space-y-6" id="services-catalogue">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">{t.catalogTitle}</h2>
            <p className="text-sm text-slate-500 mt-1">
              {lang === "id" 
                ? "Pilih dari format tes bahasa, kursus persiapan imersif, dan layanan terjemahan tersumpah."
                : lang === "ar"
                ? "اختر من بين صيغ اختبارات اللغة، والدورات التحضيرية الغامرة، ومسارات الترجمة المعتمدة."
                : "Select from language testing formats, immersive test preparations, and sworn translation pipelines."
              }
            </p>
          </div>
          
          {/* Category Pills */}
          <div className="flex gap-2 bg-slate-100/60 p-1 rounded-xl self-start overflow-x-auto max-w-full">
            {["All", ServiceCategory.LanguageTest, ServiceCategory.Course, ServiceCategory.Translation, ServiceCategory.Proofreading].map((cat) => {
              const getCategoryLabel = (c: string) => {
                if (lang === "id") {
                  if (c === "All") return "Semua Layanan";
                  if (c === ServiceCategory.LanguageTest) return "Tes Bahasa";
                  if (c === ServiceCategory.Course) return "Kursus Persiapan";
                  if (c === ServiceCategory.Translation) return "Terjemahan Tersumpah";
                  if (c === ServiceCategory.Proofreading) return "Proofreading";
                } else if (lang === "ar") {
                  if (c === "All") return "جميع الخدمات";
                  if (c === ServiceCategory.LanguageTest) return "اختبارات اللغة";
                  if (c === ServiceCategory.Course) return "الدورات التحضيرية";
                  if (c === ServiceCategory.Translation) return "الترجمة المعتمدة";
                  if (c === ServiceCategory.Proofreading) return "التدقيق اللغوي";
                }
                return c === "All" ? "All Services" : c;
              };
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat as any)}
                  className={`text-xs px-3.5 py-1.5 rounded-lg font-medium transition-colors whitespace-nowrap ${
                    selectedCategory === cat
                      ? "bg-[#006C5B] text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-200"
                  }`}
                >
                  {getCategoryLabel(cat)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Search */}
        <div className="relative">
          <Search className={`${lang === "ar" ? "right-4" : "left-4"} absolute top-1/2 -translate-y-1/2 text-slate-400`} size={18} />
          <input
            type="text"
            placeholder={
              lang === "id"
                ? "Cari format tes bahasa, kursus persiapan, kode tersumpah..."
                : lang === "ar"
                ? "البحث عن صيغ اختبارات اللغة، الدورات التحضيرية..."
                : "Search language test formats, prep courses, sworn codes..."
            }
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full bg-white border border-slate-200 rounded-xl py-3.5 text-sm placeholder:text-slate-400 outline-none focus:border-[#006C5B] transition-colors ${
              lang === "ar" ? "pr-12 pl-4 text-right" : "pl-12 pr-4"
            }`}
          />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredServices.map((svc) => (
            <div 
              key={svc.id} 
              className={`bg-white border rounded-2xl p-6 shadow-sm flex flex-col justify-between transition-all hover:-translate-y-0.5 hover:shadow-md ${
                svc.isAvailable ? "border-slate-100" : "border-dashed border-slate-200 opacity-80"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono text-[#006C5B] bg-teal-50 px-2 py-0.5 rounded font-semibold uppercase">
                    {svc.code}
                  </span>
                  {!svc.isAvailable && (
                    <span className="text-[10px] text-amber-800 bg-amber-50 px-2 py-0.5 rounded font-semibold uppercase">
                      Coming Soon
                    </span>
                  )}
                </div>

                <h3 className="font-bold text-slate-800 text-lg mt-3 leading-snug">{svc.name}</h3>
                <p className="text-xs text-slate-500 mt-2 leading-relaxed h-12 overflow-hidden line-clamp-3">
                  {svc.description}
                </p>

                {/* Features list */}
                <div className="border-t border-slate-50 mt-4 pt-4">
                  <div className="space-y-1.5">
                    {svc.features.map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-slate-600">
                        <CheckCircle size={12} className="text-[#006C5B] shrink-0" />
                        <span className="truncate">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-100 mt-6 pt-4 flex items-center justify-between">
                <div>
                  <div className="text-[10px] text-slate-400 font-mono">ESTIMATED RATE</div>
                  <div className="text-lg font-extrabold text-slate-900">
                    IDR {svc.price.toLocaleString("id-ID")}
                    {svc.id === "svc-proof-thesis" && <span className="text-xs font-normal text-slate-500"> / pg</span>}
                  </div>
                </div>
                {svc.isAvailable ? (
                  <button
                    onClick={() => onStartRegistration(svc.id)}
                    className="bg-[#006C5B] hover:bg-[#005B4C] text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition-colors flex items-center gap-1"
                  >
                    Register <ChevronRight size={14} />
                  </button>
                ) : (
                  <span className="text-xs text-slate-400 font-semibold bg-slate-50 px-3 py-2 rounded-lg">
                    Unavailable
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. UPCOMING SCHEDULE SECTION */}
      <section className="bg-slate-50/70 border border-slate-100 rounded-2xl p-6 md:p-8 space-y-6" id="schedules-overview">
        <div>
          <span className="text-[10px] text-[#006C5B] bg-teal-50 px-2.5 py-1 rounded font-semibold uppercase tracking-wider">
            {lang === "id" ? "Kalender Tes Langsung" : lang === "ar" ? "تقاويم الاختبار المباشرة" : "Live Testing Calendars"}
          </span>
          <h2 className="text-2xl font-bold text-slate-900 mt-2">{t.schedulesTitle}</h2>
          <p className="text-sm text-slate-500 mt-1">
            {lang === "id" 
              ? "Telusuri sesi ujian bersertifikat yang tersedia. Daftar segera untuk mengamankan kursi Anda."
              : lang === "ar"
              ? "تصفح جلسات الاختبار المعتمدة والمتاحة. سجل فوراً لتأمين مقعدك."
              : "Browse available, certified proctoring cohorts. Register immediately to secure your session."
            }
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {schedules.map((sch) => {
            const isFull = sch.registeredCount >= sch.quota;
            const isWaitingList = sch.status === "Waiting List" || isFull;
            
            return (
              <div 
                key={sch.id} 
                className="bg-white border border-slate-100 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-800 truncate">
                      {sch.serviceName}
                    </span>
                    <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${
                      isFull 
                        ? "bg-rose-50 text-rose-700" 
                        : isWaitingList 
                          ? "bg-amber-50 text-amber-700" 
                          : "bg-emerald-50 text-emerald-700"
                    }`}>
                      {isFull 
                        ? (lang === "id" ? "PENUH (DAFTAR TUNGGU)" : lang === "ar" ? "ممتلئ (قائمة الانتظار)" : "FULL (WAITING LIST)") 
                        : isWaitingList 
                        ? (lang === "id" ? "DAFTAR TUNGGU" : lang === "ar" ? "قائمة الانتظار" : "WAITING LIST") 
                        : (lang === "id" ? "BUKA" : lang === "ar" ? "مفتوح" : "OPEN")}
                    </span>
                  </div>

                  <h3 className="font-bold text-sm text-slate-900 mt-1.5">{sch.batchName}</h3>

                  <div className="grid grid-cols-2 gap-3 mt-4 text-xs text-slate-600">
                    <div className="flex items-center gap-1.5">
                      <Calendar size={14} className="text-slate-400" />
                      <span>{sch.date}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock size={14} className="text-slate-400" />
                      <span>{sch.time}</span>
                    </div>
                    <div className="col-span-2 flex items-start gap-1.5 mt-1">
                      <MapPin size={14} className="text-slate-400 shrink-0 mt-0.5" />
                      <span className="line-clamp-1">{sch.location}</span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-50 pt-3 flex items-center justify-between">
                  <div className="text-xs">
                    <span className="text-slate-400">{lang === "id" ? "Status kuota: " : lang === "ar" ? "حالة الحصة: " : "Quota status: "}</span>
                    <span className="font-semibold text-slate-800">
                      {sch.registeredCount}/{sch.quota} {lang === "id" ? "Slot" : lang === "ar" ? "مقاعد" : "Slots"}
                    </span>
                  </div>
                  <button
                    onClick={() => onStartRegistration(sch.serviceId, sch.id)}
                    className={`text-xs font-semibold px-3.5 py-2 rounded-lg transition-colors ${
                      isFull 
                        ? "bg-amber-500 hover:bg-amber-600 text-white" 
                        : "bg-[#006C5B] hover:bg-[#005B4C] text-white"
                    }`}
                  >
                    {isFull 
                      ? (lang === "id" ? "Antrean Daftar Tunggu" : lang === "ar" ? "قائمة الانتظار" : "Queue Waiting List") 
                      : (lang === "id" ? "Pesan Kursi" : lang === "ar" ? "حجز مقعد" : "Book Seat")}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. REGISTRATION PROCESS STEPS */}
      <section className="space-y-6" id="registration-guide">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-900">How to Book Language Services</h2>
          <p className="text-sm text-slate-500 mt-1">Follow our straightforward digital registration pipeline.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
          {[
            { step: "01", title: "Select Service & Cohort", desc: "Choose your preferred language exam type and dates from our calendar." },
            { step: "02", title: "Generate VA Invoice", desc: "Instantly create your 16-digit Virtual Account for seamless billing." },
            { step: "03", title: "Settle Payment", desc: "Transfer via standard m-banking or bank outlets. Auto-verifies in seconds." },
            { step: "04", title: "Receive E-Ticket", desc: "Download your PDF e-ticket containing test center details and schedules." }
          ].map((item, index) => (
            <div key={index} className="bg-white border border-slate-100 rounded-xl p-6 shadow-sm text-center relative">
              <span className="w-8 h-8 rounded-full bg-teal-50 text-[#006C5B] font-bold text-sm flex items-center justify-center mx-auto mb-4">
                {item.step}
              </span>
              <h4 className="font-semibold text-slate-800 text-sm">{item.title}</h4>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. TESTIMONIALS */}
      <section className="space-y-6" id="testimonials">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-900">What Our Alumni Say</h2>
          <p className="text-sm text-slate-500 mt-1">Read reviews from students and lecturers who succeeded with LINC.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              name: "Farhan Mahendra",
              role: "Undergraduate Student, Medicine UMY",
              content: "The computerized ODS service was highly efficient. I registered on Monday morning, completed the test by noon, and had my official certified certificate in hand by 16:30 for my student exchange submission!"
            },
            {
              name: "Annisa Lutfi",
              role: "Alumna, Hubungan Internasional UMY",
              content: "Thanks to the online OEPT, I secured my language validation from home without travelling to Yogyakarta. MyLINC's digital platform handled payment validation instantly."
            },
            {
              name: "Bambang W.",
              role: "UMY Academic Staff Coordinator",
              content: "Switching from paper rosters to MyLINC automated schedules reduced manual queue processing times significantly. The automatic waiting list transition keeps cohorts filled."
            }
          ].map((t, index) => (
            <div key={index} className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
              <p className="text-xs text-slate-600 leading-relaxed italic">
                "{t.content}"
              </p>
              <div className="flex items-center gap-3 border-t border-slate-50 mt-4 pt-3">
                <div className="w-9 h-9 rounded-full bg-[#006C5B]/10 flex items-center justify-center text-[#006C5B] font-semibold text-sm">
                  {t.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-xs">{t.name}</h4>
                  <p className="text-[10px] text-slate-400">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-100 pt-10" id="landing-footer">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-3">
            <h3 className="font-bold text-[#006C5B] text-lg">MyLINC</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              One Account for All Language Services. Digitizing language testing, training, and certified translations at Universitas Muhammadiyah Yogyakarta.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-slate-800 text-xs uppercase tracking-wider mb-3">Language Services</h4>
            <ul className="space-y-2 text-xs text-slate-500">
              <li>Computer Based Test (CBT)</li>
              <li>Paper Based Test (PBT)</li>
              <li>Online Proctored Exams (OEPT)</li>
              <li>Official TOEFL Home Edition</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-slate-800 text-xs uppercase tracking-wider mb-3">UMY Portal Links</h4>
            <ul className="space-y-2 text-xs text-slate-500">
              <li><a href="https://umy.ac.id" target="_blank" rel="noreferrer" className="hover:underline">UMY Main Site</a></li>
              <li><a href="https://krs.umy.ac.id" target="_blank" rel="noreferrer" className="hover:underline">Student KRS Portal</a></li>
              <li><a href="https://linc.umy.ac.id" target="_blank" rel="noreferrer" className="hover:underline">LINC Academic Office</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-slate-800 text-xs uppercase tracking-wider mb-3">LINC Office Address</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Pascasarjana Building Ground & 2nd Floor, Universitas Muhammadiyah Yogyakarta.<br />
              Jalan Brawijaya, Kasihan, Bantul, Yogyakarta 55183.<br />
              📧 linc@umy.ac.id | 📞 +62 (274) 387656
            </p>
          </div>
        </div>
        <div className="border-t border-slate-100 mt-8 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 Universitas Muhammadiyah Yogyakarta. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#about" className="hover:underline">Privacy Policy</a>
            <a href="#terms" className="hover:underline">Terms of Service</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
