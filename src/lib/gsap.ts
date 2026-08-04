import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Images loading after ScrollTrigger's initial layout pass can shift page
// height without firing a resize event, throwing off trigger positions.
window.addEventListener('load', () => ScrollTrigger.refresh())

export { gsap, ScrollTrigger }
