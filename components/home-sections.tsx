'use client'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, BadgeCheck, Headphones, PackageCheck, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import { brands, categories, products } from '@/lib/catalog'
import { CategoryIcon } from './store-shell'
import { ProductGrid, Recent } from './product-card'
import { useStore } from './store-state'

export function Categories(){return <nav className="fieldbook-index" aria-labelledby="fieldbook-index-title">
  <div className="index-heading"><h2 id="fieldbook-index-title">Розділи</h2><span>{categories.length} категорій</span></div>
  <ol>{categories.map((c,i)=><li key={c.slug}><Link href={`/catalog/${c.slug}`}><span className="index-number" aria-hidden="true">{String(i+1).padStart(2,'0')}</span><CategoryIcon name={c.icon}/><strong>{c.name}</strong><ArrowUpRight aria-hidden="true" size={17}/></Link></li>)}</ol>
  <div className="index-end"><Link className="index-all" href="/catalog">Увесь каталог <ArrowRight size={18}/></Link><Link className="index-sale" href="/sale"><span>Вигідна добірка<strong>Товари зі знижками</strong></span><ArrowUpRight size={23}/></Link></div>
</nav>}
const selections=['Хіти продажу','Новинки','Зі знижками','Для вас'] as const
export function HomeProducts(){const [tab,setTab]=useState(0);const s=useStore();const pref=products.find(p=>p.id===s.recent[0])?.category;const list=tab===0?products.slice(0,5):tab===1?products.filter(p=>p.label==='Новинка'):tab===2?products.filter(p=>p.old):[...products].sort((a,b)=>Number(b.category===pref)-Number(a.category===pref)||b.rating-a.rating);return <><section className="store-section fieldbook-selection" aria-labelledby="selection-title"><div className="section-row"><h2 id="selection-title">Вибір покупців</h2><Link className="text-link" href={['/catalog','/new','/sale','/catalog'][tab]}>Усі товари <ArrowRight size={17}/></Link></div><div className="selection-layout"><div className="selection-controls" role="group" aria-label="Добірки товарів">{selections.map((t,i)=><button key={t} type="button" aria-pressed={tab===i} onClick={()=>setTab(i)}>{t}<ArrowRight size={17}/></button>)}</div><ProductGrid items={list.slice(0,5)}/></div></section><Recent/></>}
export function Benefits(){return <div className="benefits">{[[BadgeCheck,'Перевірені бренди','Зрозумілі характеристики'],[PackageCheck,'Доставка по Україні','До відділення або кур’єром'],[ShieldCheck,'Гарантія виробника','Для моделей з гарантією'],[Headphones,'Підтримка','Допоможемо порівняти']].map(([Icon,title,sub])=>{const C=Icon as typeof BadgeCheck;return <Link key={String(title)} href={title==='Доставка по Україні'?'/info/delivery':title==='Гарантія виробника'?'/info/returns':title==='Підтримка'?'/info/contacts':'/brands'}><C size={22}/><span><b>{String(title)}</b><small>{String(sub)}</small></span></Link>})}</div>}
export function BrandStrip(){return <section className="store-section"><div className="section-row"><h2>Популярні бренди</h2><Link className="text-link" href="/brands">Усі бренди <ArrowRight size={17}/></Link></div><div className="brand-strip">{brands.map(b=><Link href={`/brands/${encodeURIComponent(b)}`} key={b}>{b}</Link>)}</div></section>}
