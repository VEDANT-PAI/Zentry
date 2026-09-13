import React, { useState } from "react";

const partnersList = [
  {
    name: "YZiLabs",
    category: "BACKERS",
    logo: "https://a.storyblok.com/f/271652/324x96/84071080e7/yzi-labs-logo.png",
  },
  {
    name: "Coinbase Ventures",
    category: "BACKERS",
    logo: "https://a.storyblok.com/f/271652/324x96/e04d8d93e5/11-coinbase-ventures.png",
  },
  {
    name: "Pantera Capital",
    category: "BACKERS",
    logo: "https://a.storyblok.com/f/271652/324x96/55015e6645/21-pantera.png",
  },
  {
    name: "DeFiance Capital",
    category: "BACKERS",
    logo: "https://a.storyblok.com/f/271652/324x96/8d7f1c12a2/09-defiance-capital.png",
  },
  {
    name: "Animoca Brands",
    category: "BACKERS",
    logo: "https://a.storyblok.com/f/271652/324x96/0f5b2cbfbd/12-animoca-brands.png",
  },
  {
    name: "SkyVision Capital",
    category: "BACKERS",
    logo: "https://a.storyblok.com/f/271652/324x96/25dba4368a/14-skyvision-capital.png",
  },
  {
    name: "Play Venture",
    category: "BACKERS",
    logo: "https://a.storyblok.com/f/271652/324x96/a36edf8643/13-play-venture.png",
  },
  {
    name: "Vessel Capital",
    category: "BACKERS",
    logo: "https://a.storyblok.com/f/271652/324x96/c76823a4a7/16-vessel-capital.png",
  },
  {
    name: "Arche Fund",
    category: "BACKERS",
    logo: "https://a.storyblok.com/f/271652/324x96/8aad378bd6/15-arche-fund.png",
  },
];

const Partners = () => {
  const [hoveredIndex, setHoveredIndex] = useState(0);

  return (
    <section id="backers" className="min-h-screen w-screen bg-[#dfdff0] text-black py-28 md:py-36">
      <div className="container mx-auto px-6 sm:px-12 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Description & Sticky Logo Preview */}
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-general font-semibold uppercase tracking-widest bg-black text-white mb-4">
              Strategic Network
            </span>
            <h2 className="special-font font-zentry text-4xl sm:text-6xl font-black uppercase tracking-tight mb-6">
              Our Partners
            </h2>
            <p className="font-circular-web text-base sm:text-lg text-neutral-700 leading-relaxed max-w-md mb-10">
              <strong className="text-black">Our backers</strong> include top-tier VCs, funds, and companies, providing expertise, network and resources to fuel our project&apos;s success.
            </p>

            {/* High-res Logo Showcase Box */}
            <div className="relative h-44 w-full rounded-2xl bg-white border border-neutral-300 shadow-xl flex items-center justify-center p-8 transition-all duration-300">
              {partnersList.map((p, idx) => (
                <img
                  key={p.name}
                  src={p.logo}
                  alt={p.name}
                  className={`absolute max-h-16 max-w-[240px] object-contain transition-all duration-500 ease-out ${
                    hoveredIndex === idx
                      ? "opacity-100 scale-100 translate-y-0"
                      : "opacity-0 scale-90 translate-y-4 pointer-events-none"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right Column: Interactive Partner List */}
          <div className="lg:col-span-7 flex flex-col divide-y divide-neutral-300 border-y border-neutral-300">
            {partnersList.map((partner, index) => {
              const isHovered = hoveredIndex === index;
              return (
                <div
                  key={partner.name}
                  onMouseEnter={() => setHoveredIndex(index)}
                  className={`group flex items-center justify-between py-6 px-4 transition-all duration-300 cursor-pointer ${
                    isHovered ? "bg-white/70 px-6 rounded-xl shadow-md border-transparent" : "hover:bg-white/30"
                  }`}
                >
                  <span
                    className={`font-zentry text-2xl sm:text-3xl md:text-4xl uppercase font-black transition-colors duration-200 ${
                      isHovered ? "text-black" : "text-neutral-600 group-hover:text-black"
                    }`}
                  >
                    {partner.name}
                  </span>
                  <span className="font-general text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full bg-neutral-200 text-neutral-600">
                    {partner.category}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partners;
