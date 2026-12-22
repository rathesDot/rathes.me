// Remembers which of a page's <details> are open in its history entry, so
// coming back to a list (via a "← Section" back link or the browser's back
// button) reopens them even when the browser reloads the page instead of
// restoring it from its cache. Call it after the page has set its default
// open state.
export const rememberOpenDetails = (selector: string) => {
  const details = [...document.querySelectorAll<HTMLDetailsElement>(selector)]

  const saved: unknown = window.history.state?.openDetails
  if (Array.isArray(saved) && saved.length === details.length) {
    details.forEach((item, index) => {
      item.open = saved[index] === true
    })
  }

  details.forEach((item) => {
    item.addEventListener("toggle", () => {
      window.history.replaceState(
        { ...window.history.state, openDetails: details.map((d) => d.open) },
        ""
      )
    })
  })
}
