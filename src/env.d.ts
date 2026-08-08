/// <reference types="vite/client" />
/// <reference types="vite-plugin-pwa/client" />

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}

declare module '@materializecss/materialize' {
  export const AutoInit: (context?: Element) => void
  export const version: string
  const value: any
  export default value
}
