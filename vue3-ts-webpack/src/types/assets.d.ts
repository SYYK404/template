declare module '*.css'
declare module '*.scss'
declare module '*.sass'

declare module '*.{png,jpg,jpeg,gif,webp,svg}' {
  const source: string
  export default source
}
