"use client";

import { navLinks } from "@/constants";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import ScrollLink from "./ScrollLink";

const Navbar = () => {
  useGSAP(() => {
    const navTween = gsap.timeline({
      scrollTrigger: {
        trigger: "nav",
        start: "bottom top",
      },
    });

    navTween.fromTo(
      "nav",
      { backgroundColor: "transparent" },
      {
        backgroundColor: "#00000050",
        backdropFilter: "blur(10px)",
        duration: 1,
        ease: "power3.inOut",
      },
    );
  });

  return (
    <nav>
      <div id="navbar">
        <ScrollLink href="#hero" className="flex items-center gap-2">
          <img src="/images/logo.png" alt="logo" />
          <p>Velvet Pour</p>
        </ScrollLink>
        <ul>
          {navLinks.map((link) => (
            <li key={link.id}>
              <ScrollLink href={`#${link.id}` as `#${string}`}>
                {link.title}
              </ScrollLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
