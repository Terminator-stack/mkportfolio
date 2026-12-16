"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { Reveal, Stagger, Words } from "../Reveal";

const FAQS = [
  {
    question: "What's your typical project timeline?",
    answer:
      "A landing page or business website typically takes 1-2 weeks. Full SaaS platforms, CRM dashboards, or AI-integrated products usually take 4-8 weeks depending on scope, with clear milestones agreed upfront.",
  },
  {
    question: "Do you sign an NDA on request?",
    answer:
      "Yes. I'm happy to sign an NDA before any project details, source code, or business data are shared.",
  },
  {
    question: "Can you work with my existing codebase or tech stack?",
    answer:
      "Absolutely — I can jump into an existing React, Next.js, Node.js, or Laravel codebase, or architect a new one from scratch that fits your requirements.",
  },
  {
    question: "Do you offer support after launch?",
    answer:
      "Yes, every project includes a period of post-launch support, bug fixes, and full documentation, plus optional long-term maintenance retainers.",
  },
  {
    question: "Can you integrate AI into an existing product?",
    answer:
      "Yes — I regularly add AI chatbots, automation workflows, and OpenAI/Claude-powered features into existing SaaS platforms and dashboards without disrupting what's already working.",
  },
  {
    question: "What does your development process look like?",
    answer:
      "Discovery and planning, UI/UX design, frontend and backend development, AI integration where needed, testing, deployment, optimization, and long-term support — with direct communication at every step.",
  },
];

export function FAQAccordion() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative border-b border-white/5 py-20 md:py-32">
      <div className="mx-auto max-w-4xl px-6 md:px-10 lg:px-16">
        <Reveal>
          <p className="eyebrow">
            FAQ
          </p>
          <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl"><Words>
            Common questions.
          </Words></h2>
        </Reveal>

          <Stagger className="mt-12 divide-y divide-white/10 border-t border-white/10">
            {FAQS.map((faq, i) => {
              const isOpen = open === i;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left sm:py-6"
                  >
                    <span
                      className={`text-base font-semibold sm:text-lg ${
                        isOpen ? "text-white" : "text-white/70"
                      }`}
                    >
                      {faq.question}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.25 }}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-surface-2 text-accent"
                    >
                      <Plus className="h-4 w-4" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pr-4 text-[15px] text-muted sm:text-base">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </Stagger>
      </div>
    </section>
  );
}
