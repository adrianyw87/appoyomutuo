import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useSpring } from "framer-motion";
import { Sparkles, ArrowRight, Puzzle, HeartHandshake, Zap, Eye, Users, Network } from "lucide-react";
import Layout from "@/components/Layout";
import Reveal from "@/components/Reveal";
import PrincipleCard from "@/components/PrincipleCard";
import { t, tList } from "@/lib/i18n";

// Icon/color se mantienen en código; title/description/quote vienen del JSON (principios.items).
const PRINCIPLE_STYLES = [
  { Icon: HeartHandshake, color: "#1C2859" },
  { Icon: Zap, color: "#5A78D4" },
  { Icon: Puzzle, color: "#9A7BD0" },
  { Icon: Eye, color: "#3E5BBA" },
  { Icon: Users, color: "#6B6FBF" },
  { Icon: Network, color: "#2A6F8E" },
];

export default function Principios() {
  const progressRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: progressRef,
    offset: ["start start", "end end"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 28 });

  const principles = tList("principios.items").map((item, i) => ({
    ...PRINCIPLE_STYLES[i],
    title: item.title,
    description: item.description,
    quote: item.quote,
  }));

  return (
    <Layout>
      {/* Barra de progreso fluida */}
      <motion.div
        style={{ scaleX: progress }}
        className="fixed top-0 left-0 right-0 h-1 bg-accent origin-left z-50"
      />

      {/* HERO */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pt-16 pb-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-accent bg-accent-soft px-3 py-1 rounded-full mb-5">
            <Sparkles className="w-3.5 h-3.5" /> {t("principios.badge")}
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] text-balance mb-6">
            {t("principios.title.line1")}
            <span className="block text-accent">{t("principios.title.line2")}</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            {t("principios.description")}
          </p>
        </motion.div>
      </section>

      {/* Hilera de principios fluida */}
      <div ref={progressRef} className="relative">
        {/* hilo vertical de progreso (desktop) */}
        <div className="hidden md:block fixed left-6 top-1/2 -translate-y-1/2 z-30 h-40 w-px bg-border">
          <motion.div
            style={{ scaleY: progress }}
            className="absolute top-0 left-0 right-0 bottom-0 w-px bg-accent origin-top"
          />
        </div>

        {principles.map((p, i) => (
          <PrincipleCard key={i} principle={p} index={i} />
        ))}
      </div>

      {/* Cierre */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16 text-center">
        <Reveal>
          <p className="font-heading text-2xl sm:text-3xl font-medium leading-snug text-balance mb-6">
            {t("principios.closing.line1")}
            <span className="block text-muted-foreground">{t("principios.closing.line2")}</span>
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              to="/radar"
              className="ui-cta group inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-3 rounded-md font-medium piece-cut"
            >
              {t("principios.closing.ctaRadar")}
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/crear"
              className="ui-cta group inline-flex items-center gap-2 border border-primary text-primary px-5 py-3 rounded-md font-medium hover:bg-primary hover:text-primary-foreground"
            >
              {t("principios.closing.ctaCreate")}
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
      </section>
    </Layout>
  );
}
