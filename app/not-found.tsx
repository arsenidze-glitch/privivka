import Link from 'next/link'
import { ArrowRight, SearchX } from 'lucide-react'
export default function NotFound(){return <main className="wrap inner-page"><section className="empty"><SearchX/><span className="eyebrow font-mono">ПОМИЛКА 404</span><h1 className="page-title">Сторінку не знайдено</h1><p>Можливо, посилання застаріло. Поверніться на головну або знайдіть потрібний товар у каталозі.</p><div className="row-wrap"><Link className="button outline" href="/">На головну</Link><Link className="button" href="/catalog">До каталогу <ArrowRight size={17}/></Link></div></section></main>}
