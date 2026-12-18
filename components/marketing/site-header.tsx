import Link from 'next/link'
import { ArrowUpRight, Menu, HardHat } from 'lucide-react'
import { configuredHref, siteConfig } from '@/lib/site-config'

const navItems = [
  { href: '#fonctionnalites', label: 'Fonctionnalités' },
  { href: '#pour-qui', label: 'Pour qui' },
  { href: '#faq', label: 'FAQ' },
]

export function SiteHeader() {
  const appUrl = configuredHref(siteConfig.webAppUrl)

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="#accueil" aria-label="BTP Manager, accueil">
          <span className="brand-mark" aria-hidden="true"><HardHat size={19} strokeWidth={2.1} /></span>
          <span>BTP <strong>Manager</strong></span>
        </Link>
        <nav className="desktop-nav" aria-label="Navigation principale">
          {navItems.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
        </nav>
        <a className="header-cta" href={appUrl ?? '#acces'} target={appUrl ? '_blank' : undefined} rel={appUrl ? 'noreferrer' : undefined}>
          Accéder à l’application <ArrowUpRight size={16} aria-hidden="true" />
        </a>
        <details className="mobile-menu">
          <summary aria-label="Ouvrir le menu"><Menu size={21} aria-hidden="true" /></summary>
          <nav aria-label="Navigation mobile">
            {navItems.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
            <a href={appUrl ?? '#acces'} target={appUrl ? '_blank' : undefined} rel={appUrl ? 'noreferrer' : undefined}>Accéder à l’application</a>
          </nav>
        </details>
      </div>
    </header>
  )
}
