import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Lightbulb, Users, Rocket } from "lucide-react";
import { tList } from "@/lib/i18n";

const STEP_META = [
  { icon: Lightbulb },
  { icon: Users },
  { icon: Rocket, active: true },
];

const EASE = [0.22, 1, 0.36, 1];

export default function HowItWorks() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-90px" });
  const STEPS = tList("howItWorks.steps").map((step, i) => ({ ...step, ...STEP_META[i] }));

  return (
    <div ref={ref} className="relative">
      {/* Hilo conector horizontal a la altura de los nodos (escritorio) */}
      <svg
        className="hidden md:block absolute top-10 left-0 w-full h-2 -z-0 pointer-events-none overflow-visible"
        viewBox="0 0 1000 8"
        preserveAspectRatio="none"
      >
        <line
          x1="160" y1="4" x2="840" y2="4"
          stroke="hsl(var(--border))"
          strokeWidth="2"
          strokeDasharray="6 6"
        />
        <motion.line
          x1="160" y1="4" x2="840" y2="4"
          stroke="hsl(var(--accent))"
          strokeWidth="2.5"
          initial={{ pathLength: 0 }}
          animate={inView ? { pathLength: 1 } : {}}
          transition={{ duration: 1.6, ease: EASE, delay: 0.25 }}
        />
      </svg>

      <div className="grid md:grid-cols-3 gap-10 md:gap-6 relative">
        {STEPS.map((step, i) => {
          const Icon = step.icon;

          return (
            <motion.div
              key={step.n}
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.12 * i, ease: EASE }}
              className="relative flex flex-col items-center text-center"
            >
              <motion.div
                initial={{ scale: 0.92, opacity: 0 }}
                animate={inView ? { scale: 1, opacity: 1 } : {}}
                transition={{ duration: 0.7, delay: 0.18 + i * 0.12, ease: EASE }}
                className={`relative w-20 h-20 grid place-items-center rounded-2xl mb-6 ${
                  step.active
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "bg-card text-card-foreground border border-border shadow-sm"
                }`}
              >
                <Icon className="w-8 h-8" />
                <span
                  className={`absolute -bottom-2 -right-2 min-w-7 h-7 px-1.5 grid place-items-center rounded-full font-heading text-xs font-bold ${
                    step.active
                      ? "bg-accent text-accent-foreground"
                      : "bg-accent-soft text-accent"
                  }`}
                >
                  {step.n}
                </span>
                {step.active && (
                  <span className="absolute inset-0 rounded-2xl bg-accent/15 node-pulse" />
                )}
              </motion.div>

              <h3 className="font-heading text-2xl font-bold leading-tight mb-2">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground max-w-xs mb-4">
                {step.description}
              </p>

              <span
                className={`inline-flex items-center gap-1.5 text-[0.72rem] font-medium px-3 py-1 rounded-full ${
                  step.active
                    ? "bg-accent text-accent-foreground"
                    : "bg-accent-soft text-accent"
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${step.active ? "bg-accent-foreground" : "bg-accent"}`} />
                {step.chip}
              </span>

              {i < STEPS.length - 1 && (
                <div className="md:hidden mt-6 mb-1">
                  <motion.span
                    initial={{ scaleY: 0 }}
                    animate={inView ? { scaleY: 1 } : {}}
                    transition={{ duration: 0.55, delay: 0.2 + i * 0.18, ease: EASE }}
                    className="block w-px h-8 border-l-2 border-dashed border-border origin-top"
                  />
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
