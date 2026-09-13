import React from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";
import AnimatedTitle from "./AnimatedTitle";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  useGSAP(() => {
    const clipAnimation = gsap.timeline({
      scrollTrigger: {
        trigger: "#clip",
        start: "center center",
        end: "+=800 center",
        scrub: 0.5,
        pin: true,
        pinSpacing: true,
      },
    });

    clipAnimation.to(".mask-clip-path-about", {
      width: "100vw",
      height: "100vh",
      borderRadius: 0,
    });
  });

  return (
    <div id="about" className="min-h-screen w-screen bg-[#dfdff0] text-black">
      <div className="relative mb-12 mt-32 flex flex-col items-center gap-6 px-4 text-center">
        <p className="font-general text-xs uppercase tracking-widest text-neutral-600">
          Welcome to Zentry
        </p>

        <AnimatedTitle
          title="Human life powers AI <br /> and AI expands human potential."
          containerClass="mt-2 !text-black text-center max-w-5xl"
        />

        <div className="max-w-2xl text-center font-circular-web text-base md:text-lg text-neutral-700 leading-relaxed mt-4">
          <p className="font-semibold text-neutral-900">
            A programmable reality for Human–AI co-evolution.
          </p>
          <p className="mt-1">
            Your journey fuels richer data, smarter agents, and civilization-scale intelligence, all while rewarding you.
          </p>
        </div>
      </div>

      <div className="h-dvh w-screen" id="clip">
        <div className="mask-clip-path-about absolute left-1/2 top-0 z-20 h-[60vh] w-96 origin-center -translate-x-1/2 overflow-hidden rounded-3xl md:w-[45vw] shadow-2xl border border-neutral-300">
          <video
            src="https://cdn.zentry.com/video/upload/v1754397631/zentry/B1.mp4"
            poster="https://a.storyblok.com/f/271652/3200x1800/d5498ade97/custom-home-intro-desktop-1.png"
            loop
            muted
            autoPlay
            playsInline
            className="absolute left-0 top-0 size-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
        </div>
      </div>

      {/* Intro to Products Section Bridge */}
      <div className="relative z-30 container mx-auto px-6 py-20 md:py-28 max-w-5xl text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-8 border-t border-neutral-300">
        <div>
          <span className="inline-block px-3 py-1 rounded-full text-xs font-general font-semibold uppercase tracking-wider bg-black text-white mb-3">
            Native Architecture
          </span>
          <h3 className="font-zentry text-3xl md:text-5xl uppercase font-black text-black">
            Explore Zentry&apos;s Native Products
          </h3>
        </div>
        <p className="max-w-md font-circular-web text-neutral-600 text-sm md:text-base leading-relaxed">
          Zentry brings together human experience, agentic AI, and living data, unlocking new dimensions of value creation, monetization, and distribution.
        </p>
      </div>
    </div>
  );
};

export default About;
