(() => {
  if (window.demoInstalled) return
  window.demoInstalled = true
  const originals = new WeakMap()
  let active = localStorage.getItem('chimbinha') !== 'off'

  function render() {
    const button = document.querySelector('#compare #theme')
    if (!button) return
    document.documentElement.classList.toggle('chimbinha', active)
    const label = active ? 'Tirar Chimbinha' : 'Colocar Chimbinha'
    if (button.textContent !== label) button.textContent = label

    document.querySelectorAll('img.aspect-square').forEach((img, index) => {
      if (active && !originals.has(img)) {
        originals.set(img, ['src', 'srcset', 'alt'].map(name => [name, img.getAttribute(name)]))
        img.removeAttribute('srcset')
        img.src = '/' + index % 2 + '.jpg'
        img.alt = 'Chimbinha'
      } else if (!active && originals.has(img)) {
        for (const [name, value] of originals.get(img)) {
          if (value === null) img.removeAttribute(name)
          else img.setAttribute(name, value)
        }
        originals.delete(img)
      }
    })
  }

  document.addEventListener('click', event => {
    if (!event.target.closest('#compare #theme')) return
    active = !active
    localStorage.setItem('chimbinha', active ? 'on' : 'off')
    render()
  })
  document.addEventListener("turbo:before-cache", () => {
    const saved = active
    active = false
    render()
    active = saved
  })
  // A loja usa Turbo para atualizar trechos da página.
  new MutationObserver(render).observe(document.documentElement, {childList: true, subtree: true})
  render()
})()
