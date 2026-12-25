import { MonacoInput, getTypeScriptApi } from '@kdesignable/react-settings-form'

export const initDeclaration = async () => {
  return MonacoInput.loader.init().then(async (monaco) => {
    const typescript = getTypeScriptApi(monaco)
    // Bundled, not fetched from a CDN: a `connect-src 'self'` CSP blocks that request.
    // Lazy, so the consumer's bundler code-splits it out of the designer's own chunk.
    const { formilyCoreTypings } = await import('./formilyCoreTypings')
    typescript.typescriptDefaults.addExtraLib(
      `declare module '@formily/core'{ ${formilyCoreTypings} }`,
      `file:///node_modules/@formily/core/index.d.ts`
    )
    typescript.typescriptDefaults.addExtraLib(
      `
    import { Form, Field } from '@formily/core'
    declare global {
      /*
       * Form Model
       **/
      declare var $form: Form
      /*
       * Form Values
       **/
      declare var $values: any
      /*
       * Field Model
       **/
      declare var $self: Field
      /*
       * create an persistent observable state object
       **/
      declare var $observable: <T>(target: T, deps?: any[]) => T
      /*
       * create a persistent data
       **/
      declare var $memo: <T>(callback: () => T, deps?: any[]) => T
      /*
       * handle side-effect logic
       **/
      declare var $effect: (callback: () => void | (() => void), deps?: any[]) => void
      /*
       * set initial component props to current field
       **/
      declare var $props: (props: any) => void
    }
    `,
      `file:///node_modules/formily_global.d.ts`
    )
  })
}
