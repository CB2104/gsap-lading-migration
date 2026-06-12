"use client";

import { openingHours, socials } from "@/constants";
import { useGSAP } from "@gsap/react";
import { gsap, SplitText } from "@/lib/gsap";
import { useRef } from "react";

export const Contact = () => {
  const contactRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const contact = contactRef.current;
      if (!contact) return;

      const heading = contact.querySelector("h2");
      if (!heading) return;

      const titleSplit = SplitText.create(heading, {
        type: "words",
      });

      const contentTimeline = gsap.timeline({
        defaults: {
          duration: 1,
          ease: "expo.out",
        },
        scrollTrigger: {
          trigger: contact,
          start: "top center",
        },
      });

      contentTimeline
        .from(titleSplit.words, {
          opacity: 0,
          yPercent: 100,
          stagger: 0.03,
        })
        .from(
          ".contact-block",
          {
            opacity: 0,
            y: 40,
            stagger: 0.12,
          },
          "-=0.55",
        )
        .from(
          ".social-link",
          {
            opacity: 0,
            y: 16,
            scale: 0.9,
            stagger: 0.08,
          },
          "-=0.45",
        );

      const leavesTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: contact,
          start: "top bottom",
          end: "bottom bottom",
          scrub: 1.2,
        },
        defaults: {
          ease: "none",
        },
      });

      leavesTimeline
        .fromTo(
          "#f-left-leaf",
          {
            yPercent: 12,
            xPercent: -8,
            rotate: -5,
          },
          {
            yPercent: 0,
            xPercent: 0,
            rotate: 0,
          },
          "<",
        )
        .fromTo(
          "#f-right-leaf",
          {
            yPercent: -8,
            xPercent: 8,
            rotate: 5,
          },
          {
            yPercent: 4,
            xPercent: 0,
            rotate: 0,
          },
          0,
        );

      return () => {
        titleSplit.revert();
      };
    },
    { scope: contactRef },
  );

  return (
    <footer id="contact" ref={contactRef}>
      <img
        src="/images/footer-right-leaf.png"
        alt="leaf-right"
        id="f-right-leaf"
      />
      <img
        src="/images/footer-left-leaf.png"
        alt="leaf-left"
        id="f-left-leaf"
      />

      <div className="content">
        <h2>Where to find us</h2>

        <div className="contact-block">
          <h3>Visit Our Bar</h3>
          <p>456, Raq Blvd. #404, Los Angeles, CA 90210</p>
        </div>
        <div className="contact-block">
          <h3>Contact Us</h3>
          <p>(555) 987-6543</p>
          <p>hello@jsmcocktail.com</p>
        </div>
        <div>
          <h3>Open Every Day</h3>
          {openingHours.map((time) => (
            <p key={time.day}>
              {time.day} : {time.time}
            </p>
          ))}
        </div>

        <div>
          <h3>Socials</h3>
          <div className="flex-center gap-5">
            {socials.map((social) => (
              <a
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                key={social.name}
                aria-label={social.name}
                className="social-link"
              >
                <img src={social.icon} alt={social.name} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
