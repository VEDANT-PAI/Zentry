import { TiLocationArrow } from "react-icons/ti";
import { useRef, useState, useEffect } from "react";

const BentoTilt = ({ children, className = "" }) => {
  const [transformStyle, setTransformStyle] = useState("");
  const itemRef = useRef();
  const uiSoundRef = useRef(null);

  useEffect(() => {
    const audio = new Audio("/audio/ui.mp3");
    audio.preload = "auto";
    uiSoundRef.current = audio;

    return () => {
      if (uiSoundRef.current) {
        uiSoundRef.current.pause();
      }
    };
  }, []);

  const playUISound = () => {
    if (uiSoundRef.current && window.isAudioEnabled) {
      uiSoundRef.current.currentTime = 7.6;
      const playPromise = uiSoundRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setTimeout(() => {
              uiSoundRef.current?.pause();
              if (uiSoundRef.current) uiSoundRef.current.currentTime = 7.6;
            }, 1000);
          })
          .catch(() => {});
      }
    }
  };

  const handleMouseMove = (e) => {
    if (!itemRef.current) return;
    const { left, top, width, height } = itemRef.current.getBoundingClientRect();
    const relativeX = (e.clientX - left) / width;
    const relativeY = (e.clientY - top) / height;
    const tiltX = (relativeY - 0.5) * 6;
    const tiltY = (relativeX - 0.5) * -6;
    const newTransform = `perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(0.99, 0.99, 0.99)`;
    setTransformStyle(newTransform);
  };

  const handleMouseLeave = () => {
    setTransformStyle("");
  };

  const handleMouseEnter = () => {
    playUISound();
  };

  return (
    <div
      className={`${className} transition-transform duration-200 ease-out`}
      ref={itemRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      style={{ transform: transformStyle }}
    >
      {children}
    </div>
  );
};

const BentoCard = ({ src, prefix = "z", title, tag, description, isDark = true }) => {
  return (
    <div className="relative size-full overflow-hidden rounded-2xl group">
      <video
        src={src}
        loop
        muted
        autoPlay
        playsInline
        className="absolute left-0 top-0 size-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
      />
      <div className={`absolute inset-0 ${isDark ? "bg-gradient-to-t from-black/80 via-black/30 to-black/20" : "bg-gradient-to-t from-black/60 via-transparent to-transparent"} pointer-events-none`} />

      <div className="relative z-10 flex size-full flex-col justify-between p-6 md:p-8 text-white">
        <div className="flex items-center justify-between">
          {tag && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-general font-bold uppercase tracking-wider bg-white/15 backdrop-blur-md text-white border border-white/20">
              <span className="size-1.5 rounded-full bg-yellow-300 animate-pulse" />
              {tag}
            </span>
          )}
          <div className="flex size-9 items-center justify-center rounded-full bg-white/10 backdrop-blur-md text-white opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:scale-110">
            <TiLocationArrow className="text-xl" />
          </div>
        </div>

        <div>
          <h2 className="special-font font-zentry font-black tracking-tight flex items-baseline">
            {prefix && (
              <span className="text-3xl md:text-4xl text-yellow-300 mr-1 lowercase font-robert-medium">
                {prefix}
              </span>
            )}
            <span className="text-4xl md:text-6xl uppercase">{title}</span>
          </h2>
          {description && (
            <p className="mt-3 max-w-md text-xs sm:text-sm text-blue-50/90 leading-relaxed font-circular-web">
              {description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

const Features = () => {
  return (
    <section id="products" className="bg-black py-24 md:py-36 text-white">
      <div className="container mx-auto px-4 sm:px-8 max-w-7xl">
        {/* Native Products Header */}
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-3">
            <span className="size-2 rounded-full bg-yellow-300" />
            <p className="font-general text-xs font-semibold uppercase tracking-widest text-blue-50">
              Core Substrate
            </p>
          </div>
          <h2 className="font-zentry text-4xl sm:text-6xl md:text-7xl uppercase font-black tracking-tight">
            Native Products
          </h2>
          <p className="mt-3 max-w-xl font-circular-web text-sm md:text-base text-blue-50/60 leading-relaxed">
            Zentry pioneers the Human-Agentic OS, built on a tri-layer stack that turns human experiences and data into self-evolving agentic capability.
          </p>
        </div>

        {/* zDATA Large Feature */}
        <BentoTilt className="border-hsla relative mb-8 h-96 w-full overflow-hidden rounded-2xl md:h-[65vh] shadow-2xl">
          <BentoCard
            src="https://cdn.zentry.com/video/upload/v1755844088/zentry/C1z_updated.mp4"
            prefix="z"
            title="DATA"
            tag="Decentralized Intelligence Layer"
            description="A data layer turning human data into user-owned meta-contextual intelligence and domain specific knowledge for AI systems."
          />
        </BentoTilt>

        {/* zAI & zTERMINAL Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-28">
          <BentoTilt className="border-hsla relative h-96 md:h-[50vh] overflow-hidden rounded-2xl shadow-2xl">
            <BentoCard
              src="https://cdn.zentry.com/video/upload/v1755493401/zentry/C2_Cropped.mp4"
              prefix="z"
              title="AI"
              tag="Agentic Society Engine"
              description="An agentic AI layer powering a playable agent society, where agents evolve autonomously and with humans, driving AI advancement at scale and unlocking new forms of social networks, game arenas, and capital formation."
            />
          </BentoTilt>

          <BentoTilt className="border-hsla relative h-96 md:h-[50vh] overflow-hidden rounded-2xl shadow-2xl">
            <BentoCard
              src="https://cdn.zentry.com/video/upload/v1755493402/zentry/C3__Cropped.mp4"
              prefix="z"
              title="TERMINAL"
              tag="Programmable Interface"
              description="An agentic terminal for the open web, where human experience meets AI. Discover insights, capture opportunities, and monetize participation, data, and capital, all in one programmable interface."
            />
          </BentoTilt>
        </div>

        {/* Integrated Apps Section */}
        <div className="pt-12 border-t border-white/10 mb-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="font-general text-xs font-semibold uppercase tracking-widest text-violet-400 mb-2">
                Ecosystem Expansion
              </p>
              <h2 className="font-zentry text-3xl sm:text-5xl md:text-6xl uppercase font-black tracking-tight">
                Integrated Apps
              </h2>
            </div>
            <p className="max-w-md font-circular-web text-xs sm:text-sm text-blue-50/60 leading-relaxed">
              Zentry extends the OS into new domains, delivering tailored experiences that accelerate its reach and growth.
            </p>
          </div>
        </div>

        {/* RADIANT & ZIGMA Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <BentoTilt className="border-hsla relative h-96 md:h-[48vh] overflow-hidden rounded-2xl shadow-2xl">
            <BentoCard
              src="https://cdn.zentry.com/video/upload/v1753858746/zentry/radiant_desktop_homepage_v9_1_1.mp4"
              prefix=""
              title="RADIANT"
              tag="The Game of Games"
              description="The game-of-games portal where every moment of play turns into rewards and high-value gaming data."
            />
          </BentoTilt>

          <BentoTilt className="border-hsla relative h-96 md:h-[48vh] overflow-hidden rounded-2xl shadow-2xl">
            <BentoCard
              src="https://cdn.zentry.com/video/upload/v1753858745/zentry/zigma_desktop_homepage-lg_2.mp4"
              prefix=""
              title="ZIGMA"
              tag="Agentic IP Collection"
              description="An experimental blend of NFT, agentic AI and community IP, redefining entertainment primitives."
            />
          </BentoTilt>
        </div>
      </div>
    </section>
  );
};

export default Features;
