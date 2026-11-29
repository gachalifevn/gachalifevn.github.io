// Link mời Discord lấy từ biến môi trường VITE_DISCORD_INVITE (đặt trong .env hoặc GitHub Actions variables).
export const INVITE_URL = import.meta.env.VITE_DISCORD_INVITE || '#tham-gia'
export const HAS_INVITE = Boolean(import.meta.env.VITE_DISCORD_INVITE)

// ID server Discord (số dài). Có ID thì trang mới hiện widget thành viên trực tuyến.
export const SERVER_ID = (import.meta.env.VITE_DISCORD_SERVER_ID || '').replace(/\D/g, '')

export const SITE_NAME = 'Gacha Life Community Vietnam'
