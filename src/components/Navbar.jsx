import { useEffect, useRef, useState } from "react";
import Button from "./Button";
import { TiLocationArrow } from "react-icons/ti";
import { FiChevronDown, FiExternalLink, FiMenu, FiX } from "react-icons/fi";
import { useWindowScroll } from "react-use";
import gsap from "gsap";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Nexus", href: "#nexus" },
  { label: "Backers", href: "#backers" },
  { label: "Metrics", href: "#metrics" },
  { label: "Contact", href: "#contact" },
];

const productsList = [
  {
    name: "zTerminal",
    badge: "Active",
    desc: "Agentic terminal for the open web",
    href: "https://terminal.zentry.com",
    external: true,
  },
  {
    name: "zData",
    badge: "Core",
    desc: "Decentralized meta-contextual data layer",
    href: "#products",
    external: false,
  },
  {
    name: "zAI",
    badge: "Playable",
    desc: "Self-evolving agentic society substrate",
    href: "#products",
    external: false,
  },
  {
    name: "Radiant",
    badge: "Live",
    desc: "The Game-of-Games reward portal",
    href: "https://radiant.gg",
    external: true,
  },
  {
    name: "Zigma",
    badge: "NFT / AI",
    desc: "Experimental IP and creative primitives",
    href: "#products",
    external: false,
  },
];

const Navbar = () => {
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [isIndicatorActive, setIsIndicatorActive] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isNavVisible, setIsNavVisible] = useState(true);
  const [hasUserInteracted, setHasUserInteracted] = useState(false);
  const [isProductsDropdownOpen, setIsProductsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navContainerRef = useRef(null);
  const audioElementRef = useRef(null);
  const uiSoundRef = useRef(null);
  const dropdownRef = useRef(null);

  useEffect(() => {
    window.isAudioEnabled = isAudioPlaying;
  }, [isAudioPlaying]);

  const { y: currentScrollY } = useWindowScroll();

  useEffect(() => {
    if (currentScrollY === 0) {
      setIsNavVisible(true);
      navContainerRef.current?.classList.remove("floating-nav");
    } else if (currentScrollY > lastScrollY && currentScrollY > 80) {
      setIsNavVisible(false);
      setIsProductsDropdownOpen(false);
      navContainerRef.current?.classList.add("floating-nav");
    } else if (currentScrollY < lastScrollY) {
      setIsNavVisible(true);
      navContainerRef.current?.classList.add("floating-nav");
    }
    setLastScrollY(currentScrollY);
  }, [currentScrollY, lastScrollY]);

  useEffect(() => {
    gsap.to(navContainerRef.current, {
      y: isNavVisible ? 0 : -100,
      opacity: isNavVisible ? 1 : 0,
      duration: 0.25,
      ease: "power2.out",
    });
  }, [isNavVisible]);

  // Click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsProductsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const playUISound = () => {
    if (uiSoundRef.current && window.isAudioEnabled) {
      uiSoundRef.current.currentTime = 0;
      const playPromise = uiSoundRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setTimeout(() => {
              uiSoundRef.current?.pause();
              if (uiSoundRef.current) uiSoundRef.current.currentTime = 0;
            }, 800);
          })
          .catch(() => {});
      }
    }
  };

  const toggleAudioIndicator = () => {
    setIsAudioPlaying((prev) => !prev);
    setIsIndicatorActive((prev) => !prev);
  };

  useEffect(() => {
    const handleGlobalClick = async () => {
      if (!hasUserInteracted) {
        try {
          setHasUserInteracted(true);
          await audioElementRef.current?.play();
          setIsAudioPlaying(true);
          setIsIndicatorActive(true);
        } catch (error) {
          // Autoplay blocked
        }
      }
    };

    window.addEventListener("click", handleGlobalClick);
    return () => window.removeEventListener("click", handleGlobalClick);
  }, [hasUserInteracted]);

  useEffect(() => {
    const handleAudio = async () => {
      try {
        if (isAudioPlaying) {
          await audioElementRef.current?.play();
        } else {
          audioElementRef.current?.pause();
        }
      } catch (error) {
        setIsAudioPlaying(false);
        setIsIndicatorActive(false);
      }
    };
    handleAudio();
  }, [isAudioPlaying]);

  return (
    <div
      ref={navContainerRef}
      className="fixed inset-x-0 top-4 z-50 h-16 border-none transition-all duration-700 sm:inset-x-8"
    >
      <header className="absolute top-1/2 w-full -translate-y-1/2">
        <nav className="flex size-full items-center justify-between px-4 py-2 rounded-2xl bg-black/40 backdrop-blur-xl border border-white/10 shadow-2xl">
          {/* Brand Logo + Products Dropdown */}
          <div className="flex items-center gap-6">
            <a href="/" className="flex items-center gap-2 group">
              <img
                src="/img/logo.png"
                alt="Zentry"
                className="w-8 md:w-9 transition-transform duration-300 group-hover:scale-110"
              />
              <span className="font-zentry font-black text-xl uppercase tracking-wider text-white hidden sm:inline-block">
                Zentry
              </span>
            </a>

            {/* Products Menu Dropdown */}
            <div className="relative hidden md:block" ref={dropdownRef}>
              <button
                onClick={() => setIsProductsDropdownOpen((prev) => !prev)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-general font-semibold uppercase tracking-wider transition-colors border border-white/10"
              >
                <span>Products</span>
                <FiChevronDown
                  className={`transition-transform duration-300 ${
                    isProductsDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isProductsDropdownOpen && (
                <div className="absolute top-full left-0 mt-3 w-72 rounded-2xl bg-neutral-900/95 backdrop-blur-xl border border-white/15 p-2 shadow-2xl animate-fadeIn">
                  {productsList.map((p) => (
                    <a
                      key={p.name}
                      href={p.href}
                      target={p.external ? "_blank" : undefined}
                      rel={p.external ? "noopener noreferrer" : undefined}
                      onClick={() => setIsProductsDropdownOpen(false)}
                      className="flex flex-col p-3 rounded-xl hover:bg-white/10 transition-colors group"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-general font-semibold text-white group-hover:text-yellow-300 transition-colors">
                          {p.name}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] font-general uppercase px-2 py-0.5 rounded-full bg-white/10 text-neutral-300">
                            {p.badge}
                          </span>
                          {p.external && <FiExternalLink className="text-xs text-neutral-400" />}
                        </div>
                      </div>
                      <span className="text-xs text-neutral-400 mt-0.5">
                        {p.desc}
                      </span>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="px-4 py-2 text-xs uppercase font-general font-semibold text-neutral-300 hover:text-white transition-colors duration-200"
                onMouseEnter={playUISound}
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Right Action: Enter Vault & Audio Equalizer */}
          <div className="flex items-center gap-4">
            <Button
              title="Enter Vault"
              href="https://vault.zentry.com/"
              target="_blank"
              rightIcon={<TiLocationArrow />}
              containerClass="!bg-yellow-300 !text-black !py-2 !px-4 text-xs font-bold hover:!bg-yellow-200 shadow-md hidden sm:inline-flex"
            />

            {/* Audio Toggle Indicator */}
            <button
              className="flex items-center space-x-1 p-2 rounded-full hover:bg-white/10 transition-colors"
              onClick={toggleAudioIndicator}
              aria-label="Toggle Sound"
              title={isAudioPlaying ? "Mute Ambient Sound" : "Play Ambient Sound"}
            >
              <audio
                ref={audioElementRef}
                className="hidden"
                src="/audio/loop.mp3"
                loop
                preload="auto"
              />
              <audio
                ref={uiSoundRef}
                className="hidden"
                src="/audio/ui.mp3"
                preload="auto"
              />

              {[1, 2, 3, 4].map((bar) => (
                <div
                  key={bar}
                  className={`h-4 w-0.5 rounded-full bg-yellow-300 transition-all duration-300 ${
                    isIndicatorActive ? "animate-pulse" : "opacity-30 h-1.5"
                  }`}
                  style={{
                    height: isIndicatorActive ? `${8 + (bar % 3) * 6}px` : "4px",
                    animationDelay: `${bar * 0.15}s`,
                  }}
                />
              ))}
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="lg:hidden p-2 text-white hover:bg-white/10 rounded-full transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? <FiX className="size-6" /> : <FiMenu className="size-6" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-x-4 top-20 rounded-3xl bg-neutral-950/95 backdrop-blur-2xl border border-white/15 p-6 shadow-2xl lg:hidden animate-fadeIn z-50">
          <div className="flex flex-col gap-4">
            <p className="text-xs font-general uppercase tracking-widest text-yellow-300 font-semibold mb-1">
              Navigation
            </p>
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-zentry font-black uppercase text-white hover:text-yellow-300 transition-colors"
              >
                {item.label}
              </a>
            ))}

            <div className="border-t border-white/10 pt-4 mt-2">
              <p className="text-xs font-general uppercase tracking-widest text-neutral-400 font-semibold mb-3">
                Products
              </p>
              <div className="flex flex-col gap-2">
                {productsList.map((p) => (
                  <a
                    key={p.name}
                    href={p.href}
                    target={p.external ? "_blank" : undefined}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center justify-between py-1.5 text-sm font-general text-neutral-300 hover:text-white"
                  >
                    <span>{p.name}</span>
                    <span className="text-[10px] uppercase px-2 py-0.5 rounded bg-white/10 text-neutral-400">
                      {p.badge}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <Button
              title="Enter Vault"
              href="https://vault.zentry.com/"
              target="_blank"
              containerClass="!bg-yellow-300 !text-black w-full mt-4 font-bold"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
