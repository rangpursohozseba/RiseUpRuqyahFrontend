"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, Loader2, AlertCircle } from "lucide-react";

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: ContactFormData = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export default function ContactForm() {
  const [form, setForm] = useState<ContactFormData>(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateField = <K extends keyof ContactFormData>(key: K, value: ContactFormData[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Please fill in your name, email address, and message.");
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      // Wire to your backend endpoint when ready (e.g. POST /api/v1/contact)
      await new Promise((resolve) => setTimeout(resolve, 500));
      setSubmitted(true);
      setForm(INITIAL_FORM);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong while sending your message."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-card border-border rounded-2xl border p-6 shadow-sm sm:p-8">
      <h2 className="text-foreground font-serif text-xl font-bold tracking-tight sm:text-2xl">
        Send a Message
      </h2>

      {submitted ? (
        <div className="bg-primary/10 border-primary/20 mt-6 space-y-3 rounded-xl border p-6 text-left">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="text-primary h-5 w-5 shrink-0" />
            <h3 className="text-foreground font-serif text-base font-bold">Message Received</h3>
          </div>
          <p className="text-muted-foreground text-sm leading-relaxed">
            JazakAllahu Khairan for reaching out to Rise Up Ruqyah. Our team will review your
            message and respond shortly.
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="text-primary pt-1 text-xs font-semibold hover:underline"
          >
            Send another message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {error && (
            <div className="border-destructive/30 bg-destructive/10 text-destructive flex items-center gap-2 rounded-lg border px-3.5 py-2.5 text-xs">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label
              htmlFor="contact-name"
              className="text-foreground mb-1.5 block text-xs font-semibold"
            >
              Your Name <span className="text-secondary">*</span>
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={form.name}
              onChange={(e) => updateField("name", e.target.value)}
              placeholder="Enter your full name"
              className="border-border bg-background text-foreground placeholder:text-muted-foreground focus:ring-primary w-full rounded-lg border px-3.5 py-2.5 text-sm focus:ring-2 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="text-foreground mb-1.5 block text-xs font-semibold"
            >
              Your Email <span className="text-secondary">*</span>
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={form.email}
              onChange={(e) => updateField("email", e.target.value)}
              placeholder="you@example.com"
              className="border-border bg-background text-foreground placeholder:text-muted-foreground focus:ring-primary w-full rounded-lg border px-3.5 py-2.5 text-sm focus:ring-2 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="contact-subject"
              className="text-foreground mb-1.5 block text-xs font-semibold"
            >
              Subject
            </label>
            <input
              id="contact-subject"
              type="text"
              value={form.subject}
              onChange={(e) => updateField("subject", e.target.value)}
              placeholder="How can we assist you?"
              className="border-border bg-background text-foreground placeholder:text-muted-foreground focus:ring-primary w-full rounded-lg border px-3.5 py-2.5 text-sm focus:ring-2 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="text-foreground mb-1.5 block text-xs font-semibold"
            >
              Your Message <span className="text-secondary">*</span>
            </label>
            <textarea
              id="contact-message"
              rows={4}
              required
              value={form.message}
              onChange={(e) => updateField("message", e.target.value)}
              placeholder="Write your question, consultation request, or feedback..."
              className="border-border bg-background text-foreground placeholder:text-muted-foreground focus:ring-primary w-full resize-y rounded-lg border px-3.5 py-2.5 text-sm focus:ring-2 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="bg-primary hover:bg-primary/90 inline-flex w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold text-white shadow-sm transition-opacity disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Sending...</span>
              </>
            ) : (
              <>
                <span>Send Message</span>
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
