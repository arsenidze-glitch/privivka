import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Benefits, BrandStrip, HomeProducts } from '@/components/home-sections'
import { DirectoryBrowse, DirectorySearch, DirectoryShortcuts } from '@/components/home-directory'
import { published } from '@/lib/cms'

export default async function Page(){
  const articles = await published()
  return <main className="directory" id="main-content">
    <DirectorySearch/>
    <DirectoryShortcuts/>
    <DirectoryBrowse/>
    <section className="directory-journal" aria-labelledby="journal-title">
      <div className="wrap directory-wrap">
        <div className="directory-section-title"><h2 id="journal-title">Журнал турботи</h2><Link className="text-link" href="/blog">Усі статті <ArrowRight size={17}/></Link></div>
        <div className="editorial-grid">
          {articles.slice(0, 2).map(post => <Link href={`/blog/${post.slug}`} key={post.slug}>
            {post.data.image && <div className="editorial-image"><Image src={post.data.image} fill sizes="(max-width: 650px) 95vw, (max-width: 1240px) 32vw, 380px" alt=""/></div>}
            <div className="directory-card-copy"><span>{post.data.tags?.[0] || 'Журнал'}</span><h3>{post.data.title}</h3><p>{post.data.description}</p></div>
            <ArrowUpRight aria-hidden="true" size={19}/>
          </Link>)}
          <Link href="/offers/home-check">
            <div className="editorial-image directory-collection-image"><Image src="/health-hero.webp" fill sizes="(max-width: 650px) 95vw, (max-width: 1240px) 32vw, 380px" alt=""/></div>
            <div className="directory-card-copy"><span>Добірка drugs.com.ua</span><h3>Домашня діагностика</h3><p>Тонометри, термометри та інші прилади для дому в одній добірці.</p></div>
            <ArrowUpRight aria-hidden="true" size={19}/>
          </Link>
        </div>
      </div>
    </section>
    <div className="wrap directory-wrap directory-store">
    <HomeProducts/>
    <BrandStrip/>
    <section className="store-section lower-home"><div><span className="eyebrow">ПРО PRIVIVKA</span><h2>Усе для домашнього догляду в одному місці</h2><p>Порівнюйте медтехніку за характеристиками, брендом і ціною. У каталозі є прилади для домашньої діагностики, товари для гігієни й ортопедії.</p><Link href="/info/about" className="text-link">Про магазин <ArrowRight size={17}/></Link></div><div><span className="eyebrow">ВІДГУКИ · ДЕМО</span><h3>«Зручно порівнювати моделі: одразу видно виробника, ціну та наявність».</h3><p>Олена · демонстраційний відгук</p><Link href="/info/reviews" className="text-link">Читати відгуки <ArrowRight size={17}/></Link></div></section>
    <Benefits/>
    </div>
  </main>
}
