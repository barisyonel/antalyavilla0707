'use client'

import { useState } from 'react'
import { Header, Footer } from './components/SiteChrome'

const villas = [
  { name: 'Villa Aurelia', place: 'Kalkan · Akdeniz’e karşı', beds: '4 yatak odası', guests: '8 misafir', image: '/villas/aurelia-exterior.png', tag: 'DENİZ MANZARASI' },
  { name: 'Villa Nysa', place: 'Kaş · Sakin koyda', beds: '3 yatak odası', guests: '6 misafir', image: '/villas/nysa-exterior.png', tag: 'SAHİLE YÜRÜYÜŞ' },
  { name: 'Villa Calista', place: 'Göcek · Orman içinde', beds: '5 yatak odası', guests: '10 misafir', image: '/villas/calista-exterior.png', tag: 'DOĞAYLA İÇ İÇE' },
  { name: 'Villa Selene', place: 'Patara · Gün batımı', beds: '2 yatak odası', guests: '4 misafir', image: '/villas/selene-exterior.png', tag: 'BALAYI SEÇKİSİ' },
  { name: 'Villa Lyra', place: 'Fethiye · Yamaçta', beds: '6 yatak odası', guests: '12 misafir', image: '/villas/lyra-exterior.png', tag: 'GENİŞ AİLELER' }
]

const Icon = ({children}) => <span className="icon">{children}</span>

export default function Home() {
  const [active, setActive] = useState(0)
  const [request, setRequest] = useState(false)
  const villa = villas[active]
  return <main>
    <section className="hero" id="anasayfa">
      <Header />
      <div className="hero-copy"><p className="eyebrow">ANTALYA · TÜRKİYE</p><h1>Bir ev değil,<br/><em>bir manzara.</em></h1><p className="hero-text">Akdeniz’in en güzel kıyılarında, size ait hissettiren seçkin villalar.</p><a className="outline-button" href="#villalar">Koleksiyonu keşfet <b>↘</b></a></div>
      <div className="hero-bottom"><span>36.000° <small>AKDENİZ IŞIĞI</small></span><span className="scroll">AŞAĞI KAYDIR <i></i></span><span>01 / 05</span></div>
    </section>

    <section className="intro"><p className="eyebrow dark">KENDİ RİTMİNİZDE</p><h2>Antalya’yı<br/>en güzel yerden<br/><em>seyredin.</em></h2><div className="intro-copy"><p>Her Luna villası; mahremiyet, incelik ve yerel ruh için özenle seçildi. Güne denizin sesiyle başlayın, akşamı sonsuzluk havuzunda bitirin.</p><a href="#deneyim">Luna deneyimini tanıyın <b>↘</b></a></div><div className="intro-stats"><span><strong>05</strong>Özgün villa</span><span><strong>24/7</strong>Misafir ilişkileri</span><span><strong>∞</strong>İyi hisler</span></div></section>

    <section className="collection" id="villalar"><div className="section-title"><div><p className="eyebrow">ÖZEL KOLEKSİYON</p><h2>Size göre bir <em>sığınak.</em></h2></div><p>Her biri farklı bir Akdeniz hikâyesi anlatan beş eşsiz adres.</p></div>
      <div className="villa-spotlight"><div className="villa-image" style={{backgroundImage:`url(${villa.image})`}}><span className="tag">{villa.tag}</span><button onClick={() => setActive((active + 1) % villas.length)} aria-label="Sonraki villa">↗</button></div><div className="villa-info"><p className="eyebrow gold">{String(active + 1).padStart(2, '0')} / 05</p><h3>{villa.name}</h3><p className="location">⌖ {villa.place}</p><div className="facts"><span><Icon>▣</Icon>{villa.beds}</span><span><Icon>♙</Icon>{villa.guests}</span><span><Icon>◌</Icon>Özel havuz</span></div><a href={`/villalar/${villa.name.split(' ')[1].toLowerCase()}`}>Villa detaylarını incele</a></div></div>
      <div className="villa-tabs" aria-label="Villa seçimi">{villas.map((item, i) => <button className={i === active ? 'active' : ''} aria-pressed={i === active} onClick={() => setActive(i)} key={item.name}><span>{item.place.split(' · ')[0]}</span>{item.name}<small>{i === active ? 'Seçili villa' : 'Villayı görüntüle'}</small></button>)}</div>
    </section>

    <section className="interiors" id="deneyim"><div className="interior-photo"></div><div className="interior-copy"><p className="eyebrow gold">İÇERİDEKİ HİS</p><h2>Detayların<br/>sessiz <em>lüksü.</em></h2><p>Yerel dokular, yalın çizgiler ve doğal ışık. İçeri girdiğiniz anda tatilin temposu değişir.</p><ul><li>Özenle tasarlanmış yaşam alanları</li><li>Tam donanımlı mutfak & özel şef seçeneği</li><li>Otel kalitesinde yataklar ve banyo ürünleri</li></ul><a href="#rezervasyon">İç mekânları keşfet <b>↘</b></a></div></section>

    <section className="services" id="hizmetler"><div className="service-heading"><p className="eyebrow dark">YOLCULUĞUNUZA EŞLİK EDEN</p><h2>Siz gelin,<br/>gerisini biz <em>halledelim.</em></h2></div><div className="service-grid"><article><span>01</span><h3>Havaalanı transferi</h3><p>Antalya ve Dalaman’dan, konforlu özel araçlarla kapıdan kapıya karşılama.</p><i>↗</i></article><article><span>02</span><h3>Özel karşılama</h3><p>Soğuk havlular, yerel lezzetler ve villanıza özel hazırlanmış bir başlangıç.</p><i>↗</i></article><article><span>03</span><h3>Yerel deneyimler</h3><p>Tekne, rota, masa rezervasyonu ya da sessiz bir koy — size özel öneriler.</p><i>↗</i></article></div></section>

    <section className="transfer" id="transfer"><div className="transfer-image"><div><span>YOLCULUĞUNUZ BİZİMLE BAŞLASIN</span><strong>Kapıdan kapıya<br/><em>konfor.</em></strong></div></div><div className="transfer-content"><p className="eyebrow gold">ÖZEL ARAÇ TRANSFERİ</p><h2>İnişten itibaren<br/><em>tatildesiniz.</em></h2><p>Havalimanından villanıza uzanan yolculuğunuzu ihtiyaçlarınıza göre planlayın. Karşılama, bagaj ve dönüş yolculuğu için yanınızdayız.</p><div className="transfer-options"><article><span>01 / ÇİFTLER & KÜÇÜK GRUPLAR</span><h3>Konforlu sedan</h3><p>Az sayıda misafir için sakin ve özel bir yolculuk.</p></article><article><span>02 / AİLELER & GRUPLAR</span><h3>Geniş VIP araç</h3><p>Birlikte seyahat edenler ve daha fazla bagaj alanı isteyenler için.</p></article></div><p className="transfer-note">Antalya ve Dalaman havalimanları · Özel karşılama · Gidiş & dönüş</p><a href="#rezervasyon">Transfer hakkında bilgi alın</a></div></section>
    <section className="booking" id="rezervasyon"><p className="eyebrow">BİR SONRAKİ HİKÂYENİZ</p><h2>Antalya sizi<br/><em>bekliyor.</em></h2><p>Tercihlerinizi seçin; konaklama ve transfer için talep özetinizi hazırlayın.</p><form onSubmit={(e)=>{e.preventDefault();setRequest(true)}}><label>Villa <select defaultValue=""><option value="" disabled>Villa seçin</option>{villas.map(v=><option key={v.name}>{v.name}</option>)}</select></label><label>Giriş <input type="date" required name="checkin" /></label><label>Çıkış <input type="date" required name="checkout" /></label><label>Misafir <input type="number" min="1" max="12" defaultValue="2" required /></label><label>Transfer <select defaultValue="Bilgi almak istiyorum"><option>Bilgi almak istiyorum</option><option>Gidiş transferi</option><option>Gidiş ve dönüş transferi</option><option>Transfer istemiyorum</option></select></label><button>Talep hazırla</button></form>{request && <p role="status" className="request-note">Tercihleriniz hazır. Bu örnek sitede talep gönderimi henüz bağlı değil; gerçek rezervasyon için iletişim entegrasyonu gereklidir.</p>}</section>
    <Footer />
  </main>
}
