"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";

export default function ScrollReveal() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (reducedMotion.matches || !("IntersectionObserver" in window)) {
      return;
    }

    const animations = new Map();

    const selector = [
      "main h1",
      "main h2",
      "main h3",
      "main p",
      "main article",
      "main figure",
      "main blockquote",
      "main button",
      "main a",
      "main section ul > li",
      "main div:has(> video)",
      "footer p",
      "footer nav",
      "footer li",
      "footer a",
      "[data-reveal]",
    ].join(", ");

    const elements = Array.from(document.querySelectorAll(selector)).filter(
      (element) => {
        if (element.closest("header")) return false;

        if (element.closest("[data-no-animation]")) {
          return false;
        }

        if (
          element.parentElement?.closest(selector) &&
          !element.hasAttribute("data-reveal-content")
        ) {
          return false;
        }

        return true;
      },
    );

    function playWhenReady(element, animation) {
      const image = element.querySelector("img");

      const play = () => {
        if (animations.get(element) === animation) animation.play();
      };

      if (!image || image.complete) {
        play();
        return;
      }

      const timer = setTimeout(play, 3000);

      const handleReady = () => {
        clearTimeout(timer);
        play();
      };

      image.addEventListener("load", handleReady, { once: true });
      image.addEventListener("error", handleReady, { once: true });
    }

    function handleEntries(entries, observer) {
      const visibleEntries = entries
        .filter((entry) => {
          if (!entry.isIntersecting) return false;

          if (entry.target.matches(".product-card")) {
            return entry.intersectionRatio >= 0.65;
          }

          return true;
        })
        .sort((a, b) => {
          const difference =
            a.boundingClientRect.top - b.boundingClientRect.top;

          if (Math.abs(difference) < 40) {
            return a.boundingClientRect.left - b.boundingClientRect.left;
          }

          return difference;
        });

      visibleEntries.forEach((entry, index) => {
        const element = entry.target;
        const animation = animations.get(element);

        if (!animation) return;

        observer.unobserve(element);

        animation.effect.updateTiming({
          delay: Math.min(index * 180, 720),
        });

        playWhenReady(element, animation);
      });
    }

    const mainObserver = new IntersectionObserver(handleEntries, {
      rootMargin: "0px 0px -10% 0px",
    });

    const productObserver = new IntersectionObserver(handleEntries, {
      threshold: 0.65,
    });

    const footerObserver = new IntersectionObserver(handleEntries);

    const getObserver = (element) => {
      if (element.closest("footer")) return footerObserver;

      if (element.matches(".product-card")) return productObserver;

      return mainObserver;
    };

    const positions = elements.map((element) => ({
      element,
      rect: element.getBoundingClientRect(),
    }));

    positions.forEach(({ element, rect }) => {
      if (rect.bottom <= 0) return;

      if (rect.top < window.innerHeight) return;

      const isCard = element.matches("article, figure, li");
      const isHeading = element.matches("h1, h2, h3");
      const isVideo = element.matches("div:has(> video)");
      const isFooterArtwork = element.matches("footer [data-reveal]");

      const duration = isFooterArtwork
        ? 2200
        : isVideo
          ? 1900
          : isCard
            ? 1800
            : isHeading
              ? 1600
              : 1500;

      const distance = isFooterArtwork ? "35%" : isCard ? "60px" : "40px";

      const animation = element.animate(
        [
          {
            opacity: 0,
            transform: `translate3d(0, ${distance}, 0)`,
          },
          {
            opacity: 1,
            transform: "translate3d(0, 0, 0)",
          },
        ],
        {
          duration,
          easing: "cubic-bezier(0.25, 0.7, 0.3, 1)",
          fill: "backwards",
        },
      );

      animation.pause();
      animation.currentTime = 0;

      animations.set(element, animation);

      animation.onfinish = () => {
        animations.delete(element);
      };

      getObserver(element).observe(element);
    });

    function handleFocus(event) {
      animations.forEach((animation, element) => {
        if (element.contains(event.target)) {
          getObserver(element).unobserve(element);
          animation.cancel();
          animations.delete(element);
        }
      });
    }

    function handleMotionChange(event) {
      if (!event.matches) return;

      mainOmainObserver.disconnect();
      footerObserver.disconnect();
      productObserver.disconnect();

      animations.forEach((animation) => {
        animation.cancel();
      });

      animations.clear();
    }

    document.addEventListener("focusin", handleFocus);

    reducedMotion.addEventListener("change", handleMotionChange);

    return () => {
      mainObserver.disconnect();
      footerObserver.disconnect();

      animations.forEach((animation) => {
        animation.cancel();
      });

      animations.clear();

      document.removeEventListener("focusin", handleFocus);

      reducedMotion.removeEventListener("change", handleMotionChange);
    };
  }, [pathname]);

  return null;
}
