declare module '@/paraglide/messages.js' {
  export function app_title(): string
  export function welcome_message(): string
  export function nav_home(): string
  export function nav_upload(): string
  export function button_save(): string
  export function button_cancel(): string
  export function button_delete(): string
  export function button_edit(): string
}

declare module '@/paraglide/runtime.js' {
  export type AvailableLanguageTag = 'en' | 'nl' | 'fr'
  export const sourceLanguageTag: AvailableLanguageTag
  export const availableLanguageTags: readonly AvailableLanguageTag[]
  export function languageTag(): AvailableLanguageTag
  export function setLanguageTag(tag: AvailableLanguageTag | (() => AvailableLanguageTag)): void
  export function onSetLanguageTag(fn: (languageTag: AvailableLanguageTag) => void): void
  export function isAvailableLanguageTag(thing: any): thing is AvailableLanguageTag
}
