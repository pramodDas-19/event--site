"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, CheckCircle2, AlertCircle } from "lucide-react";
import {
  BRAND_CONFIG,
  EVENT_TYPES,
  BUDGET_RANGES,
} from "@/data/atelierData";

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate: string;
  eventLocation: string;
  budget: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const INITIAL_STATE: FormState = {
  fullName: "",
  email: "",
  phone: "",
  eventType: "",
  eventDate: "",
  eventLocation: "",
  budget: "",
  message: "",
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const validate = (): FormErrors => {
    const newErrors: FormErrors = {};
    if (!form.fullName.trim()) {
      newErrors.fullName = "Please enter your full name.";
    }
    if (!form.email.trim()) {
      newErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!form.phone.trim()) {
      newErrors.phone = "Please enter your phone number.";
    } else if (form.phone.replace(/\D/g, "").length < 8) {
      newErrors.phone = "Please enter a valid phone number.";
    }
    if (!form.eventType) {
      newErrors.eventType = "Please select an event type.";
    }
    if (!form.eventDate) {
      newErrors.eventDate = "Please choose a preferred event date.";
    }
    if (!form.eventLocation.trim()) {
      newErrors.eventLocation = "Please enter your preferred event location.";
    }
    if (!form.budget) {
      newErrors.budget = "Please select an estimated budget.";
    }
    if (!form.message.trim()) {
      newErrors.message = "Please share a few details about your celebration.";
    }
    return newErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmittedNotice(false);

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const whatsappLines = [
      `Hello *${BRAND_CONFIG.name}*, I would like to enquire about planning an event.`,
      "",
      `*Full Name:* ${form.fullName.trim()}`,
      `*Email:* ${form.email.trim()}`,
      `*Phone:* ${form.phone.trim()}`,
      `*Event Type:* ${form.eventType}`,
      `*Preferred Date:* ${form.eventDate}`,
      `*Event Location:* ${form.eventLocation.trim()}`,
      `*Estimated Budget:* ${form.budget}`,
      `*Message:* ${form.message.trim()}`,
    ];

    const encodedMessage = encodeURIComponent(whatsappLines.join("\n"));
    const whatsappUrl = `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodedMessage}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setSubmittedNotice(true);
  };

  const updateField = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const inputBaseClass =
    "w-full border bg-white px-4 py-3 text-sm text-[#292622] placeholder:text-[#292622]/40 transition-colors focus:border-[#B69A72] focus:outline-none";

  return (
    <section id="contact" className="bg-[#F8F5EF] py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 lg:grid-cols-12 lg:px-10">
        {/* Left Column: Editorial Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-5"
        >
          <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#B69A72]">
            LET&apos;S CREATE SOMETHING BEAUTIFUL
          </p>

          <h2 className="mt-4 font-serif text-3xl font-normal leading-tight text-[#292622] sm:text-4xl lg:text-5xl">
            Your Celebration{" "}
            <span className="font-editorial italic text-[#735B48]">
              Begins Here.
            </span>
          </h2>

          <p className="mt-6 text-base leading-relaxed text-[#292622]/80">
            Tell us about your dream event. We&apos;d love to help you bring it
            to life.
          </p>

          <div className="mt-10 space-y-6 border-t border-[#E8DED0] pt-8">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#E8DED0] bg-white">
                <Mail className="h-4 w-4 text-[#B69A72]" />
              </div>
              <div>
                <p className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#735B48]">
                  Email
                </p>
                <a
                  href={`mailto:${BRAND_CONFIG.email}`}
                  className="mt-1 block text-sm font-medium text-[#292622] transition-colors hover:text-[#B69A72]"
                >
                  {BRAND_CONFIG.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#E8DED0] bg-white">
                <Phone className="h-4 w-4 text-[#B69A72]" />
              </div>
              <div>
                <p className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#735B48]">
                  Phone / WhatsApp
                </p>
                <a
                  href={`https://wa.me/${BRAND_CONFIG.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block text-sm font-medium text-[#292622] transition-colors hover:text-[#B69A72]"
                >
                  {BRAND_CONFIG.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#E8DED0] bg-white">
                <MapPin className="h-4 w-4 text-[#B69A72]" />
              </div>
              <div>
                <p className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#735B48]">
                  Location
                </p>
                <p className="mt-1 text-sm font-medium text-[#292622]">
                  {BRAND_CONFIG.location}
                </p>
              </div>
            </div>
          </div>

          <p className="mt-8 text-xs text-[#735B48]/75">
            Demo contact details shown for preview purposes. Submitting the form
            opens WhatsApp with your prefilled enquiry.
          </p>
        </motion.div>

        {/* Right Column: Premium Enquiry Form */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="border border-[#E8DED0] bg-white/80 p-7 sm:p-10 lg:col-span-7"
        >
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {/* Full Name */}
              <div>
                <label
                  htmlFor="fullName"
                  className="mb-1.5 block text-[11px] font-medium tracking-[0.18em] uppercase text-[#292622]"
                >
                  Full Name *
                </label>
                <input
                  id="fullName"
                  type="text"
                  value={form.fullName}
                  onChange={(e) => updateField("fullName", e.target.value)}
                  placeholder="e.g. Aarav Sharma"
                  className={`${inputBaseClass} ${
                    errors.fullName ? "border-red-500" : "border-[#E8DED0]"
                  }`}
                />
                {errors.fullName && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.fullName}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-[11px] font-medium tracking-[0.18em] uppercase text-[#292622]"
                >
                  Email Address *
                </label>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  placeholder="you@example.com"
                  className={`${inputBaseClass} ${
                    errors.email ? "border-red-500" : "border-[#E8DED0]"
                  }`}
                />
                {errors.email && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {/* Phone */}
              <div>
                <label
                  htmlFor="phone"
                  className="mb-1.5 block text-[11px] font-medium tracking-[0.18em] uppercase text-[#292622]"
                >
                  Phone Number *
                </label>
                <input
                  id="phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                  placeholder="+91 98765 43210"
                  className={`${inputBaseClass} ${
                    errors.phone ? "border-red-500" : "border-[#E8DED0]"
                  }`}
                />
                {errors.phone && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.phone}
                  </p>
                )}
              </div>

              {/* Event Type */}
              <div>
                <label
                  htmlFor="eventType"
                  className="mb-1.5 block text-[11px] font-medium tracking-[0.18em] uppercase text-[#292622]"
                >
                  Event Type *
                </label>
                <select
                  id="eventType"
                  value={form.eventType}
                  onChange={(e) => updateField("eventType", e.target.value)}
                  className={`${inputBaseClass} ${
                    errors.eventType ? "border-red-500" : "border-[#E8DED0]"
                  }`}
                >
                  <option value="">Select Event Type</option>
                  {EVENT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
                {errors.eventType && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.eventType}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {/* Preferred Event Date */}
              <div>
                <label
                  htmlFor="eventDate"
                  className="mb-1.5 block text-[11px] font-medium tracking-[0.18em] uppercase text-[#292622]"
                >
                  Preferred Event Date *
                </label>
                <input
                  id="eventDate"
                  type="date"
                  value={form.eventDate}
                  onChange={(e) => updateField("eventDate", e.target.value)}
                  className={`${inputBaseClass} ${
                    errors.eventDate ? "border-red-500" : "border-[#E8DED0]"
                  }`}
                />
                {errors.eventDate && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.eventDate}
                  </p>
                )}
              </div>

              {/* Event Location */}
              <div>
                <label
                  htmlFor="eventLocation"
                  className="mb-1.5 block text-[11px] font-medium tracking-[0.18em] uppercase text-[#292622]"
                >
                  Event Location *
                </label>
                <input
                  id="eventLocation"
                  type="text"
                  value={form.eventLocation}
                  onChange={(e) => updateField("eventLocation", e.target.value)}
                  placeholder="e.g. Udaipur, Goa, Mumbai"
                  className={`${inputBaseClass} ${
                    errors.eventLocation ? "border-red-500" : "border-[#E8DED0]"
                  }`}
                />
                {errors.eventLocation && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.eventLocation}
                  </p>
                )}
              </div>
            </div>

            {/* Estimated Budget */}
            <div>
              <label
                htmlFor="budget"
                className="mb-1.5 block text-[11px] font-medium tracking-[0.18em] uppercase text-[#292622]"
              >
                Estimated Budget *
              </label>
              <select
                id="budget"
                value={form.budget}
                onChange={(e) => updateField("budget", e.target.value)}
                className={`${inputBaseClass} ${
                  errors.budget ? "border-red-500" : "border-[#E8DED0]"
                }`}
              >
                <option value="">Select Estimated Budget</option>
                {BUDGET_RANGES.map((range) => (
                  <option key={range} value={range}>
                    {range}
                  </option>
                ))}
              </select>
              {errors.budget && (
                <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                  <AlertCircle className="h-3.5 w-3.5" />
                  {errors.budget}
                </p>
              )}
            </div>

            {/* Message */}
            <div>
              <label
                htmlFor="message"
                className="mb-1.5 block text-[11px] font-medium tracking-[0.18em] uppercase text-[#292622]"
              >
                Message *
              </label>
              <textarea
                id="message"
                rows={4}
                value={form.message}
                onChange={(e) => updateField("message", e.target.value)}
                placeholder="Tell us about your vision, guest count, and celebrations you are planning..."
                className={`${inputBaseClass} resize-none ${
                  errors.message ? "border-red-500" : "border-[#E8DED0]"
                }`}
              />
              {errors.message && (
                <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                  <AlertCircle className="h-3.5 w-3.5" />
                  {errors.message}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full cursor-pointer bg-[#292622] px-8 py-4 text-xs font-medium tracking-[0.24em] uppercase text-[#F8F5EF] transition-colors duration-300 hover:bg-[#B69A72] hover:text-white"
            >
              SEND ENQUIRY
            </button>

            {submittedNotice && (
              <div className="flex items-start gap-3 border border-[#B69A72]/50 bg-[#F8F5EF] p-4 text-xs leading-relaxed text-[#292622]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B69A72]" />
                <span>
                  WhatsApp has been opened with your prefilled enquiry details.
                  Please press send in WhatsApp to start your conversation with
                  our team.
                </span>
              </div>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}
