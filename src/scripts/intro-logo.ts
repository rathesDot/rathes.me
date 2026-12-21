export {}

// On the home page the large intro logo hands off to the small nav logo: it
// fades out as it scrolls up towards the nav, and once it reaches the nav the
// nav logo appears in its place. At the top of the page only the intro logo
// shows.
const introLogo = document.querySelector<HTMLElement>("[data-intro-logo]")
const navLogo = document.querySelector<HTMLElement>("[data-nav-logo]")

if (introLogo && navLogo) {
  // The scroll distance at which the intro logo's top meets the nav logo's.
  // The nav is sticky, so its logo keeps the same place in the viewport.
  let distance = 1

  const measure = () => {
    const intro = introLogo.getBoundingClientRect().top + window.scrollY
    const nav = navLogo.getBoundingClientRect().top
    distance = Math.max(1, intro - nav)
  }

  const update = () => {
    const progress = Math.min(1, Math.max(0, window.scrollY / distance))
    introLogo.style.opacity = String(1 - progress)
    navLogo.toggleAttribute("data-shown", progress >= 1)
  }

  measure()
  update()
  window.addEventListener("scroll", update, { passive: true })
  window.addEventListener("resize", () => {
    measure()
    update()
  })
}
