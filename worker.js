import panel from './templates/panel.html'

export default {
  async fetch(request, env) {
    const local = new URL(request.url)
    const shop = new URL(env.ORIGIN)
    const target = new URL(shop)
    target.pathname = local.pathname === '/' ? shop.pathname : local.pathname
    target.search = local.search

    // Apenas a loja configurada recebe os pedidos. Nunca siga redirects no servidor.
    const headers = new Headers(request.headers)
    headers.delete('host')
    headers.delete('authorization')
    headers.delete('x-forwarded-host')
    const origin = headers.get('origin')
    if (origin === local.origin) headers.set('origin', shop.origin)
    else if (!['GET', 'HEAD'].includes(request.method)) return new Response(null, {status: 403})
    const referer = headers.get('referer')
    if (referer?.startsWith(local.origin + '/')) headers.set('referer', shop.origin + referer.slice(local.origin.length))

    // Só repasse cookies emitidos pelo proxy para esta loja.
    const cookies = (headers.get('cookie') || '').split(/; */)
      .filter(item => item.startsWith('__Host-demo-'))
      .map(item => item.slice('__Host-demo-'.length))
    headers.delete('cookie')
    if (cookies.length) headers.set('cookie', cookies.join('; '))

    const upstream = await fetch(target, {
      method: request.method, headers, body: request.body,
      redirect: 'manual', cache: 'no-store'
    })
    const response = new Response(upstream.body, upstream)
    const out = response.headers
    out.set('Cache-Control', 'private, no-store')
    out.set('X-Robots-Tag', 'noindex, nofollow')
    out.delete('set-cookie')
    for (const cookie of upstream.headers.getAll('Set-Cookie')) {
      const scoped = cookie.replace(/;\s*Domain=[^;]*/ig, '')
      if (/;\s*Path=\/(?:;|$)/i.test(scoped) && /;\s*Secure(?:;|$)/i.test(scoped)) {
        out.append('Set-Cookie', '__Host-demo-' + scoped)
      }
    }

    function rewrite(value) {
      const url = new URL(value, target)
      return url.origin === shop.origin ? local.origin + url.pathname + url.search + url.hash : value
    }
    for (const key of ['Location', 'Turbo-Location']) {
      if (out.has(key)) out.set(key, rewrite(out.get(key)))
    }
    if (!out.get('Content-Type')?.startsWith('text/html') || !response.body) return response

    const html = new HTMLRewriter()
    for (const attr of ['href', 'action', 'src']) {
      html.on('[' + attr + ']', {
        element(el) {
          const value = el.getAttribute(attr)
          if (value && !value.startsWith('#')) {
            try { el.setAttribute(attr, rewrite(value)) } catch { /* URL inválida */ }
          }
        }
      })
    }
    return html.on('head', {
      element(el) {
        el.append('<link rel="stylesheet" href="/custom.css"><script defer src="/custom.js"></script>', {html:true})
      }
    }).on('body', {
      element(el) { el.append(panel, {html:true}) }
    }).transform(response)
  }
}
