import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, CircleAlert, PackageCheck } from 'lucide-react'
import { Content } from 'v0-cms/react'
import { CatalogView } from '@/components/catalog-view'
import { ProductDetail } from '@/components/product-detail'
import { Checkout } from '@/components/checkout'
import { Account, SavedItems } from '@/components/customer-pages'
import { Breadcrumb } from '@/components/store-shell'
import { brands, categories, info, offers, products, searchProducts } from '@/lib/catalog'
import { cms, published } from '@/lib/cms'

type Props={params:Promise<{section:string[]}>;searchParams:Promise<Record<string,string|string[]|undefined>>}
const first=(p:string|string[]|undefined)=>typeof p==='string'?p:Array.isArray(p)?p[0]:undefined
const pages:Record<string,string>={catalog:'Каталог медтехніки',search:'Результати пошуку',favorites:'Обране',compare:'Порівняння',cart:'Кошик',account:'Кабінет',brands:'Бренди',offers:'Акції',new:'Новинки',sale:'Розпродаж',blog:'Журнал турботи',checkout:'Демонстраційне замовлення'}
export async function generateMetadata({params}:Props):Promise<Metadata>{const [group,slug]=(await params).section;const title=(group==='product'?products.find(p=>p.slug===slug)?.name:group==='catalog'&&slug?categories.find(c=>c.slug===slug)?.name:group==='info'?info[slug]?.title:group==='brands'&&slug?brands.find(b=>b===slug):group==='offers'&&slug?offers.find(o=>o.slug===slug)?.title:group==='blog'&&slug?(await cms.getEntry('blog',slug))?.data.title:pages[group])??'Сторінку не знайдено';return {title,...(['account','cart','checkout','favorites','compare','search'].includes(group)?{robots:{index:false,follow:false}}:{})}}

export default async function StoreRoute({params,searchParams}:Props){const {section}=await params;const [group,slug,extra]=section;const search=await searchParams;if(section.length>3)notFound();
  if(group==='catalog'&&!extra){const cat=categories.find(c=>c.slug===slug);const sub=first(search.sub)||'';if((slug&&!cat)||(sub&&!cat?.subs.some(s=>s===sub)))notFound();return <CatalogView key={`${slug||''}:${sub}`} title={cat?.name??pages.catalog} category={cat?.slug} sub={sub} items={products.filter(p=>(!cat||p.category===cat.slug)&&(!sub||p.sub===sub))}/>}
  if(group==='product'&&!extra){const p=products.find(p=>p.slug===slug);if(!p)notFound();return <ProductDetail key={p.id} p={p}/>}
  if(group==='search'&&!slug){const query=(first(search.q)||'').slice(0,150);return <CatalogView key={query} title={pages.search} query={query} items={searchProducts(query)}/>}
  if(group==='new'&&!slug)return <CatalogView title={pages.new} items={products.filter(p=>p.label==='Новинка')}/>
  if(group==='sale'&&!slug)return <CatalogView title={pages.sale} items={products.filter(p=>p.old)}/>
  if(group==='cart'&&!slug)return <Checkout/>
  if((group==='favorites'||group==='compare')&&!slug)return <SavedItems kind={group}/>
  if(group==='account'&&(!slug||['orders','recent','profile','addresses','rewards','notifications','sign-in','sign-up','reset'].includes(slug))&&(!extra||(slug==='orders'&&/^PV-\d{7}$/.test(extra))))return <Account key={`${slug}:${extra}`} tab={slug} orderId={extra}/>
  if(group==='checkout'&&!extra&&(slug==='success'||slug==='failed')){const success=slug==='success';const id=first(search.id);return <Frame title={success?'Демо-замовлення прийнято':'Оплату не завершено'}><div className="empty">{success?<PackageCheck/>:<CircleAlert/>}<h2>{success&&id&&/^PV-\d{7}$/.test(id)?`Замовлення ${id}`:success?'Оформлення завершено':'Тестовий платіж відхилено'}</h2><p>{success?'Гроші не списано. Товари не будуть відправлені.':'Кошик збережено. Поверніться до оформлення та змініть спосіб оплати.'}</p><div className="row-wrap"><Link className="button" href={success?'/account/orders':'/cart'}>{success?'Мої тестові замовлення':'Повернутися до кошика'} <ArrowRight size={17}/></Link><Link className="button outline" href="/catalog">До каталогу</Link></div></div></Frame>}
  if(group==='brands'&&!extra){if(slug){if(!brands.includes(slug))notFound();return <CatalogView title={slug} items={products.filter(p=>p.brand===slug)}/>};return <Frame title={pages.brands}><section className="store-section brand-strip">{brands.map(b=><Link href={`/brands/${encodeURIComponent(b)}`} key={b}>{b}</Link>)}</section></Frame>}
  if(group==='offers'&&!extra){if(slug){const offer=offers.find(o=>o.slug===slug);if(!offer)notFound();return <CatalogView title={offer.title} items={products.filter(p=>offer.slug==='home-check'?['pressure','diagnostics','temperature'].includes(p.category):p.category===offer.category)}/>};return <Frame title={pages.offers}><div className="store-section editorial-grid">{offers.map(o=><Link className="offer-card" key={o.slug} href={`/offers/${o.slug}`}><span className="eyebrow">Добірка Privivka</span><h2>{o.title}</h2><p>{o.description}</p><span className="text-link">Переглянути <ArrowRight size={17}/></span></Link>)}</div><div className="row-wrap"><Link className="button outline" href="/new">Новинки</Link><Link className="button" href="/sale">Розпродаж</Link></div></Frame>}
  if(group==='blog'&&!extra){if(slug){const post=await cms.getEntry('blog',slug);if(!post||post.data.status!=='published')notFound();return <Frame title={post.data.title} parent={['Журнал','/blog']}><article className="store-section panel prose"><p className="eyebrow">{post.data.tags?.[0]||'Журнал'}</p><p>{post.data.description}</p>{post.data.image&&<div className="editorial-image" style={{borderRadius:8,overflow:'hidden'}}><Image src={post.data.image} alt="" fill sizes="(max-width:650px) 95vw, 700px"/></div>}<Content markdown={post.body}/><Link href="/catalog" className="text-link">Порівняти товари в каталозі <ArrowRight size={17}/></Link></article></Frame>};return <Frame title={pages.blog}><p>Як порівнювати прилади та облаштувати простір для домашнього догляду.</p><div className="store-section editorial-grid">{(await published()).map(post=><Link key={post.slug} href={`/blog/${post.slug}`}><div className="editorial-image">{post.data.image&&<Image src={post.data.image} alt="" fill sizes="(max-width:650px) 95vw, 600px"/>}</div><div><span className="eyebrow">{post.data.tags?.[0]}</span><h3>{post.data.title}</h3><p>{post.data.description}</p></div><ArrowRight size={20}/></Link>)}</div></Frame>}
  if(group==='info'&&slug&&!extra&&Object.hasOwn(info,slug)){const item=info[slug];return <Frame title={item.title}><div className="store-section prose">{item.sections.map(([title,copy])=>slug==='faq'?<details key={title} className="panel"><summary>{title}</summary><p>{copy}</p></details>:<section key={title} className="panel"><h2>{title}</h2><p>{copy}</p></section>)}{slug==='contacts'&&<a className="text-link" href="mailto:hello@privivka.com.ua">hello@privivka.com.ua <ArrowRight size={17}/></a>}</div></Frame>}
  notFound()
}
function Frame({title,children,parent}:{title:string;children:React.ReactNode;parent?:[string,string]}){return <main className="wrap inner-page"><Breadcrumb title={title} parent={parent}/><h1 className="page-title">{title}</h1>{children}</main>}
