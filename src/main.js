import './style.css'
import "./galerie.js"
import "./contact.js"
import { gsapAnimations } from './gsap.js'

const interrupteur = document.querySelector("#theme")
const audio = document.querySelector("#audio")

const btnAudio = document.querySelector("#btn-audio")

audio.volume = 0.4

btnAudio.addEventListener("click", () => {
    if (audio.paused) {
        audio.play()
    } else {
        audio.pause()
    }
})

if (localStorage.getItem("theme") === "black") {
    interrupteur.checked = true
}

interrupteur.addEventListener("change", () => {
    if (interrupteur.checked) {
        localStorage.setItem("theme", "black")
    } else {
        localStorage.setItem("theme", "nord")
    }
})

gsapAnimations()
