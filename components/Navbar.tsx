"use client";

import Image from "next/image";
import { content, Lang } from "@/lib/content";

type Props = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (typeof content)["id"];
};


export default function Navbar({ lang, setLang, t }: Props) {
  return (
    <nav className="fixed w-full bg-white shadow-sm z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <div className="flex items-center">
          <Image
            src="/logo.png"
            alt="Kusnusa Investama Logo"
            width={140}
            height={40}
            priority
          />
        </div>

        {/* Navigation */}
        <div className="hidden md:flex gap-6 text-sm text-slate-700">
          <a href="#about">{t.nav.about}</a>
          <a href="#vision">{t.nav.vision}</a>
          <a href="#program">{t.nav.program}</a>
          <a href="#criteria">{t.nav.criteria}</a>
          <a href="#benefits">{t.nav.benefits}</a>
          <a href="#contact">{t.nav.contact}</a>

        </div>

        {/* Language Toggle */}
        <div className="flex gap-2 text-sm">
          <button
            onClick={() => setLang("id")}
            className={lang === "id" ? "font-semibold text-blue-600" : ""}
          >
            ID
          </button>
          <button
            onClick={() => setLang("en")}
            className={lang === "en" ? "font-semibold text-blue-600" : ""}
          >
            EN
          </button>
        </div>

      </div>
    </nav>
  );
}