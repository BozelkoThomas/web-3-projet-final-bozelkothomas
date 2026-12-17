import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function gsapAnimations() {

  var trajet = gsap.timeline({
    defaults: {
      ease: "power1.inOut"
    },
    scrollTrigger: {
      trigger: "#ligne",
      start: "top top",
      end: "+=3000",
      pin: true,
      scrub: 1,
      snap: "labelsDirectional"
    },
  })
  trajet.addLabel("Montmorency")
  trajet.to("#train", {yPercent: 25, duration: 25})
  trajet.addLabel("Concorde")
  trajet.to("#train", {yPercent: 45, duration: 20})
  trajet.addLabel("Cartier")
  trajet.to("#train", {yPercent: 80, duration: 35})
  trajet.addLabel("Henri-Bourassa")
  trajet.to("#train", {yPercent: 100, duration: 20})
  trajet.addLabel("Sauvé")
}
