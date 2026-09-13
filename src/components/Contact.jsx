import React, { useState } from "react";
import Button from "./Button.jsx";
import { TiLocationArrow } from "react-icons/ti";
import { IoClose } from "react-icons/io5";

const Contact = () => {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setIsContactModalOpen(false);
    }, 2000);
  };

  return (
    <section id="contact" className="my-20 min-h-96 w-screen px-4 sm:px-10 text-white">
      {/* Contact Form Modal */}
      {isContactModalOpen && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          onClick={() => setIsContactModalOpen(false)}
        >
          <div
            className="relative w-full max-w-lg rounded-3xl bg-neutral-900 border border-white/20 p-8 shadow-2xl text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsContactModalOpen(false)}
              className="absolute top-6 right-6 flex size-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            >
              <IoClose className="size-6" />
            </button>

            <span className="text-xs font-general uppercase tracking-widest text-yellow-300 font-semibold">
              Get in Touch
            </span>
            <h3 className="font-zentry text-3xl font-black uppercase tracking-tight mt-1 mb-6">
              Join the Ecosystem
            </h3>

            {submitted ? (
              <div className="py-12 text-center text-green-400 font-general font-semibold animate-fadeIn">
                Thank you! Your message has been received.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4 font-general text-sm">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-1">
                    Your Name
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Enter your name"
                    className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-3 text-white placeholder-neutral-500 focus:outline-none focus:border-yellow-300"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-1">
                    Email Address
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="name@company.com"
                    className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-3 text-white placeholder-neutral-500 focus:outline-none focus:border-yellow-300"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-1">
                    Interest
                  </label>
                  <select className="w-full rounded-xl bg-neutral-800 border border-white/15 px-4 py-3 text-white focus:outline-none focus:border-yellow-300">
                    <option value="careers">Careers & Research</option>
                    <option value="partnership">Partnership & Backing</option>
                    <option value="developer">Developer & zAI Integration</option>
                    <option value="general">General Inquiries</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-1">
                    Message
                  </label>
                  <textarea
                    rows={3}
                    placeholder="How would you like to collaborate?"
                    className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-3 text-white placeholder-neutral-500 focus:outline-none focus:border-yellow-300 resize-none"
                  />
                </div>
                <Button
                  title="Submit Inquiry"
                  containerClass="!bg-yellow-300 !text-black mt-2 font-bold hover:!bg-yellow-200"
                />
              </form>
            )}
          </div>
        </div>
      )}

      {/* Main Banner Box */}
      <div className="relative rounded-3xl bg-black py-28 px-6 sm:px-12 text-blue-50 overflow-hidden border border-white/10 shadow-2xl">
        {/* Decorative Floating Multi-frame Visuals */}
        <div className="absolute -left-12 -top-8 hidden h-full w-80 overflow-hidden lg:block pointer-events-none opacity-80">
          <img
            src="https://cdn.zentry.com/image/upload/v1753979352/zentry/G1.jpg"
            alt="Zentry Architecture"
            className="size-72 rounded-2xl object-cover shadow-2xl rotate-[-6deg] border border-white/20"
          />
        </div>

        <div className="absolute -right-12 -bottom-8 hidden h-full w-80 overflow-hidden lg:block pointer-events-none opacity-80">
          <img
            src="https://cdn.zentry.com/image/upload/v1753979352/zentry/G3.jpg"
            alt="Zentry Civilization"
            className="size-72 rounded-2xl object-cover shadow-2xl rotate-[6deg] border border-white/20 ml-auto mt-20"
          />
        </div>

        {/* Central Content */}
        <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto">
          <span className="inline-block px-3 py-1 rounded-full text-[11px] font-general font-semibold uppercase tracking-widest bg-white/10 text-yellow-300 border border-white/15 mb-6">
            Join Zentry
          </span>

          <h2 className="special-font font-zentry text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase leading-[0.95] tracking-tight">
            Build the found<b>a</b>tion <br /> for tomorr<b>o</b>w’s <br /> civiliz<b>a</b>tion.
          </h2>

          <p className="font-circular-web text-neutral-400 text-sm sm:text-base max-w-lg mt-6 leading-relaxed">
            Collaborate with world-class engineers, AI researchers, and economists building the Human-Agentic OS.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button
              title="Contact Us"
              rightIcon={<TiLocationArrow />}
              onClick={() => setIsContactModalOpen(true)}
              containerClass="!bg-yellow-300 !text-black shadow-xl shadow-yellow-300/20 hover:!bg-yellow-200"
            />
            <Button
              title="Media Kit"
              href="https://drive.google.com/drive/folders/1ktrz4hN66qlIxIY3wx-gGGglV0cD58q0?usp=sharing"
              target="_blank"
              containerClass="bg-white/10 text-white border border-white/20 hover:bg-white/20"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;