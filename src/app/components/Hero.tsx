"use client";

import { gsap, ScrollTrigger, SplitText } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import ScrollLink from "./ScrollLink";

gsap.registerPlugin(ScrollTrigger, SplitText);

const Hero = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const videoFrameRef = useRef<HTMLDivElement | null>(null);

  useGSAP(() => {
    const video = videoRef.current;
    const videoFrame = videoFrameRef.current;
    if (!video || !videoFrame) return;

    const heroSplit = new SplitText(".title", {
      type: "chars, words",
    });

    const paragraphSplit = new SplitText(".subtitle", {
      type: "words",
    });

    heroSplit.chars.forEach((char) => char.classList.add("text-gradient"));

    gsap.from(heroSplit.chars, {
      yPercent: 100,
      duration: 1.8,
      ease: "expo.out",
      stagger: 0.06,
    });

    gsap.from(paragraphSplit.words, {
      opacity: 0,
      yPercent: 100,
      duration: 1.8,
      ease: "expo.out",
      stagger: 0.06,
      delay: 1,
    });

    gsap
      .timeline({
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      })
      .to(".right-leaf", { y: () => window.innerHeight * 0.24 }, 0)
      .to(".left-leaf", { y: () => window.innerHeight * -0.24 }, 0);
    // .to(".arrow", { y: () => window.innerHeight * 0.12 }, 0);

    const mm = gsap.matchMedia();

    const setupVideo = (tl: gsap.core.Timeline) => {
      if (!video.duration) return;
      video.currentTime = 0;
      tl.fromTo(
        video,
        { currentTime: 0 },
        { currentTime: video.duration, ease: "none" },
      );
    };

    const addVideoScrub = (start: string, end: string, endTrigger?: string) => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: videoFrame,
          endTrigger,
          start,
          end,
          scrub: true,
          pin: videoFrame,
          invalidateOnRefresh: true,
        },
      });

      if (video.readyState >= 1) {
        setupVideo(tl);
      } else {
        video.addEventListener("loadedmetadata", () => setupVideo(tl), {
          once: true,
        });
      }

      return () => tl.kill();
    };

    mm.add("(max-width: 767px)", () => {
      ScrollTrigger.normalizeScroll({
        momentum: (self: Observer) =>
          Math.min(2, Math.abs(self.velocityY) / 2000),
      });

      const cleanupVideoScrub = addVideoScrub(
        "top 50%",
        "top bottom",
        "#about",
      );

      return () => {
        cleanupVideoScrub();
        ScrollTrigger.normalizeScroll(false);
      };
    });

    mm.add("(min-width: 768px)", () =>
      addVideoScrub("center 60%", "bottom top"),
    );

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <>
      <section id="hero" className="noisy">
        <h1 className="title">MOJITO</h1>
        <img
          src="/images/hero-left-leaf.png"
          alt="left-leaf"
          className="left-leaf"
        />
        <img
          src="/images/hero-right-leaf.png"
          alt="right-leaf"
          className="right-leaf"
        />

        <div className="body">
          <div className="content">
            <div className="space-y-5 hidden md:block">
              <p>Cool. Crisp. Classic.</p>
              <p className="subtitle">
                Sip the Spirit <br /> of Summer
              </p>
            </div>

            <div className="view-cocktails">
              <p className="subtitle">
                Every cocktail on our menu is a blend of premium ingredients,
                creative flair, and timeless recipes — designed to delight your
                senses.
              </p>
              <ScrollLink href="#cocktails">View cocktails</ScrollLink>
            </div>
          </div>
        </div>
      </section>
      <div className="video" ref={videoFrameRef}>
        <video
          ref={videoRef}
          muted
          autoPlay
          playsInline
          preload="auto"
          src="/videos/outputcm.mp4"
        />
      </div>
    </>
  );
};

export default Hero;
