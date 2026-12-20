import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Radar as RadarIcon } from "lucide-react";
import { base44 } from "@/api/base44Client";
import Layout from "@/components/Layout";
import PuzzleHero from "@/components/PuzzleHero";
import HowItWorks from "@/components/HowItWorks";
import Reveal from "@/components/Reveal";
import ProjectSection from "@/components/ProjectSection";
import { isPublicProject } from "@/lib/moderation";
import { t } from "@/lib/i18n";

export default function Home() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    base44.entities.Project.list("-created_date", 30)
      .then((data) => setProjects(data.filter(isPublicProject)))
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
      <section className="relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-20 grid md:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] text-balance mb-6">
              {t("home.hero.titleLine1")}
              <span className="block text-muted-foreground">{t("home.hero.titleLine2")}</span>
              <span className="block text-accent">{t("home.hero.titleLine3")}</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-md mb-8 text-balance">
              {t("home.hero.description")}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/radar"
                className="ui-cta group inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-3 rounded-md font-medium piece-cut"
              >
                <RadarIcon className="w-4 h-4 transition-transform group-hover:rotate-12 group-hover:scale-110" />
                {t("home.hero.ctaRadar")}
              </Link>
              <Link
                to="/crear"
                className="ui-cta group inline-flex items-center gap-2 border border-primary text-primary px-5 py-3 rounded-md font-medium hover:bg-primary hover:text-primary-foreground"
              >
                {t("home.hero.ctaCreate")}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <PuzzleHero />
          </motion.div>
        </div>
      </section>

      {/* PRINCIPIO */}
      <section className="bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 text-center">
          <motion.blockquote
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-heading text-2xl sm:text-3xl font-medium leading-snug text-balance"
          >
            {t("home.principle.line1")}
            <span className="block text-primary-foreground/60">{t("home.principle.line2")}</span>
          </motion.blockquote>
        </div>
      </section>

      {/* CÓMO FUNCIONA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <Reveal>
          <h2 className="font-heading text-2xl font-semibold mb-2">{t("home.commitment.title")}</h2>
          <p className="text-muted-foreground mb-10 max-w-xl">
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
          <div className="relative overflow-hidden bg-primary text-primary-foreground px-6 sm:px-10 py-14 sm:py-20 text-center">
            <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-accent/20 blur-3xl" />
            <div className="absolute -bottom-12 -left-12 w-48 h-48 rounded-full bg-accent/10 blur-3xl" />
            <p className="relative font-heading text-2xl sm:text-3xl font-semibold leading-snug text-balance mb-3">
              {t("home.cta.title")}
            </p>
            <p className="relative text-primary-foreground/70 max-w-md mx-auto mb-7 text-balance">
              {t("home.cta.description")}
            </p>
            <Link
              to="/crear"
              className="ui-cta group relative inline-flex items-center gap-2 bg-accent text-accent-foreground px-6 py-3 rounded-md font-medium"
            >
              {t("home.cta.button")}
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
      </section>
    </Layout>
  );
}