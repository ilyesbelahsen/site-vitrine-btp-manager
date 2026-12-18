'use client'

import { ArrowUpRight, Menu } from 'lucide-react'

type MobileMenuProps = {
  navItems: { href: string; label: string }[]
  appUrl?: string
}

export function MobileMenu({ navItems, appUrl }: MobileMenuProps) {
  function closeMenu(event: React.MouseEvent<HTMLAnchorElement>) {
    event.currentTarget.closest('details')?.removeAttribute('open')
  }

  return (
    <details className="mobile-menu">
      <summary aria-label="Menu de navigation"><Menu size={21} aria-hidden="true" /></summary>
      <nav aria-label="Navigation mobile">
        {navItems.map((item) => (
          <a key={item.href} href={item.href} onClick={closeMenu}>{item.label}</a>
        ))}
        <a href={appUrl ?? '#acces'} target={appUrl ? '_blank' : undefined} rel={appUrl ? 'noreferrer' : undefined} onClick={closeMenu}>
          Accéder à l’application <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </nav>
    </details>
  )
}
