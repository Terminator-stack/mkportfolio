"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import emailjs from "@emailjs/browser";
import {
  Mail,
  MapPin,
  Phone,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { KarachiTime } from "../KarachiTime";
import { Reveal, Stagger } from "../Reveal";
import { SITE } from "@/lib/site";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name"),
  email: z.email("Please enter a valid email address").trim(),
  subject: z.string().trim().min(3, "Please add a short subject"),
  message: z.string().trim().min(10, "Message should be at least 10 characters"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const CONTACT_INFO = [
  { icon: Mail, label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
  { icon: Phone, label: "Phone", value: SITE.phoneDisplay, href: `tel:${SITE.phoneHref}` },
  { icon: FaGithub, label: "GitHub", value: "Terminator-stack", href: SITE.github },
  { icon: MapPin, label: "Location", value: SITE.location, href: undefined },
];

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "mail-app" | "error">(
    "idle"
  );
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  // An address typed in the footer form is waiting here.
  useEffect(() => {
    function fill() {
      const email = sessionStorage.getItem("contact-email");
      if (email) setValue("email", email);
      sessionStorage.removeItem("contact-email");
    }
    fill();
    window.addEventListener("contact-email", fill);
    return () => window.removeEventListener("contact-email", fill);
  }, [setValue]);

  async function onSubmit(data: ContactFormValues) {
    setStatus("loading");

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    try {
      if (serviceId && templateId && publicKey) {
        await emailjs.send(
          serviceId,
          templateId,
          {
            from_name: data.name,
            from_email: data.email,
            subject: data.subject,
            message: data.message,
            to_email: SITE.email,
          },
          { publicKey }
        );
      } else {
        const body = `${data.message}\n\n— ${data.name} (${data.email})`;
        const mailto = `mailto:${SITE.email}?subject=${encodeURIComponent(
          data.subject
        )}&body=${encodeURIComponent(body)}`;
        window.location.assign(mailto);
        setStatus("mail-app");
        return;
      }
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact-form" className="relative scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <Reveal from="left">
            <div className="flex h-full flex-col rounded-3xl border border-white/10 bg-surface-2 p-8 sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
                Contact Info
              </p>
              <Stagger className="mt-8 flex flex-col gap-8">
                {CONTACT_INFO.map((item) => {
                  const Icon = item.icon;
                  const content = (
                    <>
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 bg-black/60 text-accent">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-xs uppercase tracking-wider text-muted">
                          {item.label}
                        </p>
                        <p className="mt-0.5 font-bold text-white">
                          {item.value}
                        </p>
                      </div>
                    </>
                  );
                  return item.href ? (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="flex items-center gap-4 transition-opacity hover:opacity-80"
                    >
                      {content}
                    </a>
                  ) : (
                    <div key={item.label} className="flex items-center gap-4">
                      {content}
                    </div>
                  );
                })}
              </Stagger>
              <div className="mt-auto pt-10">
                <div className="border-t border-white/10 pt-6">
                  <p className="text-xs uppercase tracking-wider text-muted">My time in Karachi</p>
                  <p className="font-display mt-1 text-5xl font-extrabold tracking-tight text-white">
                    <KarachiTime />
                  </p>
                  <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-accent-light">
                    <span aria-hidden className="h-2 w-2 animate-pulse rounded-full bg-accent-light" /> Available for new projects
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} from="right">
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="h-full rounded-3xl border border-white/10 bg-surface-2 p-8 sm:p-10"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
                Send A Message
              </p>

              <Stagger className="mt-8 grid gap-6 sm:grid-cols-2">
                <label className="flex flex-col gap-2">
                  <span className="text-sm text-muted">Name</span>
                  <input
                    type="text"
                    placeholder="Your name"
                    aria-invalid={!!errors.name}
                    className="rounded-full border border-white/10 bg-black/40 px-5 py-3 text-sm text-white placeholder:text-muted/70 focus:border-accent/50 focus:outline-none"
                    {...register("name")}
                  />
                  {errors.name && (
                    <span className="text-xs text-accent-light">
                      {errors.name.message}
                    </span>
                  )}
                </label>
                <label className="flex flex-col gap-2">
                  <span className="text-sm text-muted">Email</span>
                  <input
                    type="email"
                    placeholder="you@email.com"
                    aria-invalid={!!errors.email}
                    className="rounded-full border border-white/10 bg-black/40 px-5 py-3 text-sm text-white placeholder:text-muted/70 focus:border-accent/50 focus:outline-none"
                    {...register("email")}
                  />
                  {errors.email && (
                    <span className="text-xs text-accent-light">
                      {errors.email.message}
                    </span>
                  )}
                </label>
              </Stagger>

              <label className="mt-6 flex flex-col gap-2">
                <span className="text-sm text-muted">Subject</span>
                <input
                  type="text"
                  placeholder="What's this about?"
                  aria-invalid={!!errors.subject}
                  className="rounded-full border border-white/10 bg-black/40 px-5 py-3 text-sm text-white placeholder:text-muted/70 focus:border-accent/50 focus:outline-none"
                  {...register("subject")}
                />
                {errors.subject && (
                  <span className="text-xs text-accent-light">
                    {errors.subject.message}
                  </span>
                )}
              </label>

              <label className="mt-6 flex flex-col gap-2">
                <span className="text-sm text-muted">Message</span>
                <textarea
                  rows={5}
                  placeholder="Tell me about your project..."
                  aria-invalid={!!errors.message}
                  className="resize-none rounded-2xl border border-white/10 bg-black/40 px-5 py-4 text-sm text-white placeholder:text-muted/70 focus:border-accent/50 focus:outline-none"
                  {...register("message")}
                />
                {errors.message && (
                  <span className="text-xs text-accent-light">
                    {errors.message.message}
                  </span>
                )}
              </label>

              <button
                type="submit"
                disabled={status === "loading"}
                className="group mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-accent-gradient px-8 py-3.5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === "loading" ? (
                  <>
                    Sending <Loader2 className="h-4 w-4 animate-spin" />
                  </>
                ) : (
                  <>
                    Send Message <Send className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1 group-hover:rotate-12" />
                  </>
                )}
              </button>

              {status === "success" && (
                <p className="mt-4 flex items-center gap-2 text-sm text-white">
                  <CheckCircle2 className="h-4 w-4 text-accent" />
                  Thanks — your message is on its way. I&apos;ll reply soon.
                </p>
              )}
              {status === "mail-app" && (
                <p className="mt-4 flex items-center gap-2 text-sm text-white">
                  <Mail className="h-4 w-4 shrink-0 text-accent" />
                  Your mail app should now be open with this message. Press send there to finish, or write to {SITE.email}.
                </p>
              )}
              {status === "error" && (
                <p className="mt-4 flex items-center gap-2 text-sm text-white">
                  <AlertCircle className="h-4 w-4 text-accent" />
                  Something went wrong — please email me directly at{" "}
                  {SITE.email}.
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
