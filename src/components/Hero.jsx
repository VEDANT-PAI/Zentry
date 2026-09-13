import { useEffect, useRef, useState } from "react";
import Button from "./Button.jsx";
import { TiLocationArrow } from "react-icons/ti";
import { FaPlay } from "react-icons/fa";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import SplineScene from "./SplineScene.jsx";
import TrailerModal from "./TrailerModal.jsx";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(1);
  const [hasClicked, setHasClicked] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [isMobile, setIsMobile] = useState(typeof window !== "undefined" ? window.innerWidth < 768 : false);
  const [showSpline, setShowSpline] = useState(true);

  const totalVideos = 4;
  const nextVideoRef = useRef(null);
  const currentVideoRef = useRef(null);
  const whooshSoundRef = useRef(null);

  const upcomingVideoIndex = (currentIndex % totalVideos) + 1;

  const playWhooshSound = () => {
    if (whooshSoundRef.current && window.isAudioEnabled) {
      whooshSoundRef.current.currentTime = 0;
      whooshSoundRef.current.play().catch(() => {});
    }
  };

  const handleMiniVdClick = () => {
    if (!nextVideoRef.current || !currentVideoRef.current) return;
    playWhooshSound();
    if (isMobile) {
      setShowPreview(false);
    }
    nextVideoRef.current.currentTime = 0;
    nextVideoRef.current.play().catch(() => {});
    setHasClicked(true);
    setCurrentIndex(upcomingVideoIndex);
  };

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useGSAP(
    () => {
      if (hasClicked) {
        gsap.set("#next-video", { visibility: "visible" });

        gsap.to("#next-video", {
          transformOrigin: "center center",
          scale: 1,
          width: "100%",
          height: "100%",
          duration: 1,
          ease: "power1.inOut",
          onStart: () => nextVideoRef.current?.play(),
        });

        gsap.from("#current-video", {
          transformOrigin: "center center",
          scale: 0,
          duration: 1.5,
          ease: "power1.inOut",
        });
      }
    },
    { dependencies: [currentIndex], revertOnUpdate: true }
  );

  useGSAP(() => {
    gsap.set("#video-frame", {
      clipPath: "polygon(14% 0%, 72% 0%, 90% 90%, 0% 100%)",
      borderRadius: "0 0 40% 10%",
    });

    gsap.from("#video-frame", {
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      borderRadius: "0 0 0 0",
      ease: "power1.inOut",
      scrollTrigger: {
        trigger: "#video-frame",
        start: "center center",
        end: "bottom center",
        scrub: true,
      },
    });
  });

  const getVideoSrc = (index) => {
    if (index === 1) return "https://a.storyblok.com/f/271652/x/c4a3945939/hero-cut-1.mp4";
    return `/videos/hero-${index}.mp4`;
  };

  return (
    <div className="relative h-dvh w-screen overflow-x-hidden bg-black text-blue-50">
      <TrailerModal
        isOpen={isTrailerOpen}
        onClose={() => setIsTrailerOpen(false)}
      />

      <div
        id="video-frame"
        className="relative z-10 h-dvh w-screen overflow-hidden rounded-lg bg-blue-75"
      >
        <audio
          ref={whooshSoundRef}
          src="/audio/whoosh.mp3"
          preload="auto"
          className="hidden"
        />

        {/* Spline 3D Scene Layer */}
        {showSpline && (
          <div className="absolute inset-0 z-10 pointer-events-auto">
            <SplineScene
              scene="https://cdn.zentry.com/raw/upload/v1756113028/zentry/spline/A1_update_p8uuko.spline"
              className="size-full"
              fallback={null}
            />
          </div>
        )}

        {/* Video Background Layer */}
        <div className="pointer-events-none">
          {/* Interactive Mini Video Tile */}
          <div className="mask-clip-path absolute-center absolute z-30 size-64 cursor-pointer overflow-hidden rounded-2xl pointer-events-auto shadow-2xl border border-white/20">
            <div
              onClick={handleMiniVdClick}
              onTouchStart={() => isMobile && setShowPreview(true)}
              onTouchEnd={() => isMobile && setShowPreview(false)}
              className={`origin-center md:hover:scale-105 md:hover:opacity-100 transition-all duration-500 ease-in ${
                isMobile
                  ? showPreview
                    ? "scale-100 opacity-100"
                    : "scale-50 opacity-0"
                  : "scale-75 opacity-70 hover:opacity-100"
              }`}
            >
              <video
                ref={nextVideoRef}
                src={getVideoSrc(upcomingVideoIndex)}
                loop
                muted
                autoPlay
                id="current-video"
                className="size-64 object-center object-cover scale-125 origin-center rounded-2xl"
              />
            </div>
          </div>

          <video
            ref={currentVideoRef}
            src={getVideoSrc(currentIndex)}
            loop
            muted
            autoPlay
            id="next-video"
            className="absolute-center invisible absolute z-20 size-64 object-cover object-center"
          />

          <video
            src={getVideoSrc(currentIndex === totalVideos - 1 ? 1 : currentIndex)}
            autoPlay
            loop
            muted
            playsInline
            className="absolute left-0 top-0 size-full object-cover object-center"
          />
        </div>

        {/* Dark overlay for rich contrast */}
        <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/80 via-black/20 to-black/40 pointer-events-none" />

        {/* Top Content: REDEFINE & Human-Agentic OS description */}
        <div className="absolute left-0 top-0 z-40 size-full pointer-events-none">
          <div className="mt-28 px-6 sm:px-12 max-w-4xl">
            <h1 className="special-font hero-heading text-blue-100 tracking-tight leading-none drop-shadow-md">
              redefi<b>n</b>e
            </h1>
            <div className="mt-4 mb-6 max-w-md backdrop-blur-sm bg-black/20 p-4 rounded-xl border border-white/10">
              <p className="font-general text-xs uppercase tracking-widest text-yellow-300 font-semibold mb-1">
                Enter the Human-Agentic OS
              </p>
              <p className="font-robert-regular text-sm text-blue-50 leading-relaxed">
                The substrate where life, data, and AI form a perpetual engine, compounding intelligence, capability, and value.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pointer-events-auto">
              <Button
                id="watch-trailer"
                title="Watch Trailer"
                leftIcon={<FaPlay className="text-xs" />}
                onClick={() => setIsTrailerOpen(true)}
                containerClass="!bg-yellow-300 !text-black flex-center gap-2 shadow-lg shadow-yellow-300/20 hover:!bg-yellow-200"
              />
              <Button
                id="explore-products"
                title="Explore Ecosystem"
                href="#products"
                rightIcon={<TiLocationArrow />}
                containerClass="bg-white/10 text-white backdrop-blur-md border border-white/20 hover:bg-white/20"
              />
            </div>
          </div>
        </div>

        {/* Bottom Title: REALITY */}
        <h1 className="special-font hero-heading absolute bottom-6 right-6 sm:right-12 z-40 text-blue-75 tracking-tight pointer-events-none select-none">
          re<b>a</b>lity
        </h1>
      </div>

      {/* Layer behind video frame for scroll reveal */}
      <h1 className="special-font hero-heading absolute bottom-6 right-6 sm:right-12 text-black tracking-tight select-none">
        re<b>a</b>lity
      </h1>
    </div>
  );
};

export default Hero;
