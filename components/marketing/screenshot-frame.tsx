import Image from 'next/image'

type ScreenshotFrameProps = {
  src: string
  alt: string
  label: string
  variant?: 'desktop' | 'phone' | 'wide'
}

export function ScreenshotFrame({ src, alt, label, variant = 'desktop' }: ScreenshotFrameProps) {
  return (
    <figure className={`screenshot-frame screenshot-${variant}`}>
      <div className="frame-chrome" aria-hidden="true">
        <span /><span /><span />
        <div className="frame-address">btp-manager.app</div>
      </div>
      <div className="frame-content">
        {src ? (
          <Image src={src} alt={alt} fill sizes="(max-width: 760px) 92vw, 760px" className="product-screenshot" />
        ) : (
          <div className="capture-empty" role="img" aria-label={`Emplacement réservé : ${alt}`}>
            <span className="capture-mark" aria-hidden="true">BM</span>
            <p>Capture d’écran à ajouter</p>
            <span>Remplacer dans lib/site-config.ts</span>
          </div>
        )}
      </div>
      <figcaption>{label}</figcaption>
    </figure>
  )
}
