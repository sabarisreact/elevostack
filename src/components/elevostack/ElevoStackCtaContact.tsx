"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, useReducedMotion } from "motion/react";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Mail,
} from "lucide-react";
import { MagneticAction, Reveal } from "@/components/elevostack/ElevoStackMotion";
import { ELEVOSTACK_BRAND } from "@/data/elevostack";
import {
  BUDGET_OPTIONS,
  SERVICE_OPTIONS,
  contactFormSchema,
  type ContactFormValues,
} from "@/validations/contact";

export function ElevoStackCtaContact() {
  const [serverError, setServerError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const reduced = useReducedMotion();

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: "",
      businessEmail: "",
      companyName: "",
      phoneNumber: "",
      serviceRequired: "Web Development",
      projectBudget: "To be scoped",
      projectDescription: "",
      website: "",
      formStartedAt: 0,
    },
  });

  useEffect(() => {
    setValue("formStartedAt", Date.now());
  }, [setValue, isSubmitSuccessful]);

  const onSubmit = async (values: ContactFormValues) => {
    setServerError(null);
    setSuccessMessage(null);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const payload = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };
      if (!response.ok || !payload.ok) {
        setServerError(
          payload.error ||
            `Could not deliver message right now. Please email ${ELEVOSTACK_BRAND.email} directly.`
        );
        return;
      }
      setSuccessMessage(
        payload.message || "Thank you. Your enquiry has been received by ElevoStack."
      );
      reset({
        fullName: "",
        businessEmail: "",
        companyName: "",
        phoneNumber: "",
        serviceRequired: "Web Development",
        projectBudget: "To be scoped",
        projectDescription: "",
        website: "",
        formStartedAt: 0,
      });
    } catch {
      setServerError(
        "A network error occurred. Please check your connection or email us directly."
      );
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="elevostack-contact-heading"
      className="scroll-mt-20 sm:scroll-mt-24 relative overflow-hidden bg-[#121316] py-14 sm:py-20 lg:py-28 text-[#faf9f5]"
    >
      {/* Subtle Animated Gold/Espresso Ambient Orbs + Orbital Ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="elevo-ambient-gradient absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-[#b5894c]/18 blur-[120px]" />
        <div className="elevo-ambient-gradient absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-stone-500/15 blur-[110px]" />
        <motion.div
          animate={reduced ? undefined : { rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-48 -left-48 h-[460px] w-[460px] rounded-full border border-dashed border-[#d4b079]/15"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-14 lg:items-start">
          {/* Left: Software Project Call to Action */}
          <Reveal className="lg:col-span-5 min-w-0 space-y-6">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#d4b079]">
              Start Your Software Project
            </p>
            <h2
              id="elevostack-contact-heading"
              className="font-sans text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08]"
            >
              Ready to{" "}
              <span className="text-[#e5c896]">build, launch</span> &amp; scale
              with ElevoStack?
            </h2>
            <p className="text-base sm:text-lg text-stone-300 leading-relaxed">
              Tell us what software you want to build—whether it is a SaaS web
              platform, mobile app, or smart AI assistant. An engineering lead
              will respond within one business day.
            </p>

            <div className="pt-4 space-y-3 border-t border-white/10 text-sm">
              <a
                href={`mailto:${ELEVOSTACK_BRAND.email}`}
                className="inline-flex items-center gap-2.5 text-stone-200 hover:text-[#e5c896] transition-colors"
              >
                <Mail className="h-4 w-4 text-[#d4b079]" aria-hidden="true" />
                <span>{ELEVOSTACK_BRAND.email}</span>
              </a>
              <p className="text-xs text-stone-400">
                {ELEVOSTACK_BRAND.phone} &middot; {ELEVOSTACK_BRAND.location}
              </p>
            </div>
          </Reveal>

          {/* Right: Clean Minimal Enquiry Form */}
          <Reveal delay={0.08} className="lg:col-span-7 min-w-0">
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="rounded-3xl border border-white/12 bg-white/[0.04] p-6 sm:p-9 backdrop-blur-xl space-y-5"
            >
              <div className="hidden" aria-hidden="true">
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  {...register("website")}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="elevo-name"
                    className="block text-xs font-mono uppercase tracking-wider text-stone-300 mb-1.5"
                  >
                    Full Name *
                  </label>
                  <input
                    id="elevo-name"
                    type="text"
                    placeholder="Alex Morgan"
                    {...register("fullName")}
                    className="w-full rounded-xl border border-white/15 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-stone-500 focus:border-[#d4b079] focus:outline-none"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-rose-300" role="alert">
                      {errors.fullName.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="elevo-email"
                    className="block text-xs font-mono uppercase tracking-wider text-stone-300 mb-1.5"
                  >
                    Email *
                  </label>
                  <input
                    id="elevo-email"
                    type="email"
                    placeholder="name@company.com"
                    {...register("businessEmail")}
                    className="w-full rounded-xl border border-white/15 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-stone-500 focus:border-[#d4b079] focus:outline-none"
                  />
                  {errors.businessEmail && (
                    <p className="mt-1 text-xs text-rose-300" role="alert">
                      {errors.businessEmail.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="elevo-company"
                    className="block text-xs font-mono uppercase tracking-wider text-stone-300 mb-1.5"
                  >
                    Company *
                  </label>
                  <input
                    id="elevo-company"
                    type="text"
                    placeholder="Organization"
                    {...register("companyName")}
                    className="w-full rounded-xl border border-white/15 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-stone-500 focus:border-[#d4b079] focus:outline-none"
                  />
                  {errors.companyName && (
                    <p className="mt-1 text-xs text-rose-300" role="alert">
                      {errors.companyName.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="elevo-service"
                    className="block text-xs font-mono uppercase tracking-wider text-stone-300 mb-1.5"
                  >
                    Focus Area *
                  </label>
                  <select
                    id="elevo-service"
                    {...register("serviceRequired")}
                    className="w-full rounded-xl border border-white/15 bg-[#18191d] px-4 py-3 text-sm text-white focus:border-[#d4b079] focus:outline-none"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="elevo-budget"
                  className="block text-xs font-mono uppercase tracking-wider text-stone-300 mb-1.5"
                >
                  Estimated Budget
                </label>
                <select
                  id="elevo-budget"
                  {...register("projectBudget")}
                  className="w-full rounded-xl border border-white/15 bg-[#18191d] px-4 py-3 text-sm text-white focus:border-[#d4b079] focus:outline-none"
                >
                  {BUDGET_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="elevo-desc"
                  className="block text-xs font-mono uppercase tracking-wider text-stone-300 mb-1.5"
                >
                  Project Brief *
                </label>
                <textarea
                  id="elevo-desc"
                  rows={4}
                  placeholder="Tell us about your product, goals, and timeline..."
                  {...register("projectDescription")}
                  className="w-full rounded-xl border border-white/15 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-stone-500 focus:border-[#d4b079] focus:outline-none"
                />
                {errors.projectDescription && (
                  <p className="mt-1 text-xs text-rose-300" role="alert">
                    {errors.projectDescription.message}
                  </p>
                )}
              </div>

              {serverError && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-rose-400/35 bg-rose-500/10 p-3.5 text-xs sm:text-sm text-rose-200"
                >
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{serverError}</span>
                </div>
              )}

              {successMessage && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-emerald-400/35 bg-emerald-500/10 p-3.5 text-xs sm:text-sm text-emerald-200"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{successMessage}</span>
                </div>
              )}

              <MagneticAction>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 rounded-full bg-[#faf9f5] px-7 py-3.5 text-sm font-semibold text-[#121316] shadow-lg transition-all hover:bg-[#e5c896] hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Project Brief</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </MagneticAction>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
