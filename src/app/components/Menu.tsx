"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { allCocktails } from "@/constants";

const Menu = () => {
  const menuRef = useRef<HTMLElement | null>(null);
  const slideDirectionRef = useRef(1);
  const [currentIndex, setCurrentIndex] = useState(0);

  useGSAP(
    () => {
      const direction = slideDirectionRef.current;

      const tl = gsap.timeline({
        defaults: {
          ease: "power3.inOut",
        },
      });

      tl.fromTo(".cocktail-title", { opacity: 0 }, { opacity: 1 })
        .fromTo(
          ".cocktail img",
          {
            opacity: 0,
            xPercent: direction * 18,
            rotate: direction * 4,
            scale: 0.92,
          },
          { opacity: 1, xPercent: 0, rotate: 0, scale: 1, duration: 0.8 },
          0,
        )
        .fromTo(
          ".cocktail-title",
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.7,
            ease: "expo.out",
          },
          0.12,
        )
        .fromTo(
          ".details h2, .details p",
          { yPercent: 80, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.08,
            ease: "expo.out",
          },
          0.18,
        )
        .fromTo(
          ".cocktail-tabs button[aria-current='true']",
          {
            y: 8,
            opacity: 0.6,
          },
          { y: 0, opacity: 1, duration: 0.35 },
          0,
        );
    },
    { scope: menuRef, dependencies: [currentIndex], revertOnUpdate: true },
  );

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: "#menu",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      tl.fromTo(
        "#m-left-leaf",
        { yPercent: -10, xPercent: -8 },
        { yPercent: 15, xPercent: 0, ease: "none" },
        0,
      ).fromTo(
        "#m-right-leaf",
        { yPercent: -15, xPercent: 8 },
        { yPercent: 10, xPercent: 0, ease: "none" },
        0,
      );
    },
    { scope: menuRef },
  );

  const totalCocktails = allCocktails.length;

  const goToSlide = (index: number, direction?: number) => {
    const newIndex = (index + totalCocktails) % totalCocktails;

    if (newIndex === currentIndex) return;

    slideDirectionRef.current = direction ?? (newIndex > currentIndex ? 1 : -1);

    setCurrentIndex(newIndex);
  };

  const getCocktailAt = (indexOffset: number) => {
    return allCocktails[
      (currentIndex + indexOffset + totalCocktails) % totalCocktails
    ];
  };

  const currentCocktail = getCocktailAt(0);
  const prevCocktail = getCocktailAt(-1);
  const nextCocktail = getCocktailAt(1);

  return (
    <section id="menu" ref={menuRef} aria-labelledby="menu-heading">
      <img
        src="/images/slider-left-leaf.png"
        alt="left-leaf"
        id="m-left-leaf"
      />
      <img
        src="/images/slider-right-leaf.png"
        alt="right-leaf"
        id="m-right-leaf"
      />

      <h2 id="menu-heading" className="sr-only">
        Cocktail Menu
      </h2>

      <nav className="cocktail-tabs" aria-label="Cocktail Navigation">
        {allCocktails.map((cocktail, index) => {
          const isActive = index === currentIndex;

          return (
            <button
              type="button"
              key={cocktail.id}
              className={`
				${isActive ? "text-white border-white" : "text-white/50 border-white/50"}
			 `}
              aria-current={isActive ? "true" : undefined}
              onClick={() => goToSlide(index)}
            >
              {cocktail.name}
            </button>
          );
        })}
      </nav>

      <div className="content ">
        <div className="arrows">
          <button
            type="button"
            className="text-left"
            aria-label={`Previous cocktail: ${prevCocktail.name}`}
            onClick={() => goToSlide(currentIndex - 1, -1)}
          >
            <span>{prevCocktail.name}</span>
            <img
              src="/images/right-arrow.png"
              alt="right-arrow"
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            className="text-left"
            aria-label={`Next cocktail: ${nextCocktail.name}`}
            onClick={() => goToSlide(currentIndex + 1, 1)}
          >
            <span>{nextCocktail.name}</span>
            <img
              src="/images/left-arrow.png"
              alt="left-arrow"
              aria-hidden="true"
            />
          </button>
        </div>

        <div className="cocktail">
          <img
            src={currentCocktail.image}
            className="object-contain"
            alt={currentCocktail.name}
          />
        </div>

        <div className="recipe">
          <div className="info">
            <p>Recipe for:</p>
            <p id="title" className="cocktail-title">
              {currentCocktail.name}
            </p>
          </div>

          <div className="details">
            <h2>{currentCocktail.title}</h2>
            <p>{currentCocktail.description}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Menu;
