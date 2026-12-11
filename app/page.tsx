import Image from 'next/image'
import Link from 'next/link'
import { ArrowDownRight, ArrowRight, ArrowUpRight, BadgePercent, HeartPulse } from 'lucide-react'
import { Benefits, BrandStrip, Categories, HomeProducts } from '@/components/home-sections'
import { published } from '@/lib/cms'

export default async function Page(){
  const articles=await published()
  return <main className="wrap home" id="main-content">
    <section className="campaigns" aria-label="Пропозиції магазину">
      <div className="hero"><Image src="/health-hero.webp" alt="" fill priority sizes="(max-width: 900px) 100vw, 950px"/><div className="hero-content"><span className="hero-kicker"><HeartPulse size={16}/> ТУРБОТА У ВАШОМУ РИТМІ</span><h1>Здоров’я <br/>починається <br/>вдома<span>.</span></h1><p>Медтехніка для щоденної турботи<br className="desktop"/> про себе та близьких.</p><Link className="button" href="/catalog">До каталогу <ArrowRight size={18}/></Link></div><span className="campaign-caption">PRIVIVKA / HOME CARE</span></div>
      <div className="campaign-side"><Link href="/offers/home-check" className="promo mint"><span className="promo-kicker"><span/> СПЕЦПРОПОЗИЦІЯ</span><h2>Домашня<br/>діагностика</h2><span className="promo-text">Від тиску до температури</span><span className="promo-icon"><ArrowUpRight size={20}/></span></Link><Link href="/sale" className="promo blue"><span className="promo-kicker"><BadgePercent size={15}/> ВИГІДНА ДОБІРКА</span><h2>Турбота<br/>за кращою ціною</h2><span className="promo-text">Знижки на обрані товари</span><span className="promo-icon"><ArrowDownRight size={20}/></span></Link></div>
    </section>
    <Benefits/><Categories/><HomeProducts/><BrandStrip/>
    <section className="store-section editorial"><div className="section-row"><h2>Журнал турботи</h2><Link className="text-link" href="/blog">Усі статті <ArrowRight size={17}/></Link></div><div className="editorial-grid">{articles.map(post=><Link href={`/blog/${post.slug}`} key={post.slug}><div className="editorial-image">{post.data.image&&<Image src={post.data.image} fill sizes="(max-width: 650px) 95vw, 580px" alt=""/>}</div><div><span className="eyebrow">{post.data.tags?.[0]||'Журнал'}</span><h3>{post.data.title}</h3><p>{post.data.description}</p></div><ArrowUpRight size={21}/></Link>)}</div></section>
    <section className="store-section lower-home"><div><span className="eyebrow">ПРО PRIVIVKA</span><h2>Усе для домашнього догляду в одному місці</h2><p>Порівнюйте медтехніку за характеристиками, брендом і ціною. У каталозі є прилади для домашньої діагностики, товари для гігієни й ортопедії.</p><Link href="/info/about" className="text-link">Про магазин <ArrowRight size={17}/></Link></div><div><span className="eyebrow">ВІДГУКИ · ДЕМО</span><h3>«Зручно порівнювати моделі: одразу видно виробника, ціну та наявність».</h3><p>Олена · демонстраційний відгук</p><Link href="/info/reviews" className="text-link">Читати відгуки <ArrowRight size={17}/></Link></div></section>
  </main>
}
