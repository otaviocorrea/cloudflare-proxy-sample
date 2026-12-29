// Compare o CSS sem recarregar a página nem trocar as fotos.
const button = document.querySelector('#compare #theme')
const page = document.body

if (page.dataset.theme === 'demo') {
  button.hidden = false
  button.addEventListener('click', () => {
    const active = page.dataset.theme === 'demo'
    page.dataset.theme = active ? 'paused' : 'demo'
    button.textContent = active ? 'Aplicar CSS' : 'Pausar CSS'
  })
}
