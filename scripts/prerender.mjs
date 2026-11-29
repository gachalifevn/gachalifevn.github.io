// Chạy sau khi build: render React thành HTML thật rồi nhét vào dist/index.html
// để Google (và trình duyệt) thấy nội dung ngay, không cần chờ JavaScript.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = path.resolve(import.meta.dirname, '..')
const distHtml = path.join(root, 'dist', 'index.html')
const ssrDir = path.join(root, 'dist-ssr')

const entry = fs.readdirSync(ssrDir).find((f) => f.startsWith('entry-server') && f.endsWith('.js'))
if (!entry) throw new Error('Không tìm thấy bản build SSR trong dist-ssr')

const { render } = await import(pathToFileURL(path.join(ssrDir, entry)).href)
const html = fs.readFileSync(distHtml, 'utf8')
if (!html.includes('<!--app-html-->')) throw new Error('index.html thiếu dấu <!--app-html-->')

fs.writeFileSync(distHtml, html.replace('<!--app-html-->', render()))
fs.rmSync(ssrDir, { recursive: true, force: true })

// GitHub Pages dùng 404.html khi gõ sai địa chỉ: trả về chính trang chủ cho gọn
fs.copyFileSync(distHtml, path.join(root, 'dist', '404.html'))
console.log('✓ Prerender xong: dist/index.html đã có nội dung HTML đầy đủ')
