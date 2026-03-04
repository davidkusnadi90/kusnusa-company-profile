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

      {/* VISION */}
      <section id="vision" className="py-24">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-6">
            {t.vision.title}
          </h2>
          <p className="mb-4">{t.vision.vision}</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>{t.vision.mission1}</li>
            <li>{t.vision.mission2}</li>
          </ul>
        </div>
      </section>

      {/* PROGRAM */}
      <section id="program" className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-6">
            {t.program.title}
          </h2>
          <p>{t.program.desc}</p>
        </div>
      </section>

      {/* CRITERIA */}
      <section id="criteria" className="py-24">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-8 text-slate-800">
            {t.criteria.title}
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {t.criteria.items.map((item: string, i: number) => (
              <div
                key={i}
                className="p-6 border rounded-lg bg-white shadow-sm"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section id="benefits" className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-8 text-slate-800">
            {t.benefits.title}
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {t.benefits.items.map((item: string, i: number) => (
              <div
                key={i}
                className="p-6 bg-white border rounded-lg shadow-sm"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-6">
            {t.contact.title}
          </h2>
          <p>{t.contact.phone}</p>
          <p>{t.contact.email}</p>
        </div>
      </section>

    </main>
  );
}