import './globals.css'
import './chrome.css'

export const metadata = {
  title: 'Luna Villaları | Antalya',
  description: 'Antalya’nın seçkin villalarında ayrıcalıklı konaklama.'
}

export default function RootLayout({ children }) {
  return <html lang="tr"><body>{children}</body></html>
}
