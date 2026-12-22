import { rememberOpenDetails } from "./remember-open"

const input = document.querySelector<HTMLInputElement>("#search")
const groups = document.querySelectorAll<HTMLElement>("[data-post-group]")
const more = document.querySelector<HTMLDetailsElement>("[data-more]")

// The page ships every post, so searching is a matter of hiding the ones
// that don't match — no request, no re-render.
const applyFilter = (term: string) => {
  const query = term.trim().toLowerCase()

  groups.forEach((group) => {
    let matches = 0

    group.querySelectorAll<HTMLElement>("[data-post]").forEach((item) => {
      const matched = (item.dataset.post ?? "").includes(query)
      item.hidden = !matched
      if (matched) matches += 1
    })

    // A year with nothing left in it drops out entirely, the way the
    // server-rendered version used to skip empty groups.
    group.hidden = matches === 0

    // Older years start collapsed, so open every year with a match while
    // searching and go back to only the latest one when the search clears.
    const details = group.querySelector<HTMLDetailsElement>("details")
    if (details) {
      details.open = query
        ? matches > 0
        : details.hasAttribute("data-default-open")
    }
  })
}

const syncUrl = (term: string) => {
  const url = new URL(window.location.href)

  if (term) {
    url.searchParams.set("q", term)
  } else {
    url.searchParams.delete("q")
  }

  window.history.replaceState(window.history.state, "", url)
}

// Nothing renders the search term server-side anymore, so a shared ?q= link
// is applied here on load instead.
const initialTerm = new URL(window.location.href).searchParams.get("q") ?? ""

if (input) {
  input.value = initialTerm
  input.addEventListener("input", () => {
    applyFilter(input.value)
    syncUrl(input.value)
  })
}

// Arriving with a search term expands the other things worth reading too,
// same as the server-rendered version did.
if (more && initialTerm) {
  more.open = true
}

applyFilter(initialTerm)

rememberOpenDetails("details[data-more], [data-post-group] details")
