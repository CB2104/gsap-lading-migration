"use client";

import { gsap } from "@/lib/gsap";
import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";

type ScrollLinkProps = {
  href: `#${string}`;
  children: ReactNode;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "onClick">;

const ScrollLink = ({ href, children, ...props }: ScrollLinkProps) => {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    const targetId = href.slice(1);
    const target = document.getElementById(targetId);

    if (!target) return;

    event.preventDefault();

    const navHeight =
      document.querySelector("nav")?.getBoundingClientRect().height ?? 0;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    gsap.to(window, {
      duration: prefersReducedMotion ? 0 : 0.9,
      ease: "power2.inOut",
      scrollTo: {
        y: target,
        offsetY: navHeight,
        autoKill: false,
      },
      onComplete: () => {
        window.history.pushState(null, "", href);
      },
    });
  };

  return (
    <a href={href} onClick={handleClick} {...props}>
      {children}
    </a>
  );
};

export default ScrollLink;
