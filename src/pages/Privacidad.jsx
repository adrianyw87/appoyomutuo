import React from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { t, tList } from "@/lib/i18n";

export default function Privacidad() {
  return (
    <Layout>
      <article className="max-w-2xl mx-auto px-4 sm:px-6 pt-12 pb-20 prose prose-slate">
        <h1 className="font-heading text-3xl font-bold mb-4">{t("privacy.title")}</h1>
        <p className="text-muted-foreground mb-6">
          {t("privacy.intro")}        </p>
        <h2 className="font-heading text-xl font-semibold mt-8 mb-2">{t("privacy.dataTitle")}</h2>
        <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
          {tList("privacy.dataItems").map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <h2 className="font-heading text-xl font-semibold mt-8 mb-2">{t("privacy.purposeTitle")}</h2>
        <p className="text-muted-foreground">
          {t("privacy.purposeText")}        </p>
        <h2 className="font-heading text-xl font-semibold mt-8 mb-2">{t("privacy.hostingTitle")}</h2>
        <p className="text-muted-foreground">
          {t("privacy.hostingText")}        </p>
        <h2 className="font-heading text-xl font-semibold mt-8 mb-2">{t("privacy.rightsTitle")}</h2>
        <p className="text-muted-foreground">
          {t("privacy.rightsText")}        </p>
        <p className="mt-10">
          <Link to="/" className="text-primary hover:underline">
            {t("privacy.backHome")}          </Link>
        </p>
      </article>
    </Layout>
  );
}
