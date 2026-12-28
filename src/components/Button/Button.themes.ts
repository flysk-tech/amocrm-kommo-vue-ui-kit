// Типы для системы тем Button
type ButtonThemeKey =
  | '--crm-ui-kit-button-z-index'
  | '--crm-ui-kit-button-height'
  | '--crm-ui-kit-button-color'
  | '--crm-ui-kit-button-font-size'
  | '--crm-ui-kit-button-line-height'
  | '--crm-ui-kit-button-font-weight'
  | '--crm-ui-kit-button-padding'
  | '--crm-ui-kit-button-elements-spacing'
  | '--crm-ui-kit-button-sibling-element-spacing'
  | '--crm-ui-kit-button-border-width'
  | '--crm-ui-kit-button-border-color'
  | '--crm-ui-kit-button-border-style'
  | '--crm-ui-kit-button-border-radius'
  | '--crm-ui-kit-button-background-color'
  | '--crm-ui-kit-button-disabled-opacity'
  | '--crm-ui-kit-button-disabled-color'
  | '--crm-ui-kit-button-disabled-background-color'
  | '--crm-ui-kit-button-disabled-border-color'
  | '--crm-ui-kit-button-spinner-disabled-border-color'
  | '--crm-ui-kit-button-hover-color'
  | '--crm-ui-kit-button-hover-background-color'
  | '--crm-ui-kit-button-hover-border-width'
  | '--crm-ui-kit-button-hover-border-color'
  | '--crm-ui-kit-button-hover-border-style'
  | '--crm-ui-kit-button-hover-border-radius'
  | '--crm-ui-kit-button-success-color'
  | '--crm-ui-kit-button-success-background-color'
  | '--crm-ui-kit-button-success-hover-background-color'
  | '--crm-ui-kit-button-success-border-color'
  | '--crm-ui-kit-button-spinner-border-color'
  | '--crm-ui-kit-button-spinner-circle-size'
  | '--crm-ui-kit-button-spinner-border-width'
  | '--crm-ui-kit-button-spinner-border-style';

// Optional so that custom themes written before these keys still type-check
type ButtonFocusThemeKey =
  | '--crm-ui-kit-button-focus-visible-outline-color'
  | '--crm-ui-kit-button-focus-visible-outline-width'
  | '--crm-ui-kit-button-focus-visible-outline-style'
  | '--crm-ui-kit-button-focus-visible-outline-offset';

export type ButtonThemeType = {
  [K in ButtonThemeKey]: string;
} & {
  [K in ButtonFocusThemeKey]?: string;
};

// Базовые значения темы Button
const ButtonBaseThemeValues = {
  '--crm-ui-kit-button-z-index': '1',
  '--crm-ui-kit-button-height': '36px',
  '--crm-ui-kit-button-elements-spacing': '4px',
  '--crm-ui-kit-button-font-size': '14px',
  '--crm-ui-kit-button-line-height': '14px',
  '--crm-ui-kit-button-font-weight': 'bold',
  '--crm-ui-kit-button-sibling-element-spacing': '7px',
  '--crm-ui-kit-button-disabled-opacity': 'var(--crm-ui-kit-disabled-opacity)',
  '--crm-ui-kit-button-padding': '0px 10px',

  '--crm-ui-kit-button-border-width': '1px',
  '--crm-ui-kit-button-border-style': 'solid',
  '--crm-ui-kit-button-border-radius':
    'var(--crm-ui-kit-border-radius-default)',

  '--crm-ui-kit-button-hover-border-width': '1px',
  '--crm-ui-kit-button-hover-border-style': 'solid',
  '--crm-ui-kit-button-hover-border-radius':
    'var(--crm-ui-kit-border-radius-default)',

  '--crm-ui-kit-button-success-color': 'var(--crm-ui-kit-color-white)',
  '--crm-ui-kit-button-success-background-color': 'var(--crm-ui-kit-color-mustard-yellow)',
  '--crm-ui-kit-button-success-hover-background-color': 'var(--crm-ui-kit-color-amber)',
  '--crm-ui-kit-button-success-border-color': 'var(--crm-ui-kit-color-goldenrod)',

  '--crm-ui-kit-button-spinner-border-color': 'var(--crm-ui-kit-palette-spinner-border-color)',
  '--crm-ui-kit-button-spinner-disabled-border-color': 'var(--crm-ui-kit-palette-spinner-border-color)',
  '--crm-ui-kit-button-spinner-border-width': '2px',
  '--crm-ui-kit-button-spinner-circle-size': '16px',
  '--crm-ui-kit-button-spinner-border-style': 'solid',

  '--crm-ui-kit-button-focus-visible-outline-color': 'var(--crm-ui-kit-palette-focus-visible-color)',
  '--crm-ui-kit-button-focus-visible-outline-width': 'var(--crm-ui-kit-palette-focus-visible-outline-width)',
  '--crm-ui-kit-button-focus-visible-outline-style': 'var(--crm-ui-kit-palette-focus-visible-outline-style)',
  '--crm-ui-kit-button-focus-visible-outline-offset': 'var(--crm-ui-kit-palette-focus-visible-outline-offset)',
}

// Нейтральная тема Button - адаптирована под наши CSS переменные
export const ButtonNeutralTheme: ButtonThemeType = {
  ...ButtonBaseThemeValues,
  '--crm-ui-kit-button-color': 'var(--crm-ui-kit-palette-text-primary)',
  '--crm-ui-kit-button-border-color': 'var(--crm-ui-kit-palette-border-primary)',
  '--crm-ui-kit-button-background-color': 'var(--crm-ui-kit-palette-background-primary)',

  '--crm-ui-kit-button-disabled-color': 'var(--crm-ui-kit-palette-text-primary)',
  '--crm-ui-kit-button-disabled-background-color': 'var(--crm-ui-kit-palette-background-primary)',
  '--crm-ui-kit-button-disabled-border-color': 'var(--crm-ui-kit-palette-border-primary)',

  '--crm-ui-kit-button-hover-color': 'var(--crm-ui-kit-palette-text-primary)',
  '--crm-ui-kit-button-hover-background-color': 'var(--crm-ui-kit-palette-button-classic-hover-background)',
  '--crm-ui-kit-button-hover-border-color': 'var(--crm-ui-kit-palette-border-primary)',
}

// Основная тема Button
export const ButtonPrimaryTheme: ButtonThemeType = {
  ...ButtonBaseThemeValues,
  '--crm-ui-kit-button-color': 'var(--crm-ui-kit-color-white)',
  '--crm-ui-kit-button-border-color': 'var(--crm-ui-kit-color-cerulean-blue)',

  '--crm-ui-kit-button-disabled-color': 'var(--crm-ui-kit-palette-text-primary)',
  '--crm-ui-kit-button-disabled-background-color': 'var(--crm-ui-kit-palette-background-primary)',
  '--crm-ui-kit-button-disabled-border-color': 'var(--crm-ui-kit-palette-border-primary)',

  '--crm-ui-kit-button-background-color': 'var(--crm-ui-kit-palette-active-element-900)',

  '--crm-ui-kit-button-hover-color': 'var(--crm-ui-kit-color-white)',
  '--crm-ui-kit-button-hover-background-color': 'var(--crm-ui-kit-color-azure-blue)',
  '--crm-ui-kit-button-hover-border-color': 'var(--crm-ui-kit-color-cerulean-blue)',

  '--crm-ui-kit-button-spinner-border-color': 'var(--crm-ui-kit-color-white)',
  '--crm-ui-kit-button-spinner-disabled-border-color': 'var(--crm-ui-kit-palette-spinner-border-color)',
}

// Вторичная тема Button
export const ButtonSecondaryTheme: ButtonThemeType = {
  ...ButtonBaseThemeValues,
  '--crm-ui-kit-button-height': '30px',
  '--crm-ui-kit-button-color': 'var(--crm-ui-kit-palette-text-secondary-light)',
  '--crm-ui-kit-button-padding': '0px 8px',
  '--crm-ui-kit-button-border-color': 'transparent',
  '--crm-ui-kit-button-background-color': 'inherit',

  '--crm-ui-kit-button-disabled-color': 'var(--crm-ui-kit-palette-text-secondary-light)',
  '--crm-ui-kit-button-disabled-background-color': 'inherit',
  '--crm-ui-kit-button-disabled-border-color': 'transparent',

  '--crm-ui-kit-button-hover-background-color': 'inherit',
  '--crm-ui-kit-button-hover-border-color': 'transparent',
  '--crm-ui-kit-button-hover-color': 'var(--crm-ui-kit-palette-text-secondary-light)',
}

/** Filled button for a destructive action. */
export const ButtonDangerPrimaryTheme: ButtonThemeType = {
  ...ButtonPrimaryTheme,
  '--crm-ui-kit-button-border-color': 'var(--crm-ui-kit-color-error)',
  '--crm-ui-kit-button-background-color': 'var(--crm-ui-kit-color-froly)',

  '--crm-ui-kit-button-hover-background-color': 'var(--crm-ui-kit-color-deep-blush)',
  '--crm-ui-kit-button-hover-border-color': 'transparent',
}

/** Text button for a destructive action. */
export const ButtonDangerTertiaryTheme: ButtonThemeType = {
  ...ButtonSecondaryTheme,
  '--crm-ui-kit-button-color': 'var(--crm-ui-kit-palette-text-error)',
  '--crm-ui-kit-button-hover-color': 'var(--crm-ui-kit-color-indian-red)',
  '--crm-ui-kit-button-spinner-border-color': 'var(--crm-ui-kit-color-error)',
  '--crm-ui-kit-button-spinner-disabled-border-color': 'var(--crm-ui-kit-button-spinner-border-color)',
  '--crm-ui-kit-button-disabled-color': 'var(--crm-ui-kit-color-error)',
}

const ButtonIconBaseThemeValues = {
  '--crm-ui-kit-button-height': '36px',
  '--crm-ui-kit-button-padding': '0 7px',
  '--crm-ui-kit-button-spinner-disabled-border-color': 'var(--crm-ui-kit-button-spinner-border-color)',
}

const ButtonIconSmallBaseThemeValues = {
  '--crm-ui-kit-button-height': '24px',
  '--crm-ui-kit-button-padding': '0 3px',
  '--crm-ui-kit-button-spinner-circle-size': '12px',
  '--crm-ui-kit-button-spinner-disabled-border-color': 'var(--crm-ui-kit-button-spinner-border-color)',
}

/** Icon button with a border, 36px high. */
export const ButtonIconSecondaryTheme: ButtonThemeType = {
  ...ButtonNeutralTheme,
  ...ButtonIconBaseThemeValues,
}

/** Icon button without a border, 36px high. */
export const ButtonIconGhostTheme: ButtonThemeType = {
  ...ButtonSecondaryTheme,
  ...ButtonIconBaseThemeValues,
  '--crm-ui-kit-button-color': 'var(--crm-ui-kit-palette-text-primary)',
  '--crm-ui-kit-button-hover-color': 'var(--crm-ui-kit-palette-text-primary)',
  '--crm-ui-kit-button-disabled-color': 'var(--crm-ui-kit-palette-text-primary)',
  '--crm-ui-kit-button-hover-background-color': 'var(--crm-ui-kit-palette-background-secondary-800)',
}

/** Icon button without a border for a destructive action, 36px high. */
export const ButtonIconDangerGhostTheme: ButtonThemeType = {
  ...ButtonDangerTertiaryTheme,
  ...ButtonIconBaseThemeValues,
  '--crm-ui-kit-button-hover-color': 'var(--crm-ui-kit-color-error)',
  '--crm-ui-kit-button-hover-background-color': 'var(--crm-ui-kit-palette-background-secondary-800)',
}

/** `ButtonIconGhostTheme`, 24px high. */
export const ButtonIconSmallGhostTheme: ButtonThemeType = {
  ...ButtonIconGhostTheme,
  ...ButtonIconSmallBaseThemeValues,
}

/** `ButtonIconDangerGhostTheme`, 24px high. */
export const ButtonIconSmallDangerGhostTheme: ButtonThemeType = {
  ...ButtonIconDangerGhostTheme,
  ...ButtonIconSmallBaseThemeValues,
}

/** Compact 24px button with a border and regular text. */
export const ButtonContextTheme: ButtonThemeType = {
  ...ButtonNeutralTheme,
  '--crm-ui-kit-button-height': '24px',
  '--crm-ui-kit-button-padding': '0 8px',

  '--crm-ui-kit-button-font-size': '13px',
  '--crm-ui-kit-button-line-height': '15px',
  '--crm-ui-kit-button-font-weight': '400',

  '--crm-ui-kit-button-spinner-circle-size': '12px',
  '--crm-ui-kit-button-spinner-border-width': '1.4px',
  '--crm-ui-kit-button-spinner-disabled-border-color': 'var(--crm-ui-kit-button-spinner-border-color)',
}

/** Icon version of `ButtonContextTheme` with a muted icon colour. */
export const ButtonIconContextTheme: ButtonThemeType = {
  ...ButtonContextTheme,
  '--crm-ui-kit-button-padding': '0 3px',

  '--crm-ui-kit-button-color': 'var(--crm-ui-kit-palette-text-secondary-light)',
  '--crm-ui-kit-button-hover-color': 'var(--crm-ui-kit-palette-text-secondary-light)',
  '--crm-ui-kit-button-disabled-color': 'var(--crm-ui-kit-palette-text-secondary-light)',
}
