export const siteConfig = {
  productName: 'BTP Manager',
  webAppUrl: '',
  appStoreUrl: '',
  googlePlayUrl: '',
  contactEmail: '',
  screenshots: {
    dashboard: '',
    chantier: '',
    mobile: '',
    finance: '',
  },
}

export function configuredHref(value: string) {
  return value.trim() || undefined
}
