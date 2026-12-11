import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Benefits, BrandStrip, Categories, HomeProducts } from '@/components/home-sections'
import { published } from '@/lib/cms'

export default async function Page(){
  const articles=await published()
  return <main className="wrap fieldbook" id="main-content">
    <div className="fieldbook-opening">
      <section className="fieldbook-cover" aria-labelledby="cover-title">
        <div className="cover-copy">
          <p className="cover-kicker">Privivka / Медтехніка та догляд</p>
          <h1 id="cover-title">Здоров’я<br/>починається <em>вдома.</em></h1>
          <div className="cover-intro"><p>Медтехніка для щоденної турботи<br className="desktop"/> про себе та близьких.</p><Link className="cover-cta" href="/catalog">До каталогу <ArrowRight size={20}/></Link></div>
        </div>
        <figure className="cover-photo">
          <Image src="/health-hero.webp" alt="Тонометр із манжетою" fill priority sizes="(max-width: 860px) 100vw, (max-width: 1580px) 76vw, 1190px"/>
          <figcaption><Link href="/offers/home-check"><span>Підбірка приладів</span><strong>Домашня діагностика</strong><ArrowUpRight size={21}/></Link></figcaption>
        </figure>
      </section>
      <Categories/>
    </div>
    <HomeProducts/>
    <BrandStrip/>
    <section className="store-section editorial"><div className="section-row"><h2>Журнал турботи</h2><Link className="text-link" href="/blog">Усі статті <ArrowRight size={17}/></Link></div><div className="editorial-grid">{articles.map(post=><Link href={`/blog/${post.slug}`} key={post.slug}><div className="editorial-image">{post.data.image&&<Image src={post.data.image} fill sizes="(max-width: 650px) 95vw, 580px" alt=""/>}</div><div><span className="eyebrow">{post.data.tags?.[0]||'Журнал'}</span><h3>{post.data.title}</h3><p>{post.data.description}</p></div><ArrowUpRight size={21}/></Link>)}</div></section>
    <section className="store-section lower-home"><div><span className="eyebrow">ПРО PRIVIVKA</span><h2>Усе для домашнього догляду в одному місці</h2><p>Порівнюйте медтехніку за характеристиками, брендом і ціною. У каталозі є прилади для домашньої діагностики, товари для гігієни й ортопедії.</p><Link href="/info/about" className="text-link">Про магазин <ArrowRight size={17}/></Link></div><div><span className="eyebrow">ВІДГУКИ · ДЕМО</span><h3>«Зручно порівнювати моделі: одразу видно виробника, ціну та наявність».</h3><p>Олена · демонстраційний відгук</p><Link href="/info/reviews" className="text-link">Читати відгуки <ArrowRight size={17}/></Link></div></section>
    <Benefits/>
  </main>
}
