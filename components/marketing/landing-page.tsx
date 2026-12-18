import Link from 'next/link'
import { ArrowDownRight, ArrowRight, ArrowUpRight, Check, ClipboardList, HardHat, Layers3, ReceiptText, UsersRound } from 'lucide-react'
import { SiteHeader } from '@/components/marketing/site-header'
import { ScreenshotFrame } from '@/components/marketing/screenshot-frame'
import { configuredHref, siteConfig } from '@/lib/site-config'

const benefits = [
  { title: 'Une information, au bon endroit', text: 'Chantiers, équipes et documents réunis pour retrouver plus facilement ce qui compte.', icon: Layers3 },
  { title: 'Des heures plus simples à suivre', text: 'Les pointages remontent du terrain et se consultent depuis le bureau.', icon: ClipboardList },
  { title: 'Des dépenses mieux visibles', text: 'Suivez les dépenses de chantier et rapprochez-les de votre activité.', icon: ReceiptText },
  { title: 'Moins de ressaisie', text: 'Centralisez les éléments utiles et facilitez la préparation des tâches administratives.', icon: Check },
]

const features = [
  { id: 'chantiers', index: 'CHANTIERS', title: 'Le chantier, dans son contexte.', text: 'Retrouvez les budgets, les tâches et les équipes affectées. Gardez une vue claire de l’activité sans disperser les informations entre plusieurs outils.', image: 'chantier', alt: 'Capture de la gestion des chantiers, des budgets, des tâches et des équipes', caption: 'La gestion des chantiers' },
  { id: 'pointage', index: 'POINTAGE', title: 'Le terrain renseigne. Le bureau suit.', text: 'Depuis le mobile, les ouvriers choisissent un chantier, démarrent et terminent leur journée, déclarent leurs tâches et peuvent ajouter un commentaire. L’historique reste consultable.', image: 'mobile', alt: 'Capture de l’écran mobile de pointage des équipes', caption: 'Le pointage depuis le mobile', reverse: true },
  { id: 'depenses', index: 'DÉPENSES', title: 'Les dépenses restent liées au chantier.', text: 'Saisissez et suivez les dépenses par chantier. Les pointages validés et les coûts aident à mieux lire l’activité et à préparer les éléments administratifs.', image: 'finance', alt: 'Capture du suivi des dépenses et des indicateurs de pilotage', caption: 'Dépenses et activité de l’entreprise' },
  { id: 'pilotage', index: 'PILOTAGE', title: 'Une lecture plus nette de l’activité.', text: 'Visualisez les chantiers actifs, le chiffre d’affaires, les coûts et la marge. Le suivi financier rassemble aussi le reporting, la facturation et les encaissements.', image: 'finance', alt: 'Capture du suivi financier et des indicateurs de pilotage', caption: 'Le suivi financier de l’entreprise', reverse: true },
  { id: 'paie', index: 'PAIE', title: 'Préparer les éléments, garder le contrôle.', text: 'À partir des heures validées, retrouvez les majorations et indemnités disponibles pour préparer les éléments de paie. Les exports dépendent des formats pris en charge.', image: 'payroll', alt: 'Capture de la préparation des éléments de paie', caption: 'Les éléments de paie', reverse: true },

]

const roles = [
  { title: 'Dirigeants', text: 'Piloter les chantiers, les coûts, les dépenses et les indicateurs de l’entreprise.', icon: HardHat },
  { title: 'Comptables', text: 'Consulter les heures validées, retrouver les majorations et indemnités disponibles, préparer les éléments de paie et les exports pris en charge.', icon: ReceiptText },
  { title: 'Conducteurs de travaux', text: 'Suivre l’avancement des chantiers et les équipes qui y sont affectées.', icon: ClipboardList },
  { title: 'Ouvriers', text: 'Pointer sur mobile, déclarer les tâches de la journée et consulter l’historique.', icon: UsersRound },
]

const faqs = [
  { q: 'À qui s’adresse BTP Manager ?', a: 'La solution s’adresse aux entreprises du bâtiment et accompagne dirigeants, comptables, conducteurs de travaux et ouvriers dans leurs usages respectifs.' },
  { q: 'Comment fonctionne le pointage mobile ?', a: 'L’ouvrier choisit son chantier, démarre et termine sa journée, déclare les tâches réalisées et peut ajouter un commentaire. Les pointages et leur historique sont ensuite consultables dans l’application.' },
  { q: 'La paie est-elle calculée automatiquement ?', a: 'BTP Manager aide à préparer les éléments de paie à partir des heures validées, majorations et indemnités disponibles. Il ne remplace pas la validation humaine ni le traitement de paie.' },
  { q: 'Comment accéder à l’application ?', a: 'Le lien de connexion sera affiché ici dès qu’il aura été communiqué. Les liens App Store et Google Play ne sont pas encore renseignés.' },
]

function AccessLink({ className = 'button button-primary' }: { className?: string }) {
  const href = configuredHref(siteConfig.webAppUrl)
  return href ? (
    <a className={className} href={href} target="_blank" rel="noreferrer">Accéder à l’application <ArrowUpRight size={17} aria-hidden="true" /></a>
  ) : (
    <a className={className} href="#acces">Accéder à l’application <ArrowUpRight size={17} aria-hidden="true" /></a>
  )
}

export function LandingPage() {
  const appStore = configuredHref(siteConfig.appStoreUrl)
  const playStore = configuredHref(siteConfig.googlePlayUrl)
  const email = configuredHref(siteConfig.contactEmail)
  const shots = siteConfig.screenshots

  return (
    <>
      <a className="skip-link" href="#contenu">Aller au contenu</a>
      <SiteHeader />
      <main id="contenu">
        <section className="hero section-wrap" id="accueil">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" />LA GESTION DU BÂTIMENT, PLUS LISIBLE</p>
            <h1>Du chantier au bureau, <span>tout avance ensemble.</span></h1>
            <p className="hero-lede">BTP Manager rassemble le suivi des chantiers, des équipes, des pointages et des dépenses — sur le web pour piloter, sur mobile pour le terrain.</p>
            <div className="hero-actions">
              <AccessLink />
              <a className="button button-quiet" href="#fonctionnalites">Découvrir les fonctionnalités <ArrowDownRight size={17} aria-hidden="true" /></a>
            </div>
            <p className="hero-note">Un outil pensé pour les réalités du bâtiment.</p>
          </div>
          <div className="hero-visual">
            <div className="visual-index"><span>VOTRE ACTIVITÉ</span><span>TABLEAU DE BORD</span></div>
            <ScreenshotFrame src={shots.dashboard} alt="Tableau de bord de BTP Manager présentant les indicateurs de l’entreprise" label="Le tableau de bord de l’entreprise" />
          </div>
        </section>

        <section className="benefits-section">
          <div className="section-wrap benefits-inner">
            <div className="section-intro"><p className="eyebrow">LE QUOTIDIEN, SIMPLIFIÉ</p><h2>Moins d’informations éparpillées.<br /><span>Plus de visibilité utile.</span></h2></div>
            <div className="benefit-list">
              {benefits.map(({ title, text, icon: Icon }) => (
                <article className="benefit-item" key={title}>
                  <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
                  <div><h3>{title}</h3><p>{text}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="features-section section-wrap" id="fonctionnalites">
          <div className="section-heading"><div><p className="eyebrow">UNE VUE D’ENSEMBLE, DES GESTES CONCRETS</p><h2>Les bons outils, <span>à chaque étape.</span></h2></div><p>Du suivi quotidien à la lecture financière, chaque information aide à faire le lien entre le terrain et le bureau.</p></div>
          <div className="feature-list">
            {features.map((feature) => (
              <article className={`feature-row${feature.reverse ? ' feature-reverse' : ''}`} id={feature.id} key={feature.id}>
                <div className="feature-copy"><p className="eyebrow"><span className="eyebrow-line" />{feature.index}</p><h3>{feature.title}</h3><p>{feature.text}</p><Link className="text-link" href="#pour-qui">Voir les usages par métier <ArrowRight size={16} aria-hidden="true" /></Link></div>
                <div className="feature-image"><ScreenshotFrame src={shots[feature.image as keyof typeof shots]} alt={feature.alt} label={feature.caption} variant={feature.image === 'mobile' ? 'phone' : 'wide'} /></div>
              </article>
            ))}
          </div>
          <div className="import-note"><span className="note-symbol" aria-hidden="true">↗</span><p><strong>Des documents, sans perdre le contrôle.</strong> Certains documents peuvent être importés avec assistance, puis vérifiés par une personne lorsque nécessaire.</p></div>
        </section>

        <section className="roles-section" id="pour-qui">
          <div className="section-wrap roles-inner">
            <div className="roles-heading"><p className="eyebrow">UN MÊME OUTIL, DES USAGES ADAPTÉS</p><h2>Chacun garde le fil<br />de <span>son travail.</span></h2></div>
            <div className="roles-grid">
              {roles.map(({ title, text, icon: Icon }) => <article className="role-item" key={title}><Icon size={21} strokeWidth={1.6} aria-hidden="true" /><h3>{title}</h3><p>{text}</p></article>)}
            </div>
          </div>
        </section>

        <section className="workflow-section section-wrap">
          <div className="workflow-copy"><p className="eyebrow">DU TERRAIN AU BUREAU</p><h2>Les informations circulent.<br /><span>Le travail reste concret.</span></h2><p>L’application web sert au pilotage des chantiers, à la consultation des pointages et au suivi financier. Sur mobile, les équipes renseignent leur journée et leur chantier. Les éléments utiles se retrouvent au même endroit pour être suivis et vérifiés.</p></div>
          <div className="workflow-visual">
            <div className="workflow-step"><span className="workflow-icon"><UsersRound size={21} /></span><div><small>SUR LE CHANTIER · MOBILE</small><strong>Pointage & tâches déclarées</strong></div></div>
            <div className="workflow-connector" aria-hidden="true" />
            <div className="workflow-step"><span className="workflow-icon"><Layers3 size={21} /></span><div><small>AU BUREAU · WEB</small><strong>Suivi, validation & pilotage</strong></div></div>
          </div>
        </section>

        <section className="faq-section section-wrap" id="faq">
          <div className="faq-heading"><p className="eyebrow">QUESTIONS FRÉQUENTES</p><h2>Pour y voir <span>clair.</span></h2></div>
          <div className="faq-list">{faqs.map(({ q, a }) => <details key={q} className="faq-item"><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div>
        </section>

        <section className="closing-section" id="acces">
          <div className="section-wrap closing-inner"><div><p className="eyebrow">BTP MANAGER</p><h2>Une meilleure vue<br />sur vos chantiers.</h2><p>Réunissez le terrain et le bureau autour d’informations plus faciles à suivre.</p></div><div className="closing-actions"><AccessLink /><p>{siteConfig.webAppUrl ? 'Connexion à votre espace de gestion.' : 'Le lien de connexion sera ajouté dès qu’il sera disponible.'}</p></div></div>
        </section>
      </main>
      <footer className="site-footer"><div className="section-wrap footer-inner"><Link className="brand footer-brand" href="#accueil"><span className="brand-mark" aria-hidden="true"><HardHat size={18} /></span><span>BTP <strong>Manager</strong></span></Link><p>La gestion du bâtiment, plus lisible.</p><div className="footer-links">{email && <a href={`mailto:${email}`}>Nous contacter</a>}{appStore && <a href={appStore} target="_blank" rel="noreferrer">App Store</a>}{playStore && <a href={playStore} target="_blank" rel="noreferrer">Google Play</a>}</div><span className="copyright">© {new Date().getFullYear()} BTP Manager</span></div></footer>
    </>
  )
}
