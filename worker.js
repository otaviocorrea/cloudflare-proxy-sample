export default {
 async fetch(req,env) {
  const url=new URL(req.url)
  if(!['GET','HEAD'].includes(req.method)) return new Response(null,{status:405})
  if(url.pathname!=='/' && url.pathname!==new URL(env.ORIGIN).pathname) return new Response(null,{status:404})
  const demo=!url.searchParams.has('original')
  const page=await fetch(env.ORIGIN,{cf:{cacheTtl:120,cacheEverything:true}})
  if(!page.ok) return new Response('Vitrine indisponível',{status:502})
  const headers={
   'Content-Type':'text/html; charset=utf-8',
   'X-Robots-Tag':'noindex, nofollow',
   'Referrer-Policy':'no-referrer',
   'Content-Security-Policy':"default-src 'none'; style-src https: 'unsafe-inline'; font-src https: data:; img-src https: data:; form-action 'none'; base-uri 'none'; frame-ancestors 'none'"
  }
  let i=0
  const html=new HTMLRewriter()
   .on('script,noscript,iframe,base,meta[http-equiv],input[type=hidden],link[rel=preload],link[rel=modulepreload]',{element(e){e.remove()}})
   .on('a',{element(e){e.removeAttribute('href')}})
   .on('head',{element(e){e.append(`<style>
   body{padding-bottom:100px!important}
   body :is(button,input,select,a){pointer-events:none!important}
   #compare{position:fixed;bottom:16px;left:50%;transform:translateX(-50%);width:max-content;max-width:95vw;background:#201633;color:white;padding:12px 18px;border-radius:20px;box-shadow:0 6px 28px #13012544;z-index:2147483647;font:14px/1.5 system-ui;text-align:center}
   #compare a{color:#cfff65!important;pointer-events:auto!important;text-decoration:underline}
   #compare small{display:block;font-size:11px}
   ${demo?`body,main{background:#f3eeff!important}
   [data-testid=product-card]{background:white;border-radius:20px;padding:10px;box-shadow:0 6px 22px #48289120;border:1px solid #dfd1ff}
   img.aspect-square{border-radius:14px;object-fit:cover;object-position:50% 20%}
   [data-testid=product-card] a{color:#5826ac!important}`:''}
   </style>`,{html:true})}})
   .on('img.aspect-square',{element(e){if(demo){
    e.setAttribute('src','/'+(i++%2)+'.jpg')
    e.removeAttribute('srcset')
    e.setAttribute('alt','Chimbinha • demonstração')
   }}})
   .on('body',{element(e){e.prepend(`<aside id="compare">Demo sem compras · <a href="${demo?'/?original':'/'}">${demo?'Ver original':'Ativar Chimbinha'}</a>
   <small>Fotos com recorte · <a href="https://commons.wikimedia.org/wiki/File:Chimbinha_(2009).jpg">imprensalauro decom / Truu</a> <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a> · <a href="https://commons.wikimedia.org/wiki/File:Chimbinha_(Banda_Calypso).jpg">Américo Nunes</a> <a href="https://creativecommons.org/licenses/by-sa/2.0/">CC BY-SA 2.0</a></small></aside>`,{html:true})}})
  return html.transform(new Response(page.body,{headers}))
 }
}
