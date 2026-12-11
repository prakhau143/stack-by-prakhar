/**
 * Shared wiring for <AFlip> — click / Enter / Space toggles that one jersey only.
 * (Buttons already fire `click` for Enter and Space, so keyboard support is native.)
 */
export function bindFlips(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('.js-flip').forEach((el) => {
    if (el.dataset.flipBound) return
    el.dataset.flipBound = '1'
    el.addEventListener('click', () => {
      const on = !el.classList.contains('is-flipped')
      el.classList.toggle('is-flipped', on)
      el.setAttribute('aria-pressed', String(on))
    })
  })
}
