/**
 * Logger utility — chỉ log trong môi trường development.
 * Dùng thay cho console.log/console.error trực tiếp để tránh
 * lộ thông tin debug trong production build.
 */
const isDev = import.meta.env.DEV

export const log = (...args) => {
  if (isDev) console.log(...args)
}

export const logError = (...args) => {
  if (isDev) console.error(...args)
}

export const logWarn = (...args) => {
  if (isDev) console.warn(...args)
}
