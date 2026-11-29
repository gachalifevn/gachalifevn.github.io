// Chế độ "auto" dựa vào GIỜ TRÊN THIẾT BỊ của người xem: tối từ DARK_FROM giờ tới DARK_UNTIL giờ sáng hôm sau.
// LƯU Ý: hai hằng số này cũng được lặp lại trong script nhỏ ở <head> của index.html (để không bị nháy màu
// khi tải trang). Đổi ở đây thì nhớ đổi cả bên đó.
export const DARK_FROM = 18
export const DARK_UNTIL = 6

export const MODES = ['light', 'dark', 'auto']
const KEY = 'glc-theme'

export function resolveTheme(mode, now = new Date()) {
  if (mode === 'light' || mode === 'dark') return mode
  const h = now.getHours()
  return h >= DARK_FROM || h < DARK_UNTIL ? 'dark' : 'light'
}

export function readStoredMode() {
  try {
    const v = localStorage.getItem(KEY)
    return MODES.includes(v) ? v : 'auto'
  } catch {
    return 'auto' // trình duyệt chặn lưu trữ: vẫn chạy bình thường, chỉ không ghi nhớ
  }
}

export function storeMode(mode) {
  try {
    localStorage.setItem(KEY, mode)
  } catch {
    /* bỏ qua */
  }
}

export function applyTheme(mode) {
  const theme = resolveTheme(mode)
  const el = document.documentElement
  el.setAttribute('data-theme', theme)
  el.setAttribute('data-theme-mode', mode)
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#1f1619' : '#f26b5e')
  return theme
}

const pad = (n) => String(n).padStart(2, '0')
export const AUTO_HINT = `Tự động: tối từ ${pad(DARK_FROM)}:00 đến ${pad(DARK_UNTIL)}:00 theo giờ trên thiết bị của bạn`
