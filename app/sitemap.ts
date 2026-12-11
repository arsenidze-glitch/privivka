import type { MetadataRoute } from 'next'
import { brands, categories, info, offers, products } from '@/lib/catalog'
import { published } from '@/lib/cms'
export default async function sitemap():Promise<MetadataRoute.Sitemap>{
  const base='https://privivka.com.ua',posts=await published();
  return ['','/catalog','/brands','/offers','/new','/sale','/blog',...categories.map(c=>`/catalog/${c.slug}`),...products.map(p=>`/product/${p.slug}`),...brands.map(b=>`/brands/${encodeURIComponent(b)}`),...offers.map(o=>`/offers/${o.slug}`),...posts.map(p=>`/blog/${p.slug}`),...Object.keys(info).map(i=>`/info/${i}`)].map(path=>({url:`${base}${path}`}))
}
