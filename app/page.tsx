import { ProductCard } from '@/components/product-card'
import { products } from '@/lib/catalog'

export default function Page() {
  return (
    <main className="wrap zdravix-home" id="main-content">
      <section aria-labelledby="recommended-title">
        <h1 id="recommended-title">Рекомендовані товари</h1>
        <div className="zdravix-grid">
          {products.slice(0, 4).map(product => <ProductCard key={product.id} p={product} featured />)}
        </div>
      </section>
      <section className="panel zdravix-intro" aria-labelledby="store-intro">
        <h2 id="store-intro">Медичні товари онлайн — доступно, швидко, з доставкою по Україні</h2>
        <p>Медтехніка, домашня діагностика й товари для щоденного догляду в одному каталозі.</p>
      </section>
    </main>
  )
}
