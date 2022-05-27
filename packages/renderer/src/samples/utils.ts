import mitt from 'mitt'
const emitter = mitt()

export const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/100.0.4896.143 Safari/537.36'
export const eventHub = emitter
export const isDev = process.env.NODE_ENV === 'development'