import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

const PLACEHOLDER_SITE = 'https://YOUR-USERNAME.github.io/YOUR-REPO/'

// Điền địa chỉ web, link mời Discord và mã Google vào index.html, rồi tạo sitemap.xml + robots.txt.
function seoPlugin() {
  let env = {}
  let isSsr = false
  const siteUrl = () => {
    const raw = env.VITE_SITE_URL || PLACEHOLDER_SITE
    return raw.endsWith('/') ? raw : raw + '/'
  }
  return {
    name: 'seo-plugin',
    configResolved(config) {
      env = loadEnv(config.mode, process.cwd(), 'VITE_')
      isSsr = Boolean(config.build.ssr)
    },
    buildStart() {
      if (isSsr) return
      if (!env.VITE_SITE_URL) {
        this.warn('Chưa đặt VITE_SITE_URL: canonical, sitemap và ảnh chia sẻ đang dùng địa chỉ giữ chỗ. Hãy đặt trước khi deploy.')
      }
      if (!env.VITE_DISCORD_INVITE) {
        this.warn('Chưa đặt VITE_DISCORD_INVITE: nút "Tham gia" chưa trỏ tới link mời Discord thật.')
      }
    },
    transformIndexHtml(html) {
      const gsc = env.VITE_GSC_TOKEN
        ? `<meta name="google-site-verification" content="${env.VITE_GSC_TOKEN}" />`
        : ''
      return html
        .replaceAll('{{SITE_URL}}', siteUrl())
        .replaceAll('{{GSC_META}}', gsc)
    },
    generateBundle() {
      if (isSsr) return
      const url = siteUrl()
      const today = new Date().toISOString().slice(0, 10)
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${url}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>1.0</priority>\n  </url>\n</urlset>\n`,
      })
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${url}sitemap.xml\n`,
      })
    },
  }
}

// base './' để chạy được cả ở https://<user>.github.io/ lẫn https://<user>.github.io/<repo>/
export default defineConfig({
  base: './',
  plugins: [react(), seoPlugin()],
})
