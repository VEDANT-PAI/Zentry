import React from "react";
import AnimatedTitle from "./AnimatedTitle";

const backers = [
  "coinbase ventures",
  "yzi labs",
  "pantera capital",
  "defiance capital",
  "animoca brands",
  "play ventures",
  "skyvision capital",
  "vessel capital",
  "arche fund",
  "spartan",
  "longhash",
  "synergis",
];

const BentoMetrics = () => {
  return (
    <section id="metrics" className="bg-[#dfdff0] py-28 md:py-36 text-black">
      <div className="container mx-auto px-6 sm:px-12 max-w-7xl">
        <div className="mb-16 text-center md:text-left">
          <p className="font-general text-xs font-semibold uppercase tracking-widest text-neutral-600 mb-3">
            Our Key Metrics
          </p>
          <AnimatedTitle
            title="Zentry at a glance"
            containerClass="!text-black !px-0"
          />
        </div>

        {/* 6-Grid Bento Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Tile 1: 24B+ Special zAI Parameters with video */}
          <div className="relative overflow-hidden rounded-3xl bg-black text-white p-8 md:col-span-2 min-h-[320px] flex flex-col justify-between group shadow-xl">
            <video
              src="https://cdn.zentry.com/video/upload/v1750333838/datahub/78mf2Psna26EXFkHOhsnruHdg.mp4"
              loop
              muted
              autoPlay
              playsInline
              className="absolute inset-0 size-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
            <div className="relative z-10">
              <span className="font-general text-xs uppercase tracking-wider text-yellow-300 font-semibold">
                Parameter Scaling
              </span>
              <h3 className="text-xs uppercase tracking-wider text-neutral-300 mt-1">
                Special zAI Parameters
              </h3>
            </div>
            <div className="relative z-10">
              <p className="font-zentry text-6xl sm:text-8xl md:text-9xl font-black text-white tracking-tighter leading-none">
                24B<span className="text-yellow-300">+</span>
              </p>
            </div>
          </div>

          {/* Tile 2: 500k+ Current Active Users */}
          <div className="relative overflow-hidden rounded-3xl bg-black text-white p-8 min-h-[320px] flex flex-col justify-between group shadow-xl">
            <video
              src="https://cdn.zentry.com/video/upload/v1755844035/zentry/F1_Updated.mp4"
              loop
              muted
              autoPlay
              playsInline
              className="absolute inset-0 size-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
            <div className="relative z-10">
              <span className="font-general text-xs uppercase tracking-wider text-yellow-300 font-semibold">
                Global Adoption
              </span>
              <h3 className="text-xs uppercase tracking-wider text-neutral-300 mt-1">
                Current active users
              </h3>
            </div>
            <div className="relative z-10">
              <p className="font-zentry text-6xl sm:text-7xl font-black text-white tracking-tighter leading-none">
                500k<span className="text-yellow-300">+</span>
              </p>
            </div>
          </div>

          {/* Tile 3: 970GB+ Data Process for AI-ready */}
          <div className="relative overflow-hidden rounded-3xl bg-white text-black p-8 min-h-[280px] flex flex-col justify-between border border-black/10 shadow-lg group">
            <div className="flex items-center justify-between">
              <span className="font-general text-xs uppercase tracking-wider text-neutral-500 font-semibold">
                Intelligence Throughput
              </span>
              <span className="size-2 rounded-full bg-violet-600 animate-pulse" />
            </div>
            <div>
              <p className="font-zentry text-6xl sm:text-7xl font-black text-black tracking-tighter leading-none">
                970GB<span className="text-violet-600">+</span>
              </p>
              <h3 className="text-xs uppercase tracking-wider font-semibold text-neutral-600 mt-2">
                Data Process for AI-ready
              </h3>
            </div>
          </div>

          {/* Tile 4: World-Class Backers Roster */}
          <div className="relative overflow-hidden rounded-3xl bg-black text-white p-8 min-h-[280px] flex flex-col justify-between md:col-span-2 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-zentry text-2xl md:text-3xl uppercase font-black tracking-tight">
                World-Class Backers
              </h3>
              <span className="px-3 py-1 rounded-full text-[10px] font-general uppercase font-bold bg-white/10 text-yellow-300">
                Institutional
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {backers.map((b) => (
                <div
                  key={b}
                  className="rounded-xl bg-white/5 border border-white/10 p-3 text-center text-xs font-general uppercase tracking-wider text-neutral-300 hover:text-white hover:bg-white/10 transition-colors duration-200"
                >
                  {b}
                </div>
              ))}
            </div>
          </div>

          {/* Tile 5: $100M+ Treasury */}
          <div className="relative overflow-hidden rounded-3xl bg-white text-black p-8 min-h-[260px] flex flex-col justify-between border border-black/10 shadow-lg">
            <div className="flex items-center justify-between">
              <span className="font-general text-xs uppercase tracking-wider text-neutral-500 font-semibold">
                Capital Reserves
              </span>
              <span className="text-xs font-mono font-bold text-neutral-400">USD</span>
            </div>
            <div>
              <p className="font-zentry text-6xl sm:text-7xl font-black text-black tracking-tighter leading-none">
                $100M<span className="text-green-600">+</span>
              </p>
              <h3 className="text-xs uppercase tracking-wider font-semibold text-neutral-600 mt-2">
                Treasury
              </h3>
            </div>
          </div>

          {/* Tile 6: $20M+ Value distributed */}
          <div className="relative overflow-hidden rounded-3xl bg-neutral-900 text-white p-8 md:col-span-2 min-h-[260px] flex flex-col justify-between shadow-xl">
            <div className="flex items-center justify-between">
              <span className="font-general text-xs uppercase tracking-wider text-yellow-300 font-semibold">
                Incentive Pool
              </span>
              <span className="text-xs font-general uppercase px-2 py-0.5 rounded bg-yellow-300/20 text-yellow-300 font-semibold">
                More to be added
              </span>
            </div>
            <div>
              <p className="font-zentry text-6xl sm:text-7xl font-black text-white tracking-tighter leading-none">
                $20M<span className="text-yellow-300">+</span>
              </p>
              <h3 className="text-xs uppercase tracking-wider font-semibold text-neutral-400 mt-2">
                Value distributed to ecosystem participants
              </h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BentoMetrics;
