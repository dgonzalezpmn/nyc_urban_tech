// Landing page behavior: NYC clock and featured-project search.

function startClock(el) {
  const format = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  })
  const tick = () => { el.textContent = `NYC ${format.format(new Date())}` }
  tick()
  return setInterval(tick, 15000)
}

function setupDirectory(root) {
  const cards = [...root.querySelectorAll("[data-cards] .card")]
  const clearButton = root.querySelector("[data-clear]")
  const empty = root.querySelector("[data-empty]")
  const form = root.querySelector("[data-search]")
  const input = root.querySelector("[data-search-input]")
  const state = { query: "" }

  const matches = (card) => {
    if (!state.query) return true
    const haystack = `${card.textContent} ${card.dataset.tags}`.toLowerCase()
    return state.query.split(/\s+/).every((term) => haystack.includes(term))
  }

  const render = () => {
    let visible = 0
    cards.forEach((card, i) => {
      const show = matches(card)
      const wasHidden = card.hidden
      card.hidden = !show
      if (show) {
        visible++
        if (wasHidden) {
          card.style.animationDelay = `${i * 40}ms`
          card.classList.remove("is-entering")
          void card.offsetWidth
          card.classList.add("is-entering")
        }
      }
    })
    empty.hidden = visible > 0
    clearButton.hidden = !state.query
  }

  clearButton.addEventListener("click", () => {
    state.query = ""
    input.value = ""
    render()
  })

  input.addEventListener("input", () => {
    state.query = input.value.trim().toLowerCase()
    render()
  })

  form.addEventListener("submit", (event) => {
    event.preventDefault()
    state.query = input.value.trim().toLowerCase()
    render()
    root.querySelector("#featured").scrollIntoView({ behavior: "smooth", block: "start" })
  })

  render()
}

let clockTimer

document.addEventListener("turbo:load", () => {
  clearInterval(clockTimer)
  const root = document.querySelector(".landing")
  if (!root) return

  const clock = root.querySelector("[data-clock]")
  if (clock) clockTimer = startClock(clock)
  setupDirectory(root)
})
