// Link mời Discord lấy từ biến môi trường VITE_DISCORD_INVITE (đặt trong .env hoặc GitHub Actions variables).
export const INVITE_URL = import.meta.env.VITE_DISCORD_INVITE || '#tham-gia'
export const HAS_INVITE = Boolean(import.meta.env.VITE_DISCORD_INVITE)
export const SITE_NAME = 'https://discord.gg/hxV7VSUGPC'
