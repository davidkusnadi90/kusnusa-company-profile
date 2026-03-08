"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import { content, Lang } from "@/lib/content";
import Image from "next/image";

export default function Home() {
  const [lang, setLang] = useState<Lang>("id");
  const t = content[lang];
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % 3);
    }, 5000); // change every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <main>

      <Navbar lang={lang} setLang={setLang} t={t} />

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center text-white pt-24 overflow-hidden">

        {/* Background Slider */}
        {["/hero-1.jpg", "/hero-2.jpg", "/hero-3.jpg"].map((img, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out ${
              currentImage === index ? "opacity-100" : "opacity-0"
            }`}
            style={{ backgroundImage: `url(${img})` }}
          />
        ))}

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60" />

        {/* Content */}
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            {t.hero.title}
          </h1>

          <p className="text-xl md:text-2xl mb-8 text-gray-200">
            {t.hero.tagline}
          </p>

          <a
            href="#contact"
            className="bg-blue-600 hover:bg-blue-700 transition px-6 py-3 rounded text-white"
          >
            {t.hero.primary}
          </a>
        </div>

      </section>

     {/* ABOUT */}
    <section id="about" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-slate-800">
          {t.about.title}
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Text */}
          <div>
            <p className="text-slate-600 leading-relaxed">
              {t.about.desc}
            </p>
          </div>

          {/* Image */}
          
          <div>
            <Image
            src="/about.jpg"
            alt="Kusnusa Investama Office"
            width={600}
            height={400}
            className="rounded-xl shadow-lg object-cover w-full h-[400px]"
          />
          </div>

        </div>

      </div>
    </section>

     {/* VISION & MISSION */}
    <section id="vision" className="grid md:grid-cols-2 min-h-[500px]">

      {/* Vision */}
      <div
        className="relative flex items-center justify-center text-white px-10 py-24"
        style={{
          backgroundImage: "url('/vision.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative max-w-xl">
          <h2 className="text-3xl font-bold mb-6">
            {t.vision.title}
          </h2>

          <ul className="space-y-4 list-disc pl-5">
            {t.vision.items.map((item: string, i: number) => (
              <li key={i} className="text-gray-200">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Mission */}
      <div
        className="relative flex items-center justify-center text-white px-10 py-24"
        style={{
          backgroundImage: "url('/mission.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative max-w-xl">
          <h2 className="text-3xl font-bold mb-6">
            {t.mission.title}
          </h2>

          <ul className="space-y-4 list-disc pl-5">
            {t.mission.items.map((item: string, i: number) => (
              <li key={i} className="text-gray-200">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

    </section>
    {/* PROGRAM AKSELERASI UMKM */}
    <section id="program">

      {/* Section Title */}
      <div className="py-16 bg-white text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-800">
          {t.program.title}
        </h2>
        
      </div>

      {/* Three Column Layout */}
      <div className="grid md:grid-cols-3">

        {/* GOALS */}
        <div className="bg-[#0B1C2D] text-white px-10 py-20 flex flex-col justify-center">
          <h3 className="text-2xl font-semibold mb-6">
            Goals
          </h3>

          <p className="text-gray-300 leading-relaxed">
            {t.program.desc}
          </p>
        </div>

        {/* CRITERIA */}
        <div className="bg-[#990000] text-white px-10 py-20 flex flex-col justify-center">
          <h3 className="text-2xl font-semibold mb-6">
            {t.criteria.title}
          </h3>

          <ul className="space-y-4">
            {t.criteria.items.map((item: string, i: number) => (
              <li key={i} className="border-l-4 border-slate-300 pl-4">
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* BENEFITS */}
        <div className="bg-[#333333] text-white px-10 py-20 flex flex-col justify-center">
          <h3 className="text-2xl font-semibold mb-6">
            {t.benefits.title}
          </h3>

          <ul className="space-y-4 text-gray-300">
            {t.benefits.items.map((item: string, i: number) => (
              <li key={i} className="border-l-4 border-gray-500 pl-4">
                {item}
              </li>
            ))}
          </ul>
        </div>

      </div>
    </section>

    
    {/* CONTACT */}
    <section id="contact" className="py-24 bg-slate-900 text-white">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT SIDE */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {t.contact.title}
          </h2>

          <p className="text-gray-300 leading-relaxed mb-6">
            {t.contact.intro1}
          </p>

          <p className="text-gray-300 leading-relaxed mb-6">
            {t.contact.intro2}
          </p>

          <p className="text-gray-300">
            {t.contact.emailLabel}
            <br />
            <span className="font-semibold text-white">
              {t.contact.email}
            </span>
          </p>
        </div>

        {/* RIGHT SIDE */}
        <div className="bg-white text-slate-800 rounded-xl p-10 shadow-lg">

          <p className="mb-6">
            {t.contact.whatsappText}
          </p>

          <a
            href={`https://wa.me/${t.contact.whatsappNumber}`}
            target="_blank"
            className="inline-block bg-[#25D366] hover:bg-[#1ebe5d] text-white px-6 py-3 rounded-lg font-medium transition"
          >
            {t.contact.whatsappButton}
          </a>

        </div>

      </div>
    </section>

    </main>
  );
}