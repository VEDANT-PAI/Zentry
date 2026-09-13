import React from "react";
import { FaDiscord, FaYoutube, FaMedium } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FiArrowUpRight } from "react-icons/fi";

const footerNavigation = {
  explore: [
    { name: "Home", href: "#" },
    { name: "About", href: "#about" },
    { name: "Nexus", href: "#nexus" },
    { name: "Contact", href: "#contact" },
  ],
  products: [
    { name: "zTerminal", href: "https://terminal.zentry.com", external: true },
    { name: "zData", href: "#products", external: false },
    { name: "zAI", href: "#products", external: false },
    { name: "Radiant", href: "https://radiant.gg", external: true },
    { name: "Zigma", href: "#products", external: false },
  ],
  followUs: [
    {
      name: "Discord",
      href: "https://discord.com/invite/zentryofficial",
      icon: <FaDiscord />,
    },
    {
      name: "X (Twitter)",
      href: "https://x.com/zentry",
      icon: <FaXTwitter />,
    },
    {
      name: "YouTube",
      href: "https://www.youtube.com/@zentryhq",
      icon: <FaYoutube />,
    },
    {
      name: "Medium",
      href: "https://medium.com/zentry/",
      icon: <FaMedium />,
    },
  ],
  resources: [
    {
      name: "Media Kit",
      href: "https://drive.google.com/drive/folders/1ktrz4hN66qlIxIY3wx-gGGglV0cD58q0?usp=sharing",
      external: true,
    },
    {
      name: "Vault Portal",
      href: "https://vault.zentry.com/",
      external: true,
    },
  ],
};

const Footer = () => {
  return (
    <footer className="w-screen bg-black text-neutral-400 pt-20 pb-12 border-t border-white/10">
      <div className="container mx-auto px-6 sm:px-12 max-w-7xl">
        {/* Top Section: Brand + Navigation Columns */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 pb-16 border-b border-white/10">
          {/* Logo & Manifesto */}
          <div className="col-span-2 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img src="/img/logo.png" alt="Zentry" className="w-10" />
                <span className="font-zentry text-2xl uppercase font-black tracking-wider text-white">
                  Zentry
                </span>
              </div>
              <p className="font-circular-web text-sm text-neutral-400 max-w-sm leading-relaxed">
                The Human-Agentic OS where life powers AI and AI expands human potential.
              </p>
            </div>

            <div className="mt-6 flex items-center gap-3">
              {footerNavigation.followUs.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  className="flex size-10 items-center justify-center rounded-full bg-white/5 text-white hover:bg-yellow-300 hover:text-black transition-colors duration-300 border border-white/10"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Explore Links */}
          <div>
            <h4 className="font-general text-xs font-semibold uppercase tracking-widest text-white mb-4">
              Explore
            </h4>
            <ul className="flex flex-col gap-2.5 font-general text-xs uppercase tracking-wider">
              {footerNavigation.explore.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="hover:text-yellow-300 transition-colors duration-200"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products Links */}
          <div>
            <h4 className="font-general text-xs font-semibold uppercase tracking-widest text-white mb-4">
              Products
            </h4>
            <ul className="flex flex-col gap-2.5 font-general text-xs uppercase tracking-wider">
              {footerNavigation.products.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="inline-flex items-center gap-1 hover:text-yellow-300 transition-colors duration-200"
                  >
                    <span>{item.name}</span>
                    {item.external && <FiArrowUpRight className="text-neutral-500" />}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-general text-xs font-semibold uppercase tracking-widest text-white mb-4">
              Resources
            </h4>
            <ul className="flex flex-col gap-2.5 font-general text-xs uppercase tracking-wider">
              {footerNavigation.resources.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="inline-flex items-center gap-1 hover:text-yellow-300 transition-colors duration-200"
                  >
                    <span>{item.name}</span>
                    {item.external && <FiArrowUpRight className="text-neutral-500" />}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Legal / Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-general text-xs uppercase tracking-wider text-neutral-500">
          <p>©Zentry 2025. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#terms" className="hover:text-white transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;