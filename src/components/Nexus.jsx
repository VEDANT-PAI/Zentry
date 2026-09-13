import React, { useState, useEffect } from "react";
import Button from "./Button";
import { TiLocationArrow } from "react-icons/ti";

const nexusItems = [
  {
    num: "01",
    title: "Shaping Zentry Collectively",
    description:
      "ZENT holders shape governance, set direction, and steer the evolution of the Human-Agentic OS, serving as co-architects of a new civilization.",
  },
  {
    num: "02",
    title: "Unlocking Economic Opportunity",
    description:
      "ZENT is the index for crypto and AI, giving holders access to new markets, agent tokenization, data economies, and protocol rewards, unlocking utility and upside across the industries it powers.",
  },
  {
    num: "03",
    title: "Sharing Value Accrued",
    description:
      "ZENT holders benefit from Zentry’s ecosystem growth, capturing value from partnerships, treasury strategy, and real-world participation.",
  },
];

const Nexus = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % nexusItems.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="nexus" className="relative min-h-screen w-screen bg-[#F0F2FA] text-black py-28 md:py-36 overflow-hidden">
      <div className="container mx-auto px-6 sm:px-12 max-w-7xl">
        {/* Top Header & Vault CTA */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8 mb-16">
          <div>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-general font-semibold uppercase tracking-widest bg-black text-white mb-4">
              ZENT Ecosystem Token
            </span>
            <h2 className="special-font font-zentry text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight max-w-2xl leading-[0.95]">
              The symbiotic world <br /> powered by ZENT
            </h2>
          </div>

          <Button
            id="enter-vault-btn"
            title="Enter Vault"
            href="https://vault.zentry.com/"
            target="_blank"
            rightIcon={<TiLocationArrow className="text-lg" />}
            containerClass="!bg-black !text-white hover:!bg-neutral-800 shadow-xl"
          />
        </div>

        {/* Central Display: 3D ZENT Coin Video + Dynamic Attributes */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* 3D Rotating Token Coin Video */}
          <div className="lg:col-span-7 relative flex items-center justify-center">
            <div className="relative aspect-square w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-b from-neutral-200 to-neutral-300 p-2 border border-neutral-300">
              <video
                src="https://cdn.zentry.com/video/upload/v1754305969/zentry/Zentry_Token.mp4"
                loop
                muted
                autoPlay
                playsInline
                className="size-full object-contain rounded-2xl"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between p-3 rounded-xl bg-white/70 backdrop-blur-md border border-white/50 text-xs font-general font-semibold text-neutral-800">
                <span className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-yellow-500 animate-ping" />
                  Live Governance Asset
                </span>
                <span className="tracking-widest uppercase">$ZENT</span>
              </div>
            </div>
          </div>

          {/* Interactive Attribute Cards */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {nexusItems.map((item, idx) => {
              const isActive = activeIndex === idx;
              return (
                <div
                  key={item.num}
                  onClick={() => setActiveIndex(idx)}
                  className={`cursor-pointer rounded-2xl p-6 transition-all duration-500 border ${
                    isActive
                      ? "bg-white shadow-xl border-black/10 scale-[1.02]"
                      : "bg-white/40 hover:bg-white/70 border-transparent"
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-general text-xs font-bold text-neutral-400">
                      {item.num}
                    </span>
                    <span
                      className={`text-xs font-semibold uppercase tracking-wider font-general transition-colors duration-300 ${
                        isActive ? "text-black" : "text-neutral-500"
                      }`}
                    >
                      {item.title}
                    </span>
                  </div>

                  {/* Animated Progress Bar */}
                  <div className="h-1 w-full bg-neutral-200 rounded-full overflow-hidden mb-3">
                    <div
                      className={`h-full bg-black transition-all duration-500 ${
                        isActive ? "w-full animate-progressFill" : "w-0"
                      }`}
                    />
                  </div>

                  <p
                    className={`font-circular-web text-xs sm:text-sm leading-relaxed transition-all duration-300 ${
                      isActive
                        ? "text-neutral-700 max-h-32 opacity-100"
                        : "text-neutral-500 max-h-12 line-clamp-2 opacity-60"
                    }`}
                  >
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Nexus;
