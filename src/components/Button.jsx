import React from "react";

const Button = ({
  title,
  id,
  href,
  target,
  leftIcon,
  rightIcon,
  containerClass = "",
  onClick,
}) => {
  const content = (
    <>
      {leftIcon && <span className="mr-2 text-base transition-transform duration-300 group-hover:-translate-x-0.5">{leftIcon}</span>}
      <span className="relative flex flex-col h-[1.2em] overflow-hidden leading-[1.2em] font-general text-xs font-semibold uppercase tracking-wider">
        <span className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
          {title}
        </span>
        <span className="inline-block absolute top-full left-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
          {title}
        </span>
      </span>
      {rightIcon && <span className="ml-2 text-base transition-transform duration-300 group-hover:translate-x-0.5">{rightIcon}</span>}
    </>
  );

  const baseClass = `group relative z-10 inline-flex items-center justify-center overflow-hidden rounded-full px-6 py-3 transition-all duration-300 active:scale-95 ${containerClass}`;

  if (href) {
    return (
      <a
        id={id}
        href={href}
        target={target}
        rel={target === "_blank" ? "noopener noreferrer" : undefined}
        className={baseClass}
        onClick={onClick}
      >
        {content}
      </a>
    );
  }

  return (
    <button id={id} className={baseClass} onClick={onClick}>
      {content}
    </button>
  );
};

export default Button;
