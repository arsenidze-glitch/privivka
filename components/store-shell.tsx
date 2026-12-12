'use client'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Activity, ArrowRight, Bandage, ChevronDown, ChevronRight, Heart, HeartPulse, Menu, Phone, Search, ShoppingBag, SlidersHorizontal, Sparkles, Thermometer, UserRound, Wind, X, Scale, House } from 'lucide-react'
import { categories, money, products, searchProducts, stockLabel, variantPrice } from '@/lib/catalog'
import { useStore } from './store-state'

const icons = {heart:HeartPulse,wind:Wind,thermometer:Thermometer,activity:Activity,sparkles:Sparkles,bandage:Bandage}
export function CategoryIcon({name}:{name:keyof typeof icons}) {const Icon=icons[name];return <Icon aria-hidden="true" />}
export function Logo(){return <Link href="/" className="zdravix-logo" aria-label="Zdravix — головна"><Image src="/zdravix.svg" alt="" width={64} height={64}/><span><b>Zdra<span>vix</span></b><small>Ваше здоров’я — наша турбота</small></span></Link>}
const quick=[['Тонометри','/catalog/pressure'],['Інгалятори','/catalog/breathing'],['Термометри','/catalog/temperature'],['Діагностика','/catalog/diagnostics'],['Догляд і гігієна','/catalog/care'],['Ортопедія','/catalog/ortho']]
export function Header(){
  const store=useStore(), router=useRouter(), path=usePathname()
  const [query,setQuery]=useState(''),[focus,setFocus]=useState(false),[menu,setMenu]=useState(false),[active,setActive]=useState<string>('pressure')
  const navRef=useRef<HTMLElement>(null)
  const category=categories.find(x=>x.slug===active)??categories[0]
  useEffect(()=>{setMenu(false);setFocus(false)},[path])
  useEffect(()=>{const close=(e:PointerEvent)=>{if(!navRef.current?.contains(e.target as Node)){setMenu(false);setFocus(false)}};document.addEventListener('pointerdown',close);return()=>document.removeEventListener('pointerdown',close)},[])
  function search(e:FormEvent){e.preventDefault();go(query)}
  function go(q:string){store.remember(q);setFocus(false);router.push(q.trim()?`/search?q=${encodeURIComponent(q.trim())}`:'/catalog')}
  const hits=query.trim()?searchProducts(query).slice(0,4):[]
  return <header ref={navRef} className="header zdravix-header" onKeyDown={e=>{if(e.key==='Escape'){setFocus(false);setMenu(false)}}}>
    <div className="utility"><nav className="wrap zdravix-utility" aria-label="Посилання для покупців">
      <Link href="/info/contacts"><Phone size={14}/> Підтримка</Link>
      <Link href="/account"><UserRound size={14}/> Особистий кабінет</Link>
      <Link href="/favorites"><Heart size={14}/> Закладки ({store.favorites.length})</Link>
      <Link href="/cart"><ShoppingBag size={14}/> Кошик</Link>
      <Link href="/cart"><ArrowRight size={14}/> Оформлення замовлення</Link>
    </nav></div>
    <div className="zdravix-masthead"><div className="wrap zdravix-masthead-row">
      <Logo/>
      <form className="search zdravix-search" role="search" onSubmit={search} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setFocus(false)}}>
        <input aria-label="Пошук по магазину" placeholder="Пошук" value={query} onChange={e=>{setQuery(e.target.value);setFocus(true)}} onFocus={()=>{setFocus(true);setMenu(false)}}/>
        <button type="submit" aria-label="Знайти"><Search size={19}/></button>
        {focus&&<div className="suggestions">{query.trim()?<><small>РЕЗУЛЬТАТИ ПОШУКУ</small>{hits.length?hits.map(p=><Link key={p.id} href={`/product/${p.slug}`} onClick={()=>{store.remember(query);setFocus(false)}}><Image src={p.image} alt="" width={48} height={44}/><span>{p.name}<small>{stockLabel[p.stock]}</small></span><b>{money(p.price)}</b></Link>):<p>Нічого не знайдено. Спробуйте інший запит.</p>}<button type="submit" className="text-link">Усі результати <ArrowRight size={16}/></button></>:<><small>{store.history.length?'НЕДАВНІ ЗАПИТИ':'ПОПУЛЯРНІ ЗАПИТИ'}</small><div className="chips">{(store.history.length?store.history:['Тонометр','Omron','Термометр']).map(q=><button key={q} className="chip" type="button" onClick={()=>{setQuery(q);go(q)}}>{q}</button>)}</div></>}</div>}
      </form>
      <button type="button" className="button zdravix-basket" onClick={()=>store.setDrawer(true)} aria-label={`Кошик: ${store.count}`}><ShoppingBag size={18}/><span>{store.count} шт. ({money(store.total)})</span></button>
    </div></div>
    <nav className="wrap zdravix-nav" aria-label="Категорії товарів">
      <button type="button" aria-expanded={menu} aria-controls={menu?'mega-menu':undefined} onClick={()=>{setMenu(!menu);setFocus(false)}}>Каталог <ChevronDown size={14}/></button>
      {quick.map(([label,url])=><Link key={url} href={url} aria-current={path===url?'page':undefined}>{label}</Link>)}
      <Link href="/offers">Акції</Link>
    </nav>
    {menu&&<div id="mega-menu" className="wrap mega"><div className="mega-list"><Link className="text-link" href="/catalog" onClick={()=>setMenu(false)}>Увесь каталог <ArrowRight size={16}/></Link>{categories.map(c=><button type="button" key={c.slug} className={active===c.slug?'selected':''} onClick={()=>setActive(c.slug)}><CategoryIcon name={c.icon}/>{c.name}<ChevronRight size={16}/></button>)}</div><div className="mega-detail"><Link className="section-heading" href={`/catalog/${category.slug}`} onClick={()=>setMenu(false)}>{category.name}</Link>{category.subs.map(s=><Link key={s} href={`/catalog/${category.slug}?sub=${encodeURIComponent(s)}`} onClick={()=>setMenu(false)}>{s} <ArrowRight size={14}/></Link>)}<Link href={`/catalog/${category.slug}`} className="text-link" onClick={()=>setMenu(false)}>Усі товари категорії</Link></div></div>}
    <nav className="mobile-nav" aria-label="Мобільна навігація"><Link href="/"><House/>Головна</Link><button onClick={()=>{window.scrollTo({top:0});setMenu(!menu)}}><Menu/>Каталог</button><Link href="/favorites"><Heart/>Обране</Link><Link href="/compare"><Scale/>Порівняти</Link><Link href="/cart"><ShoppingBag/>Кошик {store.count||''}</Link></nav>
  </header>
}
export function Overlay({title,close,children,side=false}:{title:string;close:()=>void;children:React.ReactNode;side?:boolean}){
  const ref=useRef<HTMLDialogElement>(null)
  useEffect(()=>{const dialog=ref.current;dialog?.showModal();return()=>dialog?.close()},[])
  return <dialog ref={ref} aria-label={title} className={side?'drawer':'overlay'} onCancel={e=>{e.preventDefault();close()}} onClick={e=>{if(e.target===e.currentTarget)close()}}><div className="dialog-inner"><div className="dialog-title"><h2>{title}</h2><button className="icon-button" type="button" onClick={close} aria-label="Закрити"><X size={21}/></button></div>{children}</div></dialog>
}
export function MiniCart(){const s=useStore();if(!s.drawer)return null;return <Overlay title={`Ваш кошик · ${s.count}`} close={()=>s.setDrawer(false)} side>{s.cart.length?<><div className="mini-lines">{s.cart.map(l=>{const p=products.find(p=>p.id===l.id);return p&&<div className="mini-line" key={`${l.id}-${l.variant}`}><Image src={p.image} alt="" width={72} height={65}/><div><Link href={`/product/${p.slug}`} onClick={()=>s.setDrawer(false)}>{p.name}</Link><small>{l.variant} · {l.qty} шт.</small><b>{money(variantPrice(p,l.variant)*l.qty)}</b></div><button type="button" className="icon-button" onClick={()=>s.remove(l.id,l.variant)} aria-label={`Видалити ${p.name}`}><X size={17}/></button></div>})}</div><div className="summary-line"><span>Разом</span><strong>{money(s.total)}</strong></div><Link className="button" href="/cart" onClick={()=>s.setDrawer(false)}>Перейти до оформлення <ArrowRight size={18}/></Link></>:<div className="empty"><ShoppingBag/><h3>Кошик поки порожній</h3><Link className="button" href="/catalog" onClick={()=>s.setDrawer(false)}>До каталогу</Link></div>}</Overlay>}
const footerGroups = [
  {title:'Інформація', links:[['Доставка та оплата','/info/delivery'],['Новини','/blog'],['Питання та відповіді','/info/faq'],['Про нас','/info/about']]},
  {title:'Служба підтримки', links:[['Контакти','/info/contacts'],['Повернення товару','/info/returns'],['Карта сайту','/sitemap.xml']]},
  {title:'Додатково', links:[['Виробники','/brands'],['Каталог','/catalog'],['Акції','/offers'],['Порівняння','/compare']]},
  {title:'Особистий кабінет', links:[['Особистий кабінет','/account'],['Історія замовлень','/account/orders'],['Закладки','/favorites'],['Сповіщення','/account/notifications']]},
]
export function Footer(){return <footer className="footer zdravix-footer"><div className="wrap footer-grid">{footerGroups.map(group=><div key={group.title}><h2>{group.title}</h2>{group.links.map(([label,href])=><Link href={href} key={href}>{label}</Link>)}</div>)}</div><div className="wrap footer-bottom"><span>© 2026 Zdravix · Демонстраційний магазин</span><Link href="/info/terms">Публічна оферта</Link><Link href="/info/privacy">Конфіденційність</Link></div></footer>}
export function Breadcrumb({title,parent}:{title:string;parent?:[string,string]}){return <nav className="breadcrumbs" aria-label="Хлібні крихти"><Link href="/">Головна</Link><ChevronRight size={14}/>{parent&&<><Link href={parent[1]}>{parent[0]}</Link><ChevronRight size={14}/></>}<span aria-current="page">{title}</span></nav>}
export { SlidersHorizontal }
