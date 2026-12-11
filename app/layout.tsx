import type { Metadata, Viewport } from 'next'
import '@fontsource-variable/manrope'
import { StoreProvider } from '@/components/store-state'
import { Header, Footer, MiniCart } from '@/components/store-shell'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://privivka.com.ua'),
  title: {default:'Privivka — медтехніка і товари для здоров’я',template:'%s | Privivka'},
  description:'Демонстраційний магазин медтехніки, домашньої діагностики і товарів для догляду.',
  icons: {icon:'/privivka.svg'},
}

export const viewport: Viewport = { colorScheme:'light', themeColor:'#f5f8f9' }

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="uk" className="light bg-background">
      <body className="font-sans antialiased">
        <StoreProvider><Header />{children}<Footer /><MiniCart /></StoreProvider>
      </body>
    </html>
  )
}
