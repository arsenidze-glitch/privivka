import Link from 'next/link'
import { ArrowRight, BookOpenText, Grid2X2, HeartPulse, Scale, Search } from 'lucide-react'
import { brands, categories } from '@/lib/catalog'

const popularSearches = ['Тонометр', 'Інгалятор', 'Термометр', 'Пульсоксиметр', 'Omron']

const shortcuts = [
  { label: 'Каталог медтехніки', href: '/catalog', Icon: Grid2X2 },
  { label: 'Домашня діагностика', href: '/offers/home-check', Icon: HeartPulse },
  { label: 'Порівняти товари', href: '/compare', Icon: Scale },
  { label: 'Журнал турботи', href: '/blog', Icon: BookOpenText },
]

const siteSections = [
  ['Усі бренди', '/brands'], ['Доставка й оплата', '/info/delivery'],
  ['Новинки', '/new'], ['Гарантія та повернення', '/info/returns'],
  ['Акції та добірки', '/offers'], ['Часті запитання', '/info/faq'],
  ['Обрані товари', '/favorites'], ['Контакти', '/info/contacts'],
]

export function DirectorySearch() {
  return <section className="directory-hero" aria-labelledby="directory-title">
    <div className="wrap directory-wrap">
      <h1 id="directory-title">Здоров’я починається вдома</h1>
      <p>Знаходьте й порівнюйте медтехніку та товари для щоденного догляду.</p>
      <form className="directory-search" action="/search" method="get" role="search">
        <label htmlFor="directory-query" className="sr-only">Пошук по магазину</label>
        <input id="directory-query" type="search" name="q" placeholder="Назва товару, категорія або бренд" maxLength={150} required/>
        <button type="submit" aria-label="Знайти"><Search aria-hidden="true" size={24}/></button>
      </form>
      <div className="directory-trending"><strong>Популярні запити:</strong>{popularSearches.map(query => <Link href={`/search?q=${encodeURIComponent(query)}`} key={query}>{query}</Link>)}</div>
    </div>
  </section>
}

export function DirectoryShortcuts() {
  return <nav className="directory-shortcuts" aria-label="Швидкі переходи">
    <ul className="wrap directory-wrap">
      {shortcuts.map(({ label, href, Icon }) => <li key={href}><Link href={href}><span><Icon aria-hidden="true" size={37} strokeWidth={1.45}/></span>{label}</Link></li>)}
    </ul>
  </nav>
}

export function DirectoryBrowse() {
  return <div className="directory-browse">
    <div className="wrap directory-wrap directory-columns">
      <nav aria-labelledby="directory-catalog-title">
        <div className="directory-bar"><h2 id="directory-catalog-title">Каталог за категоріями</h2><Link href="/brands">Бренди</Link><Link href="/sale">Знижки</Link></div>
        <ul className="directory-chips">{categories.map(category => <li key={category.slug}><Link href={`/catalog/${category.slug}`}>{category.name}</Link></li>)}</ul>
        <div className="directory-brands"><strong>Популярні бренди:</strong>{brands.slice(0, 4).map(brand => <Link key={brand} href={`/brands/${encodeURIComponent(brand)}`}>{brand}</Link>)}</div>
      </nav>
      <nav aria-labelledby="directory-sections-title">
        <div className="directory-bar"><h2 id="directory-sections-title">Розділи сайту</h2></div>
        <ul className="directory-links">{siteSections.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
      </nav>
    </div>
    <div className="wrap directory-wrap directory-browse-footer"><Link href="/catalog">Переглянути весь каталог <ArrowRight aria-hidden="true" size={16}/></Link></div>
  </div>
}
