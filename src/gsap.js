import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin"

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin)

export function gsapAnimations() {
  const sections = gsap.utils.toArray(".fade-in-section")

  sections.forEach((section) => {
    gsap.from(section, {
      y: 50,
      opacity: 0,
      duration: 0.8,
      ease: "power2.out",
      scrollTrigger: {
        trigger: section,
        start: "top 80%",
        toggleActions: "play none none reverse",
      },

    })
  });

  if (document.querySelector("#infos")) {
    const informations = gsap.timeline({
      defaults: {
        duration: 0.8, ease: "power2.out", scale: 0.8, autoAlpha: 0
      },
      scrollTrigger: {
        trigger: "#infos",
        start: "top 50%",
        toggleActions: "play none none reverse"
      },
    })
    informations.from("#carte-1", {})
    informations.from("#carte-2", {}, "-=0.6")
    informations.from("#carte-3", {}, "-=0.6")
    informations.from("#carte-4", {}, "-=0.6")
  }

  if (document.querySelector("#galerie")) {
    const galerie = gsap.timeline({
      defaults: {
        duration: 0.8, ease: "power2.out", scale: 0.8, autoAlpha: 0
      },
      scrollTrigger: {
        trigger: "#galerie",
        start: "top 50%",
        toggleActions: "play none none reverse"
      },
    })
    galerie.from("#image-1", {})
    galerie.from("#image-2", {}, "-=0.6")
    galerie.from("#image-3", {}, "-=0.6")
    galerie.from("#image-4", {}, "-=0.6")
    galerie.from("#image-5", {}, "-=0.6")
    galerie.from("#image-6", {}, "-=0.6")
  }

  if (document.querySelector(".titre")) {
    const txt = SplitText.create(".titre", { type: "chars" })

    gsap.from(txt.chars, {
      y: -50,
      opacity: 0,
      duration: 0.8,
      ease: "back.out(2)",
      stagger: 0.05
    })
  }

  if (document.querySelector("#timeline-1")) {
  gsap.fromTo(
  "#ligne-1",
  {
    drawSVG: "0%",
  },
  {
    drawSVG: "100%",
    ease: "none",
    scrollTrigger: {
      trigger: "#timeline-1",
      start: "top 40%",
      end: "bottom 60%",
      scrub: 1,
    },
  },
);
  }

  if (document.querySelector("#timeline-2")) {
gsap.fromTo(
  "#ligne-2",
  {
    drawSVG: "0%",
  },
  {
    drawSVG: "100%",
    ease: "none",
    scrollTrigger: {
      trigger: "#timeline-2",
      start: "top 40%",
      end: "bottom 60%",
      scrub: 1,
    },
  },
);
  }
}