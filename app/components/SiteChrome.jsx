'use client'
import { useEffect, useState } from 'react'

const links = [['Villalar', '/#villalar'], ['Antalya', '/antalya'], ['Deneyim', '/#deneyim'], ['Hizmetler', '/#hizmetler'], ['Transfer', '/#transfer']]

function MediaCredit({ mobile = false }) {
  return <a className={`media-credit${mobile ? ' media-credit-mobile' : ''}`} href="https://bariscanyonel.com" target="_blank" rel="noopener noreferrer" aria-label="Media: BCY Dijital, yeni sekmede açılır"><span className="media-symbol" aria-hidden="true">✳</span><span className="media-copy"><small>MEDIA & DIGITAL</small><strong>BCY DİJİTAL</strong></span><span className="media-visit" aria-hidden="true">↗</span></a>
}

export function Header() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!open) return
    const onKey = (event) => { if (event.key === 'Escape') setOpen(false) }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])
  return <header className={`site-header${open ? ' is-open' : ''}`}><a href="/" className="chrome-brand" aria-label="Luna Villa ana sayfa"><span className="brand-mark" aria-hidden="true">✳</span><span className="brand-word">LUNA<small>ANTALYA · VILLA COLLECTION</small></span></a><nav className="desktop-menu" aria-label="Ana menü">{links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}</nav><div className="header-actions"><a className="header-cta" href="/#rezervasyon"><span>Konaklamanızı planlayın</span><span aria-hidden="true">↗</span></a><button className="menu-toggle" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)} aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'}><span>{open ? 'KAPAT' : 'MENÜ'}</span><i className="menu-lines" aria-hidden="true"><b></b><b></b></i></button></div>{open && <nav className="mobile-menu" id="mobile-menu" aria-label="Mobil menü"><div className="mobile-menu-visual"><span>AKDENİZ’E AÇILAN KAPINIZ</span><strong>Hayalinizdeki<br/><em>yer burada.</em></strong></div><div className="mobile-menu-content"><p className="mobile-menu-label">KEŞFEDİN</p>{links.map(([label, href]) => <a className="mobile-nav-link" key={label} href={href} onClick={() => setOpen(false)}>{label}<span aria-hidden="true">↗</span></a>)}<a className="mobile-booking" href="/#rezervasyon" onClick={() => setOpen(false)}>Konaklamanızı planlayın</a><MediaCredit mobile /></div></nav>}</header>
}

export function Footer() {
  return <footer className="site-footer"><div className="footer-topline"><span>AKDENİZ’DE BİR YER</span><span>ANTALYA · TÜRKİYE</span></div><div className="footer-statement"><div><p className="footer-kicker">GÜNEŞE BİRAZ DAHA YAKIN</p><h2>Bir sonraki güzel<br/><em>hikâyeniz burada.</em></h2></div><a href="/#villalar" className="footer-discover">Villaları keşfet <span aria-hidden="true">↗</span></a></div><div className="footer-main"><div className="footer-identity"><a href="/" className="chrome-brand" aria-label="Luna Villa ana sayfa"><span className="brand-mark" aria-hidden="true">☼</span><span className="brand-word">LUNA<small>VILLA COLLECTION</small></span></a><p>Akdeniz’in en güzel köşelerinde,<br/>kendinize ait bir yer.</p></div><div className="footer-column"><span>KEŞFEDİN</span><a href="/#villalar">Villalar</a><a href="/antalya">Antalya rehberi</a><a href="/#deneyim">Luna deneyimi</a></div><div className="footer-column"><span>YOLCULUĞUNUZ</span><a href="/#transfer">Özel transfer</a><a href="/#hizmetler">Hizmetlerimiz</a><a href="/#rezervasyon">Müsaitlik sor</a></div><div className="footer-column footer-location"><span>BİZİ BULUN</span><p>Antalya, Türkiye</p><a href="/#rezervasyon">Tatilinizi planlayın</a></div></div><div className="footer-bottom"><span>© 2026 LUNA VILLA COLLECTION</span><MediaCredit /><a className="footer-back" href="#top">BAŞA DÖN ↑</a></div></footer>
}
