import { writeFileSync } from 'node:fs'

// A integração fornece o nome. Domínio e ORIGIN ficam na Cloudflare.
const name = process.env.WORKER_NAME || process.env.CLOUDFLARE_WORKER_NAME
if (!name) throw new Error('Defina WORKER_NAME nas variáveis de build.')
writeFileSync('wrangler.jsonc', JSON.stringify({
  name,
  main: 'worker.js',
  compatibility_date: '2026-12-01',
  keep_vars: true,
  workers_dev: true,
  preview_urls: false,
  assets: { directory: './public' }
}, null, 2), { flag: 'wx' })
