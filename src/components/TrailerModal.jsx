import React, { useEffect, useRef } from "react";
import { IoClose } from "react-icons/io5";

const TrailerModal = ({ isOpen, onClose }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
      if (videoRef.current) {
        videoRef.current.currentTime = 0;
        videoRef.current.play().catch(() => {});
      }
    } else {
      document.body.style.overflow = "";
      if (videoRef.current) {
        videoRef.current.pause();
      }
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90 backdrop-blur-xl p-4 md:p-12 transition-opacity duration-300 animate-fadeIn"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        aria-label="Close trailer"
        className="absolute top-6 right-6 z-10 flex size-12 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition-transform duration-300 hover:scale-110 hover:bg-white/20 active:scale-95"
      >
        <IoClose className="size-7" />
      </button>

      <div
        className="relative w-full max-w-6xl aspect-video overflow-hidden rounded-2xl border border-white/10 shadow-2xl bg-black"
        onClick={(e) => e.stopPropagation()}
      >
        <video
          ref={videoRef}
          src="https://a.storyblok.com/f/271652/x/d64c0936fe/zentry_trailer-md.mp4"
          poster="https://a.storyblok.com/f/271652/2560x1440/566336dd4f/zentry_trailer-poster.png"
          controls
          autoPlay
          playsInline
          className="size-full object-cover"
        />
      </div>
    </div>
  );
};

export default TrailerModal;
