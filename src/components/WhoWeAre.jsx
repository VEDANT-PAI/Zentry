import React, { useState } from "react";
import Button from "./Button";
import { TiLocationArrow } from "react-icons/ti";

const cards = [
  {
    trigger: "reality",
    img: "https://cdn.zentry.com/zentry/about-entry-1@md.webp",
    alt: "Evolving Reality",
  },
  {
    trigger: "users",
    img: "https://cdn.zentry.com/zentry/about-entry-2@md.webp",
    alt: "Empowered Users",
  },
  {
    trigger: "thrive",
    img: "https://cdn.zentry.com/zentry/about-entry-3@md.webp",
    alt: "Human and AI Thriving",
  },
];

const WhoWeAre = () => {
  const [activeCard, setActiveCard] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 30;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 30;
    setMousePos({ x, y });
  };

  return (
    <section
      id="who-we-are"
      className="relative min-h-screen w-screen bg-black text-white py-28 md:py-36 flex flex-col justify-center overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      <div className="container mx-auto px-6 sm:px-12 max-w-6xl relative z-10">
        <p className="font-general text-xs uppercase tracking-widest text-violet-400 mb-6">
          Who We Are
        </p>

        {/* Large kinetic typography with interactive triggers */}
        <div className="relative my-8">
          <h2 className="font-zentry text-3xl sm:text-5xl md:text-7xl font-black uppercase tracking-tight leading-[1.1]">
            <span>We&apos;re building </span>
            <span
              onMouseEnter={() => setActiveCard(0)}
              className="text-yellow-300 underline underline-offset-8 cursor-pointer transition-colors duration-200 hover:text-yellow-200"
            >
              a new reality
            </span>
            <br />
            <span>that rewards </span>
            <span
              onMouseEnter={() => setActiveCard(1)}
              className="text-violet-400 underline underline-offset-8 cursor-pointer transition-colors duration-200 hover:text-violet-300"
            >
              users
            </span>
            <span> and </span>
            <br />
            <span>empowers humans & AI to </span>
            <span
              onMouseEnter={() => setActiveCard(2)}
              className="text-yellow-300 underline underline-offset-8 cursor-pointer transition-colors duration-200 hover:text-yellow-200"
            >
              thrive.
            </span>
          </h2>
        </div>

        {/* Interactive Floating Card Preview */}
        <div className="my-12 flex flex-col md:flex-row items-center justify-between gap-8 border-y border-white/10 py-10">
          <div className="flex gap-4">
            {cards.map((c, idx) => (
              <button
                key={idx}
                onClick={() => setActiveCard(idx)}
                className={`relative h-28 w-24 sm:h-36 sm:w-32 rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                  activeCard === idx
                    ? "border-yellow-300 scale-105 shadow-xl shadow-yellow-300/10"
                    : "border-white/20 opacity-60 hover:opacity-90"
                }`}
                style={{
                  transform:
                    activeCard === idx
                      ? `translate3d(${mousePos.x}px, ${mousePos.y}px, 0)`
                      : undefined,
                }}
              >
                <img
                  src={c.img}
                  alt={c.alt}
                  className="size-full object-cover"
                />
                <div className="absolute inset-0 bg-black/20" />
              </button>
            ))}
          </div>

          <div className="max-w-md">
            <p className="font-circular-web text-base sm:text-lg text-blue-50/80 leading-relaxed mb-6">
              Zentry envisions a future where human potential and AI converge to unlock unprecedented value, progress, and prosperity for all.
            </p>
            <Button
              id="who-we-are-btn"
              title="Discover who we are"
              href="#about"
              rightIcon={<TiLocationArrow />}
              containerClass="bg-white text-black hover:bg-neutral-200"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;
