import snapshot from './snapshot.html'
import panel from './templates/panel.html'

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    if (!['GET', 'HEAD'].includes(request.method)) return new Response(null, { status: 405 })
    if (!['/', new URL(env.ORIGIN).pathname].includes(url.pathname)) {
      return new Response(null, { status: 404 })
    }

    // Uma cópia local opcional mantém a apresentação disponível se a origem demorar.
    let page
    try {
      page = await fetch(env.ORIGIN, {
        cf: { cacheTtl: 120, cacheEverything: true },
        signal: AbortSignal.timeout(4000)
      })
    } catch {
      page = null
    }
    const offline = !page?.ok
    if (offline && snapshot.trim()) page = new Response(snapshot)
    if (!page?.ok) return new Response('Vitrine indisponível', { status: 502 })


    const demo = !url.searchParams.has('original')
    const controls = panel
      .replace('{{status}}', offline ? ' · Cópia local' : '')
      .replace('{{url}}', demo ? '/?original' : '/')
      .replace('{{label}}', demo ? 'Ver original' : 'Ativar Chimbinha')

    // Desativa compras e scripts da página de origem.
    const html = new HTMLRewriter()
      .on('script,noscript,iframe,base,meta[http-equiv],input[type=hidden],link[rel=preload],link[rel=modulepreload]', {
        element(el) { el.remove() }
      })
      .on('a', { element(el) { el.removeAttribute('href') } })

    // Injeta os estilos e o painel com seu JavaScript.
    html.on('head', {
      element(el) {
        el.append('<link rel="stylesheet" href="/panel.css">', { html: true })
        if (demo) el.append('<link rel="stylesheet" href="/custom.css">', { html: true })
      }
    }).on('body', {
      element(el) {
        el.setAttribute('data-theme', demo ? 'demo' : 'original')
        el.prepend(controls, { html: true })
      }
    })

    // Alterna as fotos quadradas antes de entregar o HTML.
    let index = 0
    if (demo) html.on('img.aspect-square', {
      element(el) {
        el.setAttribute('src', '/' + (index++ % 2) + '.jpg')
        el.removeAttribute('srcset')
        el.setAttribute('alt', 'Chimbinha • demonstração')
      }
    })

    const headers = {
      'Content-Type': 'text/html; charset=utf-8',
      'X-Robots-Tag': 'noindex, nofollow',
      'Referrer-Policy': 'no-referrer',
      'Content-Security-Policy': "default-src 'none'; script-src 'self'; style-src https: 'unsafe-inline'; font-src https: data:; img-src https: data:; form-action 'none'; base-uri 'none'; frame-ancestors 'none'"
    }
    return html.transform(new Response(page.body, { headers }))
  }
}
