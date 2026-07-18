"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, MessageCircle, Send, Clock } from "lucide-react";

const CHANNELS = [
  {
    icon: <Mail className="size-5" />,
    label: "Email us",
    value: "hello@lankamate.lk",
    note: "We reply within one working day.",
    href: "mailto:hello@lankamate.lk",
  },
  {
    icon: <Phone className="size-5" />,
    label: "Sri Lanka Tourism Hotline",
    value: "1912",
    note: "Official tourism support, 24/7.",
    href: "tel:1912",
  },
  {
    icon: <MessageCircle className="size-5" />,
    label: "Ask the AI guide",
    value: "Available in the app",
    note: "Instant answers on places, transport, and culture.",
    href: "/register",
  },
];

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const canSend = name.trim() && email.trim() && message.trim();

  const send = () => {
    if (!canSend) return;
    const body = `From: ${name} (${email})\n\n${message}`;
    window.location.href = `mailto:hello@lankamate.lk?subject=${encodeURIComponent(
      subject || "LankaMate enquiry",
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="pt-24">
      {/* Header */}
      <section className="mx-auto max-w-7xl px-6 pb-4 pt-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <p className="text-primary text-sm font-semibold uppercase tracking-wide">
            Get in touch
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            Questions about your
            <br />
            Sri Lanka trip?
          </h1>
          <p className="text-muted-foreground mt-4 text-lg">
            Whether you need help with the app or advice on where to go, we&apos;re
            here. Pick whichever way suits you.
          </p>
        </motion.div>
      </section>

      {/* Channels + form */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-10 lg:grid-cols-5">
          {/* Left: channels */}
          <div className="space-y-4 lg:col-span-2">
            {CHANNELS.map((c, i) => (
              <motion.a
                key={c.label}
                href={c.href}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="group bg-card hover:border-primary/40 flex gap-4 rounded-2xl border p-5 transition-all hover:shadow-md"
              >
                <span className="bg-primary/10 text-primary flex size-11 shrink-0 items-center justify-center rounded-xl">
                  {c.icon}
                </span>
                <div className="min-w-0">
                  <p className="text-muted-foreground text-xs font-medium uppercase tracking-wide">
                    {c.label}
                  </p>
                  <p className="group-hover:text-primary mt-1 font-semibold transition-colors">
                    {c.value}
                  </p>
                  <p className="text-muted-foreground mt-1 text-sm">{c.note}</p>
                </div>
              </motion.a>
            ))}

            {/* Office card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.24 }}
              className="from-primary to-primary/85 relative overflow-hidden rounded-2xl bg-gradient-to-br p-6 text-white"
            >
              <div className="bg-accent/20 pointer-events-none absolute -right-12 -top-12 size-40 rounded-full blur-3xl" />
              <div className="relative">
                <span className="flex size-11 items-center justify-center rounded-xl bg-white/15">
                  <MapPin className="size-5" />
                </span>
                <p className="mt-4 font-semibold">Colombo, Sri Lanka</p>
                <p className="mt-1 text-sm text-white/80">
                  Built on the island, for people visiting it.
                </p>
                <div className="mt-4 flex items-center gap-2 text-sm text-white/70">
                  <Clock className="size-4" />
                  Mon – Fri, 9am – 6pm (GMT+5:30)
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-card rounded-3xl border p-7 lg:col-span-3"
          >
            <h2 className="text-2xl font-bold tracking-tight">
              Send us a message
            </h2>
            <p className="text-muted-foreground mt-1.5 text-sm">
              Fill this in and it&apos;ll open in your email app, ready to send.
            </p>

            <div className="mt-7 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  id="name"
                  label="Your name"
                  value={name}
                  onChange={setName}
                  placeholder="Kaveesha"
                />
                <Field
                  id="email"
                  label="Email"
                  type="email"
                  value={email}
                  onChange={setEmail}
                  placeholder="you@example.com"
                />
              </div>

              <Field
                id="subject"
                label="Subject"
                value={subject}
                onChange={setSubject}
                placeholder="Planning a trip in December"
              />

              <div className="space-y-2">
                <label
                  htmlFor="message"
                  className="text-sm font-medium leading-none"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={6}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us what you need help with…"
                  className="border-input bg-background focus-visible:ring-ring w-full resize-none rounded-xl border px-3.5 py-3 text-sm outline-none focus-visible:ring-2"
                />
              </div>

              <button
                onClick={send}
                disabled={!canSend}
                className="bg-primary hover:bg-primary/90 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition-all disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send className="size-4" />
                Open in email
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Emergency note */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="bg-muted/40 rounded-2xl border p-6">
          <p className="font-semibold">In an emergency in Sri Lanka</p>
          <p className="text-muted-foreground mt-1.5 text-sm">
            Don&apos;t wait for a reply here. Police <strong>119</strong>,
            ambulance <strong>1990</strong>, fire and rescue <strong>110</strong>.
            These lines are free and answered around the clock.
          </p>
        </div>
      </section>
    </div>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="text-sm font-medium leading-none">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="border-input bg-background focus-visible:ring-ring w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus-visible:ring-2"
      />
    </div>
  );
}