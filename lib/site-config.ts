const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

export const siteConfig = {
  productName: 'BTP Manager',
  webAppUrl: '',
  appStoreUrl: '',
  googlePlayUrl: '',
  contactEmail: '',
  screenshots: {
    dashboard: `${basePath}/Dashboard.png`,
    chantier: `${basePath}/Chantier.png`,
    mobile: `${basePath}/Mobile.png`,
    finance: `${basePath}/Finance.png`,
  },
}

export function configuredHref(value: string) {
  return value.trim() || undefined
}
