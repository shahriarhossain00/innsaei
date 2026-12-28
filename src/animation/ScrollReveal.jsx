"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";

const selector = [
  "main :is(h1, h2, h3, p, article, figure, blockquote, button, a)",
  "main section ul > li",
  "main div:has(> video)",
  "footer :is(p, nav, li, a)",
  "[data-reveal]",
].join(", ");

const revealTypes = [
  { match: "[data-reveal-delay]", duration: 1000, distance: "60px" },
  { match: "footer [data-reveal]", duration: 2200, distance: "35%" },
  { match: "div:has(> video)", duration: 1900, distance: "40px" },
  { match: "article, figure, li", duration: 1800, distance: "60px" },
  { match: "h1, h2, h3", duration: 1600, distance: "40px" },
  { match: "*", duration: 1500, distance: "40px" },
];

function shouldReveal(element) {
  if (element.closest("header, dialog, [data-no-animation]")) return false;

  if (element.dataset.revealDelay) return true;

  if (element.getBoundingClientRect().top < window.innerHeight) return false;

  return (
    element.hasAttribute("data-reveal-content") ||
    !element.parentElement?.closest(selector)
  );
}

function createAnimation(element) {
  const { duration, distance } = revealTypes.find(({ match }) =>
    element.matches(match),
  );

  const animation = element.animate(
    [
      { opacity: 0, transform: `translateY(${distance})` },
      { opacity: 1, transform: "none" },
    ],
    {
      duration,
      easing: "cubic-bezier(0.25, 0.7, 0.3, 1)",
      fill: "backwards",
    },
  );

  animation.pause();

  return animation;
}

function sortByPosition(first, second) {
  const a = first.boundingClientRect;
  const b = second.boundingClientRect;

  return Math.abs(a.top - b.top) < 40 ? a.left - b.left : a.top - b.top;
}

async function waitForImage(element) {
  const image = element.querySelector("img");

  if (!image || image.complete) return;

  await new Promise((resolve) => {
    image.addEventListener("load", resolve, { once: true });
    image.addEventListener("error", resolve, { once: true });
    setTimeout(resolve, 3000);
  });
}

export default function ScrollReveal() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (reducedMotion.matches) return;

    const animations = new Map();

    function revealEntries(entries, observer) {
      entries
        .filter(
          ({ isIntersecting, intersectionRatio }) =>
            isIntersecting && intersectionRatio >= observer.thresholds[0],
        )
        .sort(sortByPosition)
        .forEach(async ({ target }, index) => {
          const animation = animations.get(target);

          observer.unobserve(target);

          if (!animation) return;

          const delay = Number(
            target.dataset.revealDelay ?? Math.min(index * 180, 720),
          );

          animation.effect.updateTiming({ delay });

          await waitForImage(target);

          if (animations.get(target) === animation) animation.play();
        });
    }

    const observers = {
      main: new IntersectionObserver(revealEntries, {
        rootMargin: "0px 0px -10% 0px",
      }),
      product: new IntersectionObserver(revealEntries, { threshold: 0.65 }),
      footer: new IntersectionObserver(revealEntries),
    };

    [...document.querySelectorAll(selector)]
      .filter(shouldReveal)
      .forEach((element) => {
        const animation = createAnimation(element);

        animation.onfinish = () => animations.delete(element);
        animations.set(element, animation);

        const type = element.closest("footer")
          ? "footer"
          : element.matches(".product-card, [data-reveal-delay]")
            ? "product"
            : "main";

        observers[type].observe(element);
      });

    function showFocused({ target }) {
      animations.forEach((animation, element) => {
        if (!element.contains(target)) return;

        animation.cancel();
        animations.delete(element);
      });
    }

    function stop() {
      Object.values(observers).forEach((observer) => observer.disconnect());
      animations.forEach((animation) => animation.cancel());
      animations.clear();
    }

    document.addEventListener("focusin", showFocused);
    reducedMotion.addEventListener("change", stop);

    return () => {
      stop();
      document.removeEventListener("focusin", showFocused);
      reducedMotion.removeEventListener("change", stop);
    };
  }, [pathname]);

  return null;
}
