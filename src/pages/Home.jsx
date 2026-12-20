import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Radar as RadarIcon } from "lucide-react";
import { base44 } from "@/api/base44Client";
import Layout from "@/components/Layout";
import HowItWorks from "@/components/HowItWorks";
import Reveal from "@/components/Reveal";
import ProjectSection from "@/components/ProjectSection";
import { isPublicProject } from "@/lib/moderation";
import { t } from "@/lib/i18n";

const EASE = [0.16, 1, 0.3, 1];

const heroText = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.16, delayChildren: 0.18 },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 8 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.25, ease: EASE },
  },
};

export default function Home() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [heroImageReady, setHeroImageReady] = useState(false);

  useEffect(() => {
    base44.entities.Project.list("-created_date", 30)
      .then((data) => setProjects(data.filter(isPublicProject)))
      .catch(() => setProjects([]))
      .finally(() => setLoading(false));
  }, []);

  const recent = projects.slice(0, 6);
  const running = useMemo(
    () => projects.filter((p) => p.status === "funcionando").slice(0, 6),
    [projects]
  );
  const near = useMemo(() => {
    return [...projects]
      .filter((p) => p.status !== "funcionando" && p.status !== "idea" && (p.people_needed || 0) > 0)
      .map((p) => ({ p, ratio: (p.people_joined || 0) / (p.people_needed || 1) }))
      .sort((a, b) => b.ratio - a.ratio)
      .slice(0, 6)
      .map((x) => x.p);
  }, [projects]);

  return (
    <Layout>
      {/* HERO */}
      <section className="relative overflow-hidden bg-[hsl(var(--hero))]">
        <motion.div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,hsl(var(--accent)/0.12),transparent_55%)]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2.4, ease: EASE }}
        />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-14 lg:pt-14 lg:pb-20 grid lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] gap-8 lg:gap-12 items-center">
          <motion.div
            variants={heroText}
            initial="hidden"
            animate="show"
            className="order-2 lg:order-1"
          >
            <motion.h1
              variants={heroItem}
              className="font-heading text-4xl sm:text-5xl lg:text-[3.35rem] font-bold leading-[1.08] text-balance mb-5 text-primary"
            >
              {t("home.hero.titleLine1")}
              <span className="block mt-2 text-[1.35rem] sm:text-[1.55rem] lg:text-[1.7rem] font-medium leading-snug text-primary/80">
                {t("home.hero.titleLine2")}
              </span>
              {t("home.hero.titleLine3") ? (
                <span className="block text-accent">{t("home.hero.titleLine3")}</span>
              ) : null}
            </motion.h1>
            <motion.p
              variants={heroItem}
              className="text-base sm:text-lg text-muted-foreground max-w-md mb-8 text-balance leading-relaxed"
            >
              {t("home.hero.description")}
            </motion.p>
            <motion.div variants={heroItem} className="flex flex-wrap gap-3">
              <Link
                to="/radar"
                className="ui-cta group inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-3 rounded-lg font-medium"
              >
                <RadarIcon className="w-4 h-4 transition-transform duration-700 ease-out group-hover:rotate-12" />
                {t("home.hero.ctaRadar")}
              </Link>
              <Link
                to="/crear"
                className="ui-cta group inline-flex items-center gap-2 border border-primary/25 bg-card/70 text-primary px-5 py-3 rounded-lg font-medium hover:border-primary/50"
              >
                {t("home.hero.ctaCreate")}
                <ArrowRight className="w-4 h-4 transition-transform duration-700 ease-out group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10, scale: 1.03 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.8, delay: 0.22, ease: EASE }}
            onAnimationComplete={() => setHeroImageReady(true)}
            className="order-1 lg:order-2"
          >
            <motion.figure
              className="relative"
              animate={heroImageReady ? { y: [0, -5, 0] } : { y: 0 }}
              transition={
                heroImageReady
                  ? { duration: 11, repeat: Infinity, ease: "easeInOut" }
                  : { duration: 0 }
              }
            >
              <motion.div
                className="absolute -inset-3 rounded-[1.6rem] bg-white/25 blur-xl"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 2.2, delay: 0.35, ease: EASE }}
              />
              <img
                src="/hero-appoyo.jpg"
                alt={t("home.hero.imageAlt")}
                width={1024}
                height={765}
                className="relative w-full h-auto rounded-2xl shadow-[0_18px_50px_rgba(28,42,74,0.12)]"
              />
            </motion.figure>
          </motion.div>
        </div>
      </section>

      {/* PRINCIPIO */}
      <section className="bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-20 text-center">
          <motion.blockquote
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: EASE }}
            className="font-heading text-2xl sm:text-3xl font-medium leading-snug text-balance"
          >
            {t("home.principle.line1")}
            <span className="block mt-2 text-primary-foreground/65">{t("home.principle.line2")}</span>
          </motion.blockquote>
        </div>
      </section>

      {/* CÓMO FUNCIONA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <Reveal>
          <h2 className="font-heading text-2xl sm:text-3xl font-semibold mb-2">{t("home.commitment.title")}</h2>
          <p className="text-muted-foreground mb-12 max-w-xl">
            {t("home.commitment.description")}
          </p>
        </Reveal>
        <HowItWorks />
      </section>

      {/* A PUNTO DE ACTIVARSE */}
      <ProjectSection
        title={t("home.sections.near.title")}
        subtitle={t("home.sections.near.subtitle")}
        linkLabel={t("home.sections.near.link")}
        projects={near}
        loading={loading}
      />

      {/* YA FUNCIONANDO */}
      <ProjectSection
        title={t("home.sections.running.title")}
        subtitle={t("home.sections.running.subtitle")}
        linkLabel={t("home.sections.running.link")}
        projects={running}
        loading={loading}
      />

      {/* POSIBILIDADES RECIENTES */}
      <ProjectSection
        title={t("home.sections.recent.title")}
        subtitle={t("home.sections.recent.subtitle")}
        projects={recent}
        loading={loading}
      />

      {/* CTA FINAL */}
      <section className="w-full">
        <Reveal>
          <div className="relative overflow-hidden bg-primary text-primary-foreground px-6 sm:px-10 py-16 sm:py-20 text-center">
            <div className="absolute -top-16 -right-10 w-56 h-56 rounded-full bg-accent/25 blur-3xl" />
            <div className="absolute -bottom-16 -left-10 w-56 h-56 rounded-full bg-[hsl(var(--hero)/0.18)] blur-3xl" />
            <p className="relative font-heading text-2xl sm:text-3xl font-semibold leading-snug text-balance mb-3">
              {t("home.cta.title")}
            </p>
            <p className="relative text-primary-foreground/70 max-w-md mx-auto mb-8 text-balance">
              {t("home.cta.description")}
            </p>
            <Link
              to="/crear"
              className="ui-cta group relative inline-flex items-center gap-2 bg-accent text-accent-foreground px-6 py-3 rounded-lg font-medium"
            >
              {t("home.cta.button")}
              <ArrowRight className="w-4 h-4 transition-transform duration-500 ease-out group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
      </section>
    </Layout>
  );
}
