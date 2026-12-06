"use client";

import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import {
  validateContactForm,
  type ContactFormValues,
} from "../schemas/contact.schema";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";

export function ContactForm({ defaultProduct }: { defaultProduct?: string }) {
  const { t } = usePreferences();
  const [values, setValues] = useState<ContactFormValues>({
    name: "",
    email: "",
    phone: "",
    comments: defaultProduct
      ? `${t.catalogUI.defaultQuotePrefix} ${defaultProduct}`
      : "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormValues, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm(values);
    if (!validation.valid) {
      setErrors({
        name: validation.errors.name ? t.form.nameError : undefined,
        email: validation.errors.email ? t.form.emailError : undefined,
        comments: validation.errors.comments ? t.form.commentsError : undefined,
      });
      setSubmitted(false);
      return;
    }
    setErrors({});
    setSubmitted(true);
    setValues({ name: "", email: "", phone: "", comments: "" });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
      <div>
        <input
          type="text"
          value={values.name}
          onChange={(e) => setValues({ ...values, name: e.target.value })}
          placeholder={t.form.namePlaceholder}
          className="w-full rounded-xl border border-[#102116]/12 bg-white px-4 py-3.5 text-sm text-[#102116] placeholder:text-[#566359]/70 focus:border-[#2d6a4f] focus:outline-none dark:border-white/15 dark:bg-white/10 dark:text-[#f8f1dc] dark:placeholder:text-white/45 dark:focus:border-[#d6a757]"
        />
        {errors.name && (
          <p className="mt-1 text-xs font-medium text-red-600 dark:text-amber-300">
            {errors.name}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <input
            type="email"
            value={values.email}
            onChange={(e) => setValues({ ...values, email: e.target.value })}
            placeholder={t.form.emailPlaceholder}
            className="w-full rounded-xl border border-[#102116]/12 bg-white px-4 py-3.5 text-sm text-[#102116] placeholder:text-[#566359]/70 focus:border-[#2d6a4f] focus:outline-none dark:border-white/15 dark:bg-white/10 dark:text-[#f8f1dc] dark:placeholder:text-white/45 dark:focus:border-[#d6a757]"
          />
          {errors.email && (
            <p className="mt-1 text-xs font-medium text-red-600 dark:text-amber-300">
              {errors.email}
            </p>
          )}
        </div>
        <div>
          <input
            type="text"
            value={values.phone}
            onChange={(e) => setValues({ ...values, phone: e.target.value })}
            placeholder={t.form.phonePlaceholder}
            className="w-full rounded-xl border border-[#102116]/12 bg-white px-4 py-3.5 text-sm text-[#102116] placeholder:text-[#566359]/70 focus:border-[#2d6a4f] focus:outline-none dark:border-white/15 dark:bg-white/10 dark:text-[#f8f1dc] dark:placeholder:text-white/45 dark:focus:border-[#d6a757]"
          />
        </div>
      </div>

      <div>
        <textarea
          rows={4}
          value={values.comments}
          onChange={(e) => setValues({ ...values, comments: e.target.value })}
          placeholder={t.form.commentsPlaceholder}
          className="w-full rounded-xl border border-[#102116]/12 bg-white px-4 py-3.5 text-sm text-[#102116] placeholder:text-[#566359]/70 focus:border-[#2d6a4f] focus:outline-none dark:border-white/15 dark:bg-white/10 dark:text-[#f8f1dc] dark:placeholder:text-white/45 dark:focus:border-[#d6a757]"
        />
        {errors.comments && (
          <p className="mt-1 text-xs font-medium text-red-600 dark:text-amber-300">
            {errors.comments}
          </p>
        )}
      </div>

      <button type="submit" className="btn-primary">
        <Send className="h-4 w-4" />
        {t.form.submit}
      </button>

      {submitted && (
        <div className="flex items-center gap-2 rounded-xl border border-[#2d6a4f]/30 bg-[#2d6a4f]/10 p-4 text-sm font-semibold text-[#102116] dark:border-[#d6a757]/40 dark:bg-[#d6a757]/15 dark:text-[#f8f1dc]">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-[#2d6a4f] dark:text-[#d6a757]" />
          <span>{t.form.success}</span>
        </div>
      )}
    </form>
  );
}
