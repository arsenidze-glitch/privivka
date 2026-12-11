'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { products, type Product, variantPrice } from '@/lib/catalog'

type Line = {id:number; variant:string; qty:number}
type Order = {id:string; lines:Line[]; total:number; created:string}
type Store = { cart:Line[]; favorites:number[]; compare:number[]; recent:number[]; history:string[]; orders:Order[]; city:string }
const empty:Store = {cart:[],favorites:[],compare:[],recent:[],history:[],orders:[],city:'Київ'}
const key = 'privivka-demo-v1'
type Api = Store & { ready:boolean; count:number; total:number; drawer:boolean; setDrawer:(open:boolean)=>void; note:string; notify:(message:string)=>void; quantity:(id:number,variant:string,delta:number)=>void; remove:(id:number,variant:string)=>void; add:(p:Product,variant?:string,qty?:number)=>void; toggle:(kind:'favorites'|'compare',id:number)=>void; view:(id:number)=>void; remember:(q:string)=>void; cityChange:(city:string)=>void; order:(total:number)=>string; repeat:(lines:Line[])=>void }
const Context = createContext<Api|null>(null)
export function StoreProvider({children}:{children:ReactNode}) {
  const [store,set] = useState(empty)
  const [ready,setReady] = useState(false)
  const [drawer,setDrawer] = useState(false)
  const [note,notify] = useState('')
  useEffect(()=>{try{const raw=localStorage.getItem(key);if(raw)set({...empty,...JSON.parse(raw)})}catch{}setReady(true)},[])
  useEffect(()=>{if(ready)try{localStorage.setItem(key,JSON.stringify(store))}catch{}},[ready,store])
  useEffect(()=>{if(!note)return;const timer=setTimeout(()=>notify(''),3200);return()=>clearTimeout(timer)},[note])
  const quantity:Api['quantity']=(id,variant,delta)=>set(s=>{const existing=s.cart.find(x=>x.id===id&&x.variant===variant);const qty=Math.max(0,Math.min(99,(existing?.qty??0)+delta));return {...s,cart:existing?s.cart.map(x=>x===existing?{...x,qty}:x).filter(x=>x.qty):qty?[...s.cart,{id,variant,qty}]:s.cart}})
  const total=store.cart.reduce((sum,line)=>{const p=products.find(x=>x.id===line.id);return sum+(p?variantPrice(p,line.variant)*line.qty:0)},0)
  const value:Api={...store,ready,drawer,setDrawer,note,notify,quantity,total,count:store.cart.reduce((n,l)=>n+l.qty,0),remove:(id,variant)=>set(s=>({...s,cart:s.cart.filter(l=>l.id!==id||l.variant!==variant)})),add:(p,v=p.variants[0],q=1)=>{if(p.stock!=='out'){quantity(p.id,v,q);notify('Товар додано до кошика')}},toggle:(kind,id)=>set(s=>({...s,[kind]:s[kind].includes(id)?s[kind].filter(x=>x!==id):[...s[kind],id]})),view:id=>set(s=>({...s,recent:[id,...s.recent.filter(x=>x!==id)].slice(0,8)})),remember:q=>{if(q.trim())set(s=>({...s,history:[q.trim(),...s.history.filter(x=>x!==q.trim())].slice(0,5)}))},cityChange:city=>set(s=>({...s,city})),order:total=>{const id=`PV-${Date.now().toString().slice(-7)}`;set(s=>({...s,cart:[],orders:[{id,lines:s.cart,total,created:new Date().toISOString()},...s.orders]}));return id},repeat:lines=>{for(const l of lines){const p=products.find(p=>p.id===l.id);if(p&&p.stock!=='out')quantity(l.id,l.variant,l.qty)}notify('Доступні товари додано до кошика')}}
  return <Context.Provider value={value}>{children}<div aria-live="polite" className={note?'toast':'sr-only'}>{note}</div></Context.Provider>
}
export function useStore(){const ctx=useContext(Context);if(!ctx)throw new Error('Missing StoreProvider');return ctx}
