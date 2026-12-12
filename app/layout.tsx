import type { Metadata, Viewport } from 'next'
import '@fontsource-variable/manrope'
import { StoreProvider } from '@/components/store-state'
import { Header, Footer, MiniCart } from '@/components/store-shell'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://zdravix.com.ua'),
  title: {default:'Zdravix — медтехніка і товари для здоров’я',template:'%s | Zdravix'},
  description:'Zdravix — демонстраційна вітрина медтехніки, домашньої діагностики і товарів для догляду.',
  icons: {icon:'/zdravix.svg'},
}

export const viewport: Viewport = { colorScheme:'light', themeColor:'#f3f3f3' }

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
