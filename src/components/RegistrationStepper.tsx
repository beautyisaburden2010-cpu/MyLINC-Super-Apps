/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  Check, 
  ChevronRight, 
  ChevronLeft, 
  CreditCard, 
  Calendar, 
  MapPin, 
  User, 
  FileCheck, 
  QrCode, 
  Sparkles,
  AlertCircle,
  Copy
} from "lucide-react";
import { Service, Schedule, User as AppUser, Registration, Invoice, PaymentStatus, RegistrationStatus, PaymentMethod } from "../types";
import { getStoredData, setStoredData } from "../data";

interface RegistrationStepperProps {
  services: Service[];
  schedules: Schedule[];
  currentUser: AppUser;
  initialServiceId?: string;
  initialScheduleId?: string;
  onComplete: () => void;
}

export default function RegistrationStepper({
  services,
  schedules,
  currentUser,
  initialServiceId,
  initialScheduleId,
  onComplete
}: RegistrationStepperProps) {
  // Stepper state
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedSchedule, setSelectedSchedule] = useState<Schedule | null>(null);
  const [selectedSession, setSelectedSession] = useState<string>("");
  
  // Simulated invoice/payment state
  const [generatedInvoice, setGeneratedInvoice] = useState<Invoice | null>(null);
  const [generatedReg, setGeneratedReg] = useState<Registration | null>(null);
  const [paymentDone, setPaymentDone] = useState(false);
  const [copiedVa, setCopiedVa] = useState(false);

  // Set default selections based on props
  useEffect(() => {
    if (initialServiceId) {
      const svc = services.find(s => s.id === initialServiceId);
      if (svc) setSelectedService(svc);
    }
    if (initialScheduleId) {
      const sch = schedules.find(s => s.id === initialScheduleId);
      if (sch) {
        setSelectedSchedule(sch);
        if (sch.sessions && sch.sessions.length > 0) {
          setSelectedSession(sch.sessions[0]);
        }
      }
    }
  }, [initialServiceId, initialScheduleId, services, schedules]);

  // Handle service change
  const handleSelectService = (svc: Service) => {
    setSelectedService(svc);
    setSelectedSchedule(null);
    setSelectedSession("");
  };

  // Handle schedule change
  const handleSelectSchedule = (sch: Schedule) => {
    setSelectedSchedule(sch);
    if (sch.sessions && sch.sessions.length > 0) {
      setSelectedSession(sch.sessions[0]);
    } else {
      setSelectedSession("");
    }
  };

  // Stepper steps configuration
  const stepsList = [
    "Choose Service",
    "Choose Schedule",
    "Choose Session",
    "Review Booking",
    "Generate Invoice",
    "Simulate Payment",
    "Confirmation",
    "E-Ticket Issued"
  ];

  // Logic to proceed from Step 4 (Review) to Step 5 (Invoice Generation)
  const handleGenerateInvoiceAndReg = () => {
    if (!selectedService || !selectedSchedule || !selectedSession) return;

    const regId = "reg-" + Math.random().toString(36).substr(2, 9);
    const invId = "inv-" + Math.random().toString(36).substr(2, 9);
    const invoiceNum = "INV-20260714-" + Math.floor(100 + Math.random() * 900);
    const vaNumber = "8823" + Math.floor(100000000000 + Math.random() * 900000000000);
    const ticketCode = "LINC-" + selectedService.code.split("-")[1] + "-" + Math.random().toString(36).substr(2, 6).toUpperCase();

    // Create Invoice
    const newInvoice: Invoice = {
      id: invId,
      invoiceNumber: invoiceNum,
      registrationId: regId,
      participantName: currentUser.name,
      participantEmail: currentUser.email,
      serviceName: selectedService.name,
      amount: selectedService.price,
      dueDate: "2026-07-15 05:40",
      status: PaymentStatus.Unpaid,
      vaNumber: vaNumber
    };

    const isWaitingList = selectedSchedule.registeredCount >= selectedSchedule.quota;

    // Create Registration
    const newReg: Registration = {
      id: regId,
      participantId: currentUser.id,
      participantName: currentUser.name,
      participantEmail: currentUser.email,
      serviceId: selectedService.id,
      serviceName: selectedService.name,
      scheduleId: selectedSchedule.id,
      scheduleDate: selectedSchedule.date,
      scheduleTime: selectedSchedule.time,
      sessionName: selectedSession,
      status: isWaitingList ? RegistrationStatus.WaitingList : RegistrationStatus.PendingPayment,
      createdAt: new Date().toISOString(),
      invoiceId: invId,
      eTicketCode: ticketCode
    };

    setGeneratedInvoice(newInvoice);
    setGeneratedReg(newReg);
    setStep(5);
  };

  // Settle Payment Simulator
  const handleSimulatePayment = () => {
    if (!generatedInvoice || !generatedReg) return;

    const updatedInvoice: Invoice = {
      ...generatedInvoice,
      status: PaymentStatus.Paid,
      paymentMethod: PaymentMethod.VirtualAccount,
      paymentTime: new Date().toLocaleString()
    };

    const isWaitingList = generatedReg.status === RegistrationStatus.WaitingList;

    const updatedReg: Registration = {
      ...generatedReg,
      status: isWaitingList ? RegistrationStatus.WaitingList : RegistrationStatus.Confirmed
    };

    setGeneratedInvoice(updatedInvoice);
    setGeneratedReg(updatedReg);
    setPaymentDone(true);
    setStep(7);

    // Save registration & invoice to global localStorage databases!
    const globalRegs = getStoredData<Registration[]>("mylinc_registrations", []);
    const globalInvs = getStoredData<Invoice[]>("mylinc_invoices", []);
    const globalSchedules = getStoredData<Schedule[]>("mylinc_schedules", []);

    // Increment registered count for the schedule
    const updatedSchedules = globalSchedules.map(sch => {
      if (sch.id === selectedSchedule?.id) {
        const nextCount = sch.registeredCount + 1;
        return {
          ...sch,
          registeredCount: nextCount,
          status: nextCount >= sch.quota ? ("Full" as const) : ("Open" as const)
        };
      }
      return sch;
    });

    setStoredData("mylinc_registrations", [updatedReg, ...globalRegs]);
    setStoredData("mylinc_invoices", [updatedInvoice, ...globalInvs]);
    setStoredData("mylinc_schedules", updatedSchedules);
  };

  const copyVA = () => {
    if (generatedInvoice?.vaNumber) {
      navigator.clipboard.writeText(generatedInvoice.vaNumber);
      setCopiedVa(true);
      setTimeout(() => setCopiedVa(false), 2000);
    }
  };

  const currentSchedules = schedules.filter(sch => sch.serviceId === selectedService?.id);

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 md:p-8 space-y-8 animate-fadeIn" id="stepper-widget">
      
      {/* Title */}
      <div className="border-b border-slate-50 pb-4">
        <span className="text-[10px] text-[#006C5B] bg-teal-50 px-2.5 py-1 rounded font-semibold uppercase tracking-wider">
          Unified Booking Gateway
        </span>
        <h1 className="text-xl font-bold text-slate-900 mt-2">Language Service Registration</h1>
        <p className="text-xs text-slate-500 mt-1">
          Complete the active booking nodes. Registering as <strong className="text-slate-800">{currentUser.name}</strong> ({currentUser.email}).
        </p>
      </div>

      {/* STEP INDICATOR - Scrollable Row */}
      <div className="flex justify-between items-center overflow-x-auto gap-4 pb-4 border-b border-slate-50 scrollbar-thin">
        {stepsList.map((st, idx) => {
          const stepNum = idx + 1;
          const isCompleted = step > stepNum;
          const isActive = step === stepNum;

          return (
            <div key={idx} className="flex items-center gap-2 shrink-0">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                isCompleted 
                  ? "bg-[#006C5B] text-white" 
                  : isActive 
                    ? "bg-[#D4AF37] text-slate-900 ring-4 ring-amber-100" 
                    : "bg-slate-100 text-slate-400"
              }`}>
                {isCompleted ? <Check size={14} /> : stepNum}
              </div>
              <span className={`text-xs font-medium ${isActive ? "text-slate-900 font-semibold" : "text-slate-400"}`}>
                {st}
              </span>
              {idx < stepsList.length - 1 && <ChevronRight size={12} className="text-slate-300" />}
            </div>
          );
        })}
      </div>

      {/* STEP BODY */}
      <div className="min-h-[300px]" id="step-content">

        {/* STEP 1: CHOOSE SERVICE */}
        {step === 1 && (
          <div className="space-y-4 animate-fadeIn">
            <h2 className="font-bold text-slate-800 text-sm uppercase tracking-wider mb-2">Step 1: Choose Language Service</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {services.filter(s => s.isAvailable).map((svc) => (
                <div
                  key={svc.id}
                  onClick={() => handleSelectService(svc)}
                  className={`border p-5 rounded-xl cursor-pointer transition-all hover:shadow-sm ${
                    selectedService?.id === svc.id
                      ? "border-[#006C5B] bg-teal-50/20 shadow-sm ring-2 ring-teal-500/10"
                      : "border-slate-100 hover:border-slate-200"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[10px] text-[#006C5B] bg-teal-50 px-2 py-0.5 rounded font-semibold font-mono">
                        {svc.code}
                      </span>
                      <h3 className="font-bold text-slate-900 text-sm mt-2">{svc.name}</h3>
                      <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">{svc.description}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-semibold text-slate-500 font-mono">IDR</span>
                      <div className="text-sm font-extrabold text-slate-900">
                        {svc.price.toLocaleString("id-ID")}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 2: CHOOSE SCHEDULE */}
        {step === 2 && (
          <div className="space-y-4 animate-fadeIn">
            <h2 className="font-bold text-slate-800 text-sm uppercase tracking-wider">
              Step 2: Choose Test Schedule ({selectedService?.name})
            </h2>

            {currentSchedules.length === 0 ? (
              <div className="text-center py-10 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                <AlertCircle className="mx-auto text-slate-400 mb-2" size={24} />
                <p className="text-xs text-slate-500">No active proctored cohorts found for this selection.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentSchedules.map((sch) => {
                  const isFull = sch.registeredCount >= sch.quota;
                  
                  return (
                    <div
                      key={sch.id}
                      onClick={() => handleSelectSchedule(sch)}
                      className={`border p-5 rounded-xl cursor-pointer transition-all hover:shadow-sm ${
                        selectedSchedule?.id === sch.id
                          ? "border-[#006C5B] bg-teal-50/20 shadow-sm ring-2 ring-teal-500/10"
                          : "border-slate-100 hover:border-slate-200"
                      }`}
                    >
                      <div className="flex justify-between items-start gap-2">
                        <h3 className="font-bold text-slate-900 text-sm">{sch.batchName}</h3>
                        <span className={`text-[9px] px-2 py-0.5 rounded font-bold ${
                          isFull ? "bg-amber-100 text-amber-800" : "bg-emerald-100 text-emerald-800"
                        }`}>
                          {isFull ? "WAITING LIST" : "OPEN"}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 mt-3">
                        <div className="flex items-center gap-1.5">
                          <Calendar size={12} className="text-slate-400" />
                          <span>{sch.date}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <CreditCard size={12} className="text-slate-400" />
                          <span>{sch.time}</span>
                        </div>
                        <div className="col-span-2 flex items-start gap-1.5 mt-1 text-slate-500">
                          <MapPin size={12} className="text-slate-400 shrink-0 mt-0.5" />
                          <span className="line-clamp-1">{sch.location}</span>
                        </div>
                      </div>

                      <div className="border-t border-slate-50 mt-4 pt-2.5 text-xs text-slate-500 flex justify-between items-center">
                        <span>Cohort size: <strong>{sch.quota}</strong> max</span>
                        <span>Reserved: <strong>{sch.registeredCount}</strong> seat(s)</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* STEP 3: CHOOSE SESSION */}
        {step === 3 && (
          <div className="space-y-4 animate-fadeIn">
            <h2 className="font-bold text-slate-800 text-sm uppercase tracking-wider">
              Step 3: Choose Testing Session Block
            </h2>
            <p className="text-xs text-slate-500">
              Each schedule contains isolated time blocks. Choose an optimal block to prevent academic conflicts.
            </p>

            {selectedSchedule?.sessions && selectedSchedule.sessions.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {selectedSchedule.sessions.map((sess) => (
                  <div
                    key={sess}
                    onClick={() => setSelectedSession(sess)}
                    className={`border p-4 rounded-xl cursor-pointer transition-all text-center ${
                      selectedSession === sess
                        ? "border-[#006C5B] bg-teal-50/20 shadow-sm ring-2 ring-teal-500/10 font-medium"
                        : "border-slate-100 hover:border-slate-200"
                    }`}
                  >
                    <Check className={`mx-auto mb-2 text-[#006C5B] transition-opacity ${selectedSession === sess ? "opacity-100" : "opacity-0"}`} size={16} />
                    <span className="text-xs text-slate-700">{sess}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 bg-slate-50 rounded-xl">
                <p className="text-xs text-slate-500">No session configuration attached to this schedule.</p>
              </div>
            )}
          </div>
        )}

        {/* STEP 4: REVIEW BOOKING */}
        {step === 4 && (
          <div className="space-y-6 animate-fadeIn">
            <h2 className="font-bold text-slate-800 text-sm uppercase tracking-wider">
              Step 4: Review Registration Information
            </h2>
            
            <div className="bg-slate-50/70 rounded-xl border border-slate-100 p-5 md:p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-b border-slate-200/60 pb-4 text-xs">
                <div>
                  <span className="text-slate-400 font-mono">PARTICIPANT PROFILE</span>
                  <div className="font-bold text-slate-800 mt-0.5">{currentUser.name}</div>
                  <div className="text-slate-500 mt-0.5">{currentUser.email}</div>
                </div>
                <div>
                  <span className="text-slate-400 font-mono">SELECTED TEST SERVICE</span>
                  <div className="font-bold text-slate-800 mt-0.5">{selectedService?.name}</div>
                  <div className="text-[#006C5B] font-medium mt-0.5">{selectedService?.code}</div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-b border-slate-200/60 pb-4 text-xs">
                <div>
                  <span className="text-slate-400 font-mono">EXAM COHORT & SESSION</span>
                  <div className="font-bold text-slate-800 mt-0.5">{selectedSchedule?.batchName}</div>
                  <div className="text-slate-500 mt-0.5">{selectedSession}</div>
                </div>
                <div>
                  <span className="text-slate-400 font-mono">EXAM ROOM / VENUE</span>
                  <div className="font-bold text-slate-800 mt-0.5">{selectedSchedule?.location}</div>
                  <div className="text-slate-500 mt-0.5">Please arrive 30 mins early</div>
                </div>
              </div>

              <div className="flex justify-between items-center pt-2">
                <div>
                  <span className="text-xs text-slate-400 font-mono">TOTAL SERVICE REGISTRATION FEE</span>
                  <div className="text-xl font-black text-slate-900 mt-0.5">
                    IDR {selectedService?.price.toLocaleString("id-ID")}
                  </div>
                </div>
                {selectedSchedule && selectedSchedule.registeredCount >= selectedSchedule.quota && (
                  <div className="bg-amber-50 border border-amber-200 text-amber-800 rounded-lg p-2.5 max-w-xs text-[10px] leading-relaxed">
                    <strong>Notice:</strong> Cohort seats are full. Proceeding will register you on LINC's <strong>Waiting List</strong>.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* STEP 5: GENERATE INVOICE */}
        {step === 5 && generatedInvoice && (
          <div className="space-y-6 animate-fadeIn">
            <h2 className="font-bold text-slate-800 text-sm uppercase tracking-wider text-center">
              Step 5: Virtual Account Invoice Generated
            </h2>

            <div className="max-w-md mx-auto bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
              <div className="bg-[#006C5B] p-5 text-white text-center">
                <span className="text-[10px] bg-white/10 px-2.5 py-1 rounded font-mono uppercase">
                  UMY VA Billing System
                </span>
                <div className="text-lg font-bold mt-1">{generatedInvoice.invoiceNumber}</div>
              </div>

              <div className="p-6 space-y-4 text-xs">
                <div className="text-center space-y-1">
                  <span className="text-slate-400 uppercase tracking-wide font-mono">BILLING DEPOSIT</span>
                  <div className="text-2xl font-black text-slate-900">
                    IDR {generatedInvoice.amount.toLocaleString("id-ID")}
                  </div>
                </div>

                <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 font-mono">VIRTUAL ACCOUNT NO</span>
                    <div className="text-base font-bold text-slate-800 tracking-wider mt-0.5">
                      {generatedInvoice.vaNumber}
                    </div>
                  </div>
                  <button
                    onClick={copyVA}
                    className="p-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    <span className="text-[10px] font-semibold text-[#006C5B]">
                      {copiedVa ? "Copied" : "Copy"}
                    </span>
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs pt-2">
                  <div>
                    <span className="text-slate-400">Account Owner</span>
                    <div className="font-semibold text-slate-800 mt-0.5">MyLINC - {currentUser.name}</div>
                  </div>
                  <div>
                    <span className="text-slate-400">Settle Deadline</span>
                    <div className="font-semibold text-rose-500 mt-0.5">24 Hours (Immediate)</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 6: SIMULATE PAYMENT */}
        {step === 6 && generatedInvoice && (
          <div className="space-y-6 animate-fadeIn text-center">
            <h2 className="font-bold text-slate-800 text-sm uppercase tracking-wider">
              Step 6: Payment Gateway Simulator
            </h2>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              In a production setting, UMY's Bank Webhook triggers auto-approval. Use our mock payment trigger below to simulate student settlement.
            </p>

            <div className="max-w-sm mx-auto border border-dashed border-slate-200 rounded-xl p-6 bg-slate-50/50 space-y-4">
              <CreditCard className="mx-auto text-slate-400" size={32} />
              
              <div className="text-xs text-slate-600">
                Billing Account: <strong className="text-slate-800">{generatedInvoice.vaNumber}</strong> <br />
                Amount Due: <strong className="text-slate-800">IDR {generatedInvoice.amount.toLocaleString("id-ID")}</strong>
              </div>

              <button
                onClick={handleSimulatePayment}
                className="w-full bg-[#006C5B] hover:bg-[#005B4C] text-white text-xs font-semibold py-3 rounded-lg shadow-sm transition-all"
                id="simulate-pay-btn"
              >
                💸 Confirm & Settle Mock Payment (PAID)
              </button>
            </div>
          </div>
        )}

        {/* STEP 7: AUTOMATIC CONFIRMATION */}
        {step === 7 && (
          <div className="space-y-6 animate-fadeIn text-center">
            <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4">
              <Check size={24} />
            </div>
            
            <h2 className="font-extrabold text-slate-900 text-lg">
              {generatedReg?.status === RegistrationStatus.WaitingList 
                ? "Registered on Waiting List!" 
                : "Payment Settled Successfully!"}
            </h2>
            <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
              Our automated system successfully registered your payment logs. An official reservation packet has been bound to your LINC student profile database.
            </p>

            <div className="max-w-sm mx-auto bg-slate-50 rounded-xl p-4 border border-slate-100 text-left text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-400">Transaction Status</span>
                <span className="font-semibold text-emerald-600 uppercase">Auto-Confirmed</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Registered Service</span>
                <span className="font-semibold text-slate-800">{selectedService?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Invoice Reference</span>
                <span className="font-mono text-slate-800">{generatedInvoice?.invoiceNumber}</span>
              </div>
            </div>
          </div>
        )}

        {/* STEP 8: E-TICKET GENERATION */}
        {step === 8 && generatedReg && (
          <div className="space-y-6 animate-fadeIn" id="e-ticket-widget">
            <h2 className="font-bold text-slate-800 text-sm uppercase tracking-wider text-center">
              Step 8: Digital Exam E-Ticket Issued
            </h2>

            {/* E-TICKET LAYOUT */}
            <div className="max-w-lg mx-auto bg-white border border-slate-200 rounded-2xl shadow-md overflow-hidden relative">
              
              {/* Ticket Top */}
              <div className="bg-gradient-to-r from-[#006C5B] to-[#004D41] p-5 text-white flex justify-between items-center">
                <div>
                  <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded font-semibold tracking-wider uppercase">
                    Official Exam Ticket
                  </span>
                  <div className="font-extrabold text-sm mt-1">{generatedReg.serviceName}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-mono font-bold text-teal-300">{generatedReg.eTicketCode}</div>
                  <span className="text-[9px] text-teal-100 uppercase tracking-wider">TICKET REF</span>
                </div>
              </div>

              {/* Ticket Content */}
              <div className="p-6 space-y-4 text-xs border-b border-dashed border-slate-200 relative">
                {/* Side half cuts for ticket styling */}
                <div className="absolute left-0 top-full -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-slate-100 rounded-full border border-slate-200"></div>
                <div className="absolute right-0 top-full translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-slate-100 rounded-full border border-slate-200"></div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-slate-400 font-mono">CANDIDATE NAME</span>
                    <div className="font-bold text-slate-800 mt-0.5">{generatedReg.participantName}</div>
                    <div className="text-[10px] text-slate-500">{generatedReg.participantEmail}</div>
                  </div>
                  <div>
                    <span className="text-slate-400 font-mono">EXAM SESSION</span>
                    <div className="font-bold text-slate-800 mt-0.5">{generatedReg.sessionName}</div>
                    <div className="text-[10px] text-slate-500">{generatedReg.scheduleDate}</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div>
                    <span className="text-slate-400 font-mono">TEST CENTER VENUE</span>
                    <div className="font-bold text-[#006C5B] mt-0.5">{selectedSchedule?.location}</div>
                  </div>
                  <div>
                    <span className="text-slate-400 font-mono">STATUS</span>
                    <div className="font-semibold text-emerald-600 mt-0.5 uppercase">
                      {generatedReg.status}
                    </div>
                  </div>
                </div>
              </div>

              {/* Ticket Barcode / Bottom */}
              <div className="p-6 bg-slate-50 flex flex-col items-center justify-center text-center space-y-3">
                {/* Barcode Mock */}
                <div className="w-full max-w-xs h-10 bg-slate-900 rounded flex items-center justify-around p-2 text-white/50 text-[10px] font-mono select-none overflow-hidden">
                  || | |||| | ||||| | ||| || ||| | |||| | ||| || | |||| ||
                </div>
                <div className="text-[9px] text-slate-400 font-mono">
                  PRESENT THIS BARCODE ON YOUR PHONE AT THE FRONT DESK FOR ADMISSION
                </div>
              </div>

            </div>
          </div>
        )}

      </div>

      {/* FOOTER NAV CONTROLS */}
      <div className="flex justify-between items-center pt-4 border-t border-slate-100">
        {step > 1 && step < 5 && (
          <button
            onClick={() => setStep(prev => prev - 1)}
            className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-800 bg-slate-50 px-4 py-2 rounded-lg border border-slate-100 transition-colors"
          >
            <ChevronLeft size={14} /> Back
          </button>
        )}
        <div className="flex-grow"></div>

        {step === 1 && selectedService && (
          <button
            onClick={() => setStep(2)}
            className="flex items-center gap-1.5 text-xs font-semibold bg-[#006C5B] hover:bg-[#005B4C] text-white px-5 py-2.5 rounded-lg transition-colors ml-auto"
            id="stepper-next-1"
          >
            Next: Select Calendar <ChevronRight size={14} />
          </button>
        )}

        {step === 2 && selectedSchedule && (
          <button
            onClick={() => setStep(3)}
            className="flex items-center gap-1.5 text-xs font-semibold bg-[#006C5B] hover:bg-[#005B4C] text-white px-5 py-2.5 rounded-lg transition-colors ml-auto"
            id="stepper-next-2"
          >
            Next: Select Session <ChevronRight size={14} />
          </button>
        )}

        {step === 3 && selectedSession && (
          <button
            onClick={() => setStep(4)}
            className="flex items-center gap-1.5 text-xs font-semibold bg-[#006C5B] hover:bg-[#005B4C] text-white px-5 py-2.5 rounded-lg transition-colors ml-auto"
            id="stepper-next-3"
          >
            Next: Review Booking <ChevronRight size={14} />
          </button>
        )}

        {step === 4 && (
          <button
            onClick={handleGenerateInvoiceAndReg}
            className="flex items-center gap-1.5 text-xs font-semibold bg-[#006C5B] hover:bg-[#005B4C] text-white px-5 py-2.5 rounded-lg transition-colors ml-auto"
            id="stepper-next-4"
          >
            Generate Invoice <CreditCard size={14} />
          </button>
        )}

        {step === 5 && (
          <button
            onClick={() => setStep(6)}
            className="flex items-center gap-1.5 text-xs font-semibold bg-[#006C5B] hover:bg-[#005B4C] text-white px-5 py-2.5 rounded-lg transition-colors ml-auto"
            id="stepper-next-5"
          >
            Proceed to Payment <ChevronRight size={14} />
          </button>
        )}

        {step === 7 && (
          <button
            onClick={() => setStep(8)}
            className="flex items-center gap-1.5 text-xs font-semibold bg-[#006C5B] hover:bg-[#005B4C] text-white px-5 py-2.5 rounded-lg transition-colors ml-auto"
          >
            Issue E-Ticket <ChevronRight size={14} />
          </button>
        )}

        {step === 8 && (
          <button
            onClick={onComplete}
            className="flex items-center gap-1.5 text-xs font-semibold bg-[#006C5B] hover:bg-[#005B4C] text-white px-5 py-2.5 rounded-lg transition-colors ml-auto"
            id="stepper-finish-btn"
          >
            Go to My Dashboard <Check size={14} />
          </button>
        )}
      </div>

    </div>
  );
}
