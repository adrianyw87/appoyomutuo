import React from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Radar, Lightbulb, Plus, Home as HomeIcon, Sparkles, Briefcase } from "lucide-react";
import { cn } from "@/lib/utils";
import ConstellationBg from "@/components/ConstellationBg";
import UserMenu from "@/components/UserMenu";
import BrandMark from "@/components/BrandMark";
import BackendBanner from "@/components/BackendBanner";
import { t } from "@/lib/i18n";

const NAV = [
  { to: "/", labelKey: "layout.nav.home", icon: HomeIcon },
  { to: "/radar", labelKey: "layout.nav.radar", icon: Radar },
  { to: "/ideas", labelKey: "layout.nav.ideas", icon: Lightbulb },
  { to: "/principios", labelKey: "layout.nav.principios", icon: Sparkles },
  { to: "/area", labelKey: "layout.nav.area", icon: Briefcase },
  { to: "/crear", labelKey: "layout.nav.crear", icon: Plus, accent: true },
];

export default function Layout({ children }) {
  const { pathname } = useLocation();
  return (
    <div className="relative isolate min-h-screen flex flex-col bg-background overflow-hidden">
      <ConstellationBg />
      <header className="fixed top-0 inset-x-0 z-40 backdrop-blur-md bg-primary/95 text-primary-foreground border-b border-primary-foreground/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 grid grid-cols-[auto_1fr_auto] items-center">
          <div className="justify-self-start">
          <Link to="/" className="flex items-center gap-2.5 group">
            <motion.div
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-md bg-white p-0.5 shadow-sm"
            >
              <BrandMark className="w-8 h-8 ring-0 shadow-none" alt={t("layout.brand.logoAlt")} />
            </motion.div>
            <span className="font-heading font-semibold text-lg tracking-tight">
              {t("layout.brand.first")}<span className="text-accent">{t("layout.brand.second")}</span>
            </span>
          </Link>
        </div>

          <nav className="justify-self-center hidden md:flex items-center gap-1 whitespace-nowrap">
              {NAV.map((item) => {
                const active = item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
                const Icon = item.icon;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={cn(
                      "group relative inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium transition-colors duration-300",
                      active
                        ? "text-primary-foreground"
                        : "text-primary-foreground/70 hover:text-primary-foreground"
                    )}
                  >
                    <Icon className={cn("w-4 h-4 transition-transform duration-300", active ? "scale-110" : "group-hover:scale-105")} />
                    {t(item.labelKey)}
                    {active && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute left-2 right-2 -bottom-0.5 h-0.5 rounded-full bg-accent"
                        transition={{ type: "spring", stiffness: 280, damping: 32 }}
                      />
                    )}
                    {!active && (
                      <span className="absolute left-2 right-2 -bottom-0.5 h-0.5 rounded-full bg-primary-foreground/40 origin-center scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out" />
                    )}
                  </Link>
                );
              })}
            </nav>
          <div className="justify-self-end">
            <UserMenu />
          </div>
        </div>
      </header>

      {/* nav móvil */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-primary text-primary-foreground border-t border-primary-foreground/10">
        <div className="grid grid-cols-6">
          {NAV.map((item) => {
            const active = item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "flex flex-col items-center gap-0.5 py-2.5 text-[0.65rem] font-medium transition-colors duration-300",
                  active ? "text-accent" : "text-primary-foreground/60"
                )}
              >
                <Icon className="w-5 h-5" />
                {t(item.labelKey)}
              </Link>
            );
          })}
        </div>
      </nav>

      <main className="flex-1 pt-16 pb-24 md:pb-0">
        <BackendBanner />
        {children}
      </main>

      <footer className="border-t border-border bg-secondary/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 grid gap-6 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <BrandMark className="w-7 h-7 ring-black/10" alt="" />
              <span className="font-heading font-semibold">{t("layout.brand.full")}</span>
            </div>
            <p className="text-sm text-muted-foreground max-w-xs">
              {t("layout.footer.tagline")}
            </p>
          </div>
          <div>
            <p className="text-sm font-medium mb-2">{t("layout.footer.principlesTitle")}</p>
            <p className="text-sm text-muted-foreground">
              {t("layout.footer.principlesText")}
            </p>
          </div>
          <div>
            <p className="text-sm font-medium mb-2">{t("layout.footer.claimTitle")}</p>
            <p className="text-sm text-muted-foreground italic mb-4">
              {t("layout.footer.claimText")}
            </p>
            <Link to="/privacidad" className="text-sm text-primary hover:underline">
              {t("layout.footer.privacy")}
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
