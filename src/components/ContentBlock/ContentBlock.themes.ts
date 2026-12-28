type ContentBlockKey =
  | '--crm-ui-kit-content-block-box-shadow'
  | '--crm-ui-kit-content-block-background'
  | '--crm-ui-kit-content-block-box-sizing'
  | '--crm-ui-kit-content-block-padding'
  | '--crm-ui-kit-content-block-border-radius'

type ContentBlockOptionalKey = '--crm-ui-kit-content-block-border'

export type ContentBlockThemeType = {
  [K in ContentBlockKey]: string
} & {
  [K in ContentBlockOptionalKey]?: string
}

export const ContentBlockTheme: ContentBlockThemeType = {
  '--crm-ui-kit-content-block-box-sizing': 'border-box',
  '--crm-ui-kit-content-block-padding': '18px 18px 29px',
  '--crm-ui-kit-content-block-border-radius':
    'var(--crm-ui-kit-border-radius-default)',
  '--crm-ui-kit-content-block-box-shadow':
    'var(--crm-ui-kit-palette-content-block-box-shadow)',
  '--crm-ui-kit-content-block-background':
    'var(--crm-ui-kit-palette-background-primary)',
}

/** Block with a shadow, the same theme as `ContentBlockTheme`. */
export const ContentBlockPrimaryTheme: ContentBlockThemeType = ContentBlockTheme

/** Block with a border and no shadow. */
export const ContentBlockSecondaryTheme: ContentBlockThemeType = {
  ...ContentBlockTheme,
  '--crm-ui-kit-content-block-padding': '16px',
  '--crm-ui-kit-content-block-border': '1px solid var(--crm-ui-kit-palette-border-primary)',
  '--crm-ui-kit-content-block-box-shadow': 'none',
}
