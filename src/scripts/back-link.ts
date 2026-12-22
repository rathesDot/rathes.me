export {}

// Static builds use the "file" format, so paths can end in .html.
const normalise = (path: string) => path.replace(/(\.html|\/)$/, "")

document
  .querySelectorAll<HTMLAnchorElement>("[data-back-link]")
  .forEach((link) => {
    link.addEventListener("click", (event) => {
      // Leave new-tab and other modified clicks to the browser.
      if (
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return
      }

      if (!document.referrer || window.history.length < 2) return

      const from = new URL(document.referrer)
      const target = new URL(link.href)

      if (
        from.origin === window.location.origin &&
        normalise(from.pathname) === normalise(target.pathname)
      ) {
        event.preventDefault()
        window.history.back()
      }
    })
  })
