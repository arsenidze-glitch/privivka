'use client'
import Image from 'next/image'
import Link from 'next/link'
import { Eye, Heart, Scale, ShoppingBag, Star, Minus, Plus } from 'lucide-react'
import { useState } from 'react'
import { money, products, stockLabel, variantPrice, type Product } from '@/lib/catalog'
import { Overlay } from './store-shell'
import { useStore } from './store-state'

export function Stepper({value,change,min=0}:{value:number;change:(delta:number)=>void;min?:number}){return <div className="stepper"><button type="button" aria-label="Зменшити кількість" disabled={value<=min} onClick={()=>change(-1)}><Minus size={15}/></button><span aria-live="polite">{value}</span><button type="button" aria-label="Збільшити кількість" disabled={value>=99} onClick={()=>change(1)}><Plus size={15}/></button></div>}
export function Rating({product:p}:{product:Product}){return <span className="rating"><Star size={14} fill="currentColor"/><b>{p.rating.toFixed(1)}</b><span>({p.reviews})</span></span>}
export function ProductCard({p,featured=false}:{p:Product;featured?:boolean}){
  const s=useStore(),[quick,setQuick]=useState(false),[variant,setVariant]=useState(p.variants[0]);const qty=s.cart.find(l=>l.id===p.id&&l.variant===variant)?.qty??0
  if (featured) return (
    <article className="product-card zdravix-card">
      <Link className="zdravix-product-image" href={`/product/${p.slug}`} tabIndex={-1} aria-hidden="true">
        <Image src={p.image} fill sizes="(max-width: 560px) 45vw, (max-width: 900px) 44vw, 300px" alt="" />
      </Link>
      <div className="zdravix-card-copy">
        <h2><Link href={`/product/${p.slug}`}>{`${p.brand} ${p.name}`}</Link></h2>
        <p>{p.feature}. {stockLabel[p.stock]}.</p>
        <strong>{money(variantPrice(p,variant))}</strong>
      </div>
      <div className="zdravix-card-actions">
        <button className="zdravix-buy" type="button" disabled={p.stock==='out'} aria-label={`До кошика: ${p.name}`} onClick={()=>s.add(p,variant)}><ShoppingBag size={17}/></button>
        <button type="button" aria-pressed={s.favorites.includes(p.id)} aria-label={`Обране: ${p.name}`} onClick={()=>s.toggle('favorites',p.id)}><Heart size={16} fill={s.favorites.includes(p.id)?'currentColor':'none'}/></button>
        <button type="button" aria-pressed={s.compare.includes(p.id)} aria-label={`Порівняти: ${p.name}`} onClick={()=>s.toggle('compare',p.id)}><Scale size={17}/></button>
      </div>
    </article>
  )
  return <article className="product-card"><div className="product-visual"><Link href={`/product/${p.slug}`} tabIndex={-1} aria-hidden="true"><Image src={p.image} fill sizes="(max-width: 600px) 47vw, (max-width: 1000px) 30vw, 250px" alt=""/></Link>{p.label&&<span className={`product-tag ${p.label.startsWith('−')?'discount':p.label==='Новинка'?'new':''}`}>{p.label}</span>}<div className="card-actions"><button type="button" aria-pressed={s.favorites.includes(p.id)} aria-label={`Обране: ${p.name}`} onClick={()=>s.toggle('favorites',p.id)}><Heart size={17} fill={s.favorites.includes(p.id)?'currentColor':'none'}/></button><button type="button" aria-pressed={s.compare.includes(p.id)} aria-label={`Порівняти: ${p.name}`} onClick={()=>s.toggle('compare',p.id)}><Scale size={16}/></button><button type="button" aria-label={`Швидкий огляд: ${p.name}`} onClick={()=>setQuick(true)}><Eye size={16}/></button></div></div>
  <div className="product-copy"><div className="product-meta"><span>{p.brand}</span><Rating product={p}/></div><Link href={`/product/${p.slug}`} className="product-name">{p.name}</Link><p className="product-feature">{p.feature}</p><div className="product-bottom"><span className={`stock ${p.stock}`}><i/>{stockLabel[p.stock]}</span><div className="price-row"><div>{p.old&&<del>{money(p.old+(variant==='З адаптером'?250:0))}</del>}<strong>{money(variantPrice(p,variant))}</strong></div>{qty?<Stepper value={qty} change={d=>s.quantity(p.id,variant,d)}/>:<button className="button buy-icon" type="button" disabled={p.stock==='out'} aria-label={`До кошика: ${p.name}`} onClick={()=>s.add(p,variant)}><ShoppingBag size={19}/></button>}</div></div></div>
  {quick&&<Overlay title="Швидкий огляд" close={()=>setQuick(false)}><div className="quick-product"><Image src={p.image} width={300} height={256} alt={p.name}/><div><p className="eyebrow">{p.brand}</p><h3>{p.name}</h3><Rating product={p}/><p>{p.feature}</p>{p.variants.length>1&&<label>Модифікація<select value={variant} onChange={e=>setVariant(e.target.value)}>{p.variants.map(v=><option key={v}>{v}</option>)}</select></label>}<strong>{money(variantPrice(p,variant))}</strong><button className="button" disabled={p.stock==='out'} onClick={()=>s.add(p,variant)}>До кошика</button><Link href={`/product/${p.slug}`} className="text-link" onClick={()=>setQuick(false)}>Детальніше про товар</Link></div></div></Overlay>}
  </article>
}
export function ProductGrid({items,mode='grid'}:{items:Product[];mode?:'grid'|'list'|'dense'}){return <div className={`products-grid ${mode}`}>{items.map(p=><ProductCard p={p} key={p.id}/>)}</div>}
export function Recent({exclude}:{exclude?:number}){const s=useStore();const items=s.recent.filter(id=>id!==exclude).map(id=>products.find(p=>p.id===id)).filter((p):p is Product=>!!p);return items.length?<section className="store-section"><h2>Нещодавно переглянуті</h2><ProductGrid items={items.slice(0,5)}/></section>:null}
