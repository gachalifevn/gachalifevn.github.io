import { useEffect, useState } from 'react'
import { applyTheme, readStoredMode, storeMode, AUTO_HINT } from './theme.js'

const OPTIONS = [
  { id: 'light', icon: '☀️', hint: 'Giao diện sáng' },
  { id: 'dark', icon: '🌙', hint: 'Giao diện tối' },
  { id: 'auto', icon: '🕒', hint: AUTO_HINT },
]

export default function ThemeToggle() {
  // Bản prerender luôn là 'auto'; đọc lựa chọn đã lưu sau khi hiển thị để hydrate không bị lệch.
  const [mode, setMode] = useState('auto')
  const [ready, setReady] = useState(false)

  useEffect(() => {
    setMode(readStoredMode())
    setReady(true)
  }, [])

  useEffect(() => {
    if (!ready) return
    applyTheme(mode)
    if (mode !== 'auto') return
    // Chế độ auto: kiểm tra lại mỗi phút và khi quay lại tab, để tự đổi đúng lúc 18:00 / 06:00
    const tick = () => applyTheme('auto')
    const id = setInterval(tick, 60_000)
    document.addEventListener('visibilitychange', tick)
    return () => {
      clearInterval(id)
      document.removeEventListener('visibilitychange', tick)
    }
  }, [mode, ready])

  function choose(next) {
    setMode(next)
    storeMode(next)
  }

  return (
    <div className="theme" role="group" aria-label="Chế độ giao diện">
      {OPTIONS.map((o) => (
        <button
          key={o.id}
          type="button"
          aria-pressed={mode === o.id}
          title={o.hint}
          onClick={() => choose(o.id)}
        >
          <span aria-hidden="true">{o.icon}</span>
          {o.id}
        </button>
      ))}
    </div>
  )
}
