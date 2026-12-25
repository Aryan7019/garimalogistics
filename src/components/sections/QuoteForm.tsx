"use client";

import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  CarFront,
  CheckCircle2,
  Loader2,
  Mail,
  MessageCircle,
  Send,
  Truck,
} from "lucide-react";
import { COMPANY } from "@/data/company";

const SERVICE_OPTIONS = [
  { value: "transportation", label: "Transportation", Icon: Truck },
  { value: "car-rental", label: "Car Rental", Icon: CarFront },
];

interface QuoteFormProps {
  defaultService?: string;
}

export function QuoteForm({ defaultService = "transportation" }: QuoteFormProps) {
  const validDefault =
    defaultService === "car-rental" ? "car-rental" : "transportation";

  const [form, setForm] = useState({
    name: "",
    phone: "",
    company: "",
    service: validDefault,
    details: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [needsConfig, setNeedsConfig] = useState(false);

  const selectedLabel =
    SERVICE_OPTIONS.find((s) => s.value === form.service)?.label ?? form.service;

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Query: ${selectedLabel}${form.name ? ` — ${form.name}` : ""}`
    );
    const body = encodeURIComponent(
      `Service: ${selectedLabel}\nName: ${form.name}\nContact Number: ${form.phone}\nCompany Name: ${form.company || "N/A"}\nDetails: ${form.details || "N/A"}`
    );
    return `mailto:${COMPANY.email}?subject=${subject}&body=${body}`;
  };

  const buildWhatsAppHref = () => {
    const txt = encodeURIComponent(
      `Hello Garima Logistics, I have a query.\nService: ${selectedLabel}\nName: ${form.name}\nContact Number: ${form.phone}${form.company ? `\nCompany: ${form.company}` : ""}${form.details ? `\nDetails: ${form.details}` : ""}`
    );
    return `https://wa.me/${COMPANY.whatsappNumber}?text=${txt}`;
  };

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");
    setNeedsConfig(false);

    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (res.ok && data.ok) {
        setStatus("success");
        setFeedback(
          data.message || "Thank you! Your query has been sent to our team."
        );
      } else {
        setStatus("error");
        setNeedsConfig(Boolean(data.notConfigured));
        setFeedback(
          data.error ||
            "Could not send your query right now. Please try WhatsApp or email directly."
        );
      }
    } catch {
      setStatus("error");
      setFeedback(
        "Network error while sending request. Please try again or reach us on WhatsApp."
      );
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-[#CBE2D6] bg-[#F4FAF7] p-8 text-center">
        <div className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#076D4B] text-white">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="text-xl font-bold text-[#0F1F18]">Message Sent</h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-[#4B5E56]">{feedback}</p>
        <p className="mt-3 font-mono text-xs text-[#076D4B]">
          Need quick assistance? Call {COMPANY.tollFree}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              setStatus("idle");
              setForm({
                name: "",
                phone: "",
                company: "",
                service: validDefault,
                details: "",
              });
            }}
            className="cursor-pointer rounded-full border border-[#CBE0D6] bg-white px-5 py-2.5 text-xs font-semibold text-[#0F1F18] hover:border-[#076D4B]"
          >
            Send Another Query
          </button>
          <a
            href={buildWhatsAppHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#1EBE5D]"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            Also Share on WhatsApp
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-[#DCE8E1] bg-white p-6 shadow-[0_8px_30px_rgba(15,31,24,0.04)] sm:p-8"
    >
      <div className="mb-6">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#076D4B]">
          Quick Inquiry
        </p>
        <h3 className="mt-1 text-2xl font-bold text-[#0F1F18]">
          Get in Touch
        </h3>
        <p className="mt-1 text-xs text-[#4B5E56]">
          Share a few quick details and our team will get back to you.
        </p>
      </div>

      {/* Choice Between Two Services */}
      <div className="mb-5">
        <label className="mb-2 block text-xs font-semibold text-[#0F1F18]">
          Select Service *
        </label>
        <div className="grid grid-cols-2 gap-3">
          {SERVICE_OPTIONS.map(({ value, label, Icon }) => {
            const active = form.service === value;
            return (
              <button
                key={value}
                type="button"
                onClick={() => setForm((f) => ({ ...f, service: value }))}
                className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                  active
                    ? "border-[#076D4B] bg-[#076D4B] text-white shadow-xs"
                    : "border-[#DCE8E1] bg-[#F8FBF9] text-[#2A3E36] hover:border-[#076D4B]/50"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="q-name" className="mb-1.5 block text-xs font-semibold text-[#0F1F18]">
              Name *
            </label>
            <input
              id="q-name"
              required
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              placeholder="Your name"
              className="w-full rounded-xl border border-[#DCE8E1] bg-[#FAFDFB] px-3.5 py-2.5 text-sm text-[#0F1F18] outline-none transition focus:border-[#076D4B] focus:bg-white focus:ring-2 focus:ring-[#076D4B]/12"
            />
          </div>

          <div>
            <label htmlFor="q-phone" className="mb-1.5 block text-xs font-semibold text-[#0F1F18]">
              Contact Number *
            </label>
            <input
              id="q-phone"
              required
              type="tel"
              value={form.phone}
              onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
              placeholder="+91 XXXXX XXXXX"
              className="w-full rounded-xl border border-[#DCE8E1] bg-[#FAFDFB] px-3.5 py-2.5 text-sm text-[#0F1F18] outline-none transition focus:border-[#076D4B] focus:bg-white focus:ring-2 focus:ring-[#076D4B]/12"
            />
          </div>
        </div>

        <div>
          <label htmlFor="q-company" className="mb-1.5 block text-xs font-semibold text-[#0F1F18]">
            Company Name <span className="font-normal text-[#6B7E76]">(Optional)</span>
          </label>
          <input
            id="q-company"
            value={form.company}
            onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))}
            placeholder="Your organization name"
            className="w-full rounded-xl border border-[#DCE8E1] bg-[#FAFDFB] px-3.5 py-2.5 text-sm text-[#0F1F18] outline-none transition focus:border-[#076D4B] focus:bg-white focus:ring-2 focus:ring-[#076D4B]/12"
          />
        </div>

        <div>
          <label htmlFor="q-details" className="mb-1.5 block text-xs font-semibold text-[#0F1F18]">
            Details <span className="font-normal text-[#6B7E76]">(Optional)</span>
          </label>
          <textarea
            id="q-details"
            rows={4}
            value={form.details}
            onChange={(e) => setForm((f) => ({ ...f, details: e.target.value }))}
            placeholder="Share route, vehicle type, dates, or any other details..."
            className="w-full rounded-xl border border-[#DCE8E1] bg-[#FAFDFB] px-3.5 py-2.5 text-sm text-[#0F1F18] outline-none transition focus:border-[#076D4B] focus:bg-white focus:ring-2 focus:ring-[#076D4B]/12"
          />
        </div>
      </div>

      {status === "error" && (
        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900">
          <div className="flex items-start gap-2">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
            <div className="space-y-2">
              <p className="font-medium">{feedback}</p>
              {needsConfig && (
                <p className="text-[11px] text-amber-800">
                  Tip for site owner: Add <code className="font-mono">RESEND_API_KEY</code>{" "}
                  or <code className="font-mono">SMTP_USER</code> /{" "}
                  <code className="font-mono">SMTP_PASS</code> in{" "}
                  <code className="font-mono">.env.local</code> (see{" "}
                  <code className="font-mono">.env.example</code>) to enable instant server
                  email delivery.
                </p>
              )}
              <div className="flex flex-wrap gap-2 pt-1">
                <a
                  href={buildMailtoHref()}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 font-semibold text-[#076D4B] ring-1 ring-amber-200 hover:bg-[#F4F9F6]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Send via Email App
                </a>
                <a
                  href={buildWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-3 py-1.5 font-semibold text-white hover:bg-[#1EBE5D]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Send via WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#076D4B] px-7 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-[#044A32] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending Message...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Send Message
            </>
          )}
        </button>

        <a
          href={buildWhatsAppHref()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#076D4B] hover:underline"
        >
          <MessageCircle className="h-4 w-4 text-[#25D366]" />
          Or send directly on WhatsApp
        </a>
      </div>
    </form>
  );
}
