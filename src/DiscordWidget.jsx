import { useEffect, useState } from 'react'
import { SERVER_ID } from './config.js'

// Widget chính thức của Discord (hiện thành viên đang online + nút Tham gia).
// Chỉ hiện khi đã có VITE_DISCORD_SERVER_ID. Màu widget đi theo chế độ sáng/tối của trang.
export default function DiscordWidget() {
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    const el = document.documentElement
    const read = () => setTheme(el.getAttribute('data-theme') === 'dark' ? 'dark' : 'light')
    read()
    const obs = new MutationObserver(read)
    obs.observe(el, { attributes: true, attributeFilter: ['data-theme'] })
    return () => obs.disconnect()
  }, [])

  if (!SERVER_ID) return null

  return (
    <div className="widget">
      <h3>Đang online trên server</h3>
      <iframe
        title="Widget Discord: thành viên đang trực tuyến"
        src={`https://discord.com/widget?id=${SERVER_ID}&theme=${theme}`}
        width="350"
        height="400"
        loading="lazy"
        allowtransparency="true"
        frameBorder="0"
        sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"
      />
    </div>
  )
}
