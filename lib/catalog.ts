export const categories = [
  { slug: 'pressure', name: 'Тонометри', icon: 'heart', subs: ['Автоматичні', 'Плечові'] },
  { slug: 'breathing', name: 'Інгалятори', icon: 'wind', subs: ['Компресорні', 'Мембранні'] },
  { slug: 'temperature', name: 'Термометри', icon: 'thermometer', subs: ['Інфрачервоні', 'Електронні'] },
  { slug: 'diagnostics', name: 'Діагностика', icon: 'activity', subs: ['Пульсоксиметри', 'Ваги'] },
  { slug: 'care', name: 'Догляд і гігієна', icon: 'sparkles', subs: ['Догляд за зубами', 'Іригатори'] },
  { slug: 'ortho', name: 'Ортопедія', icon: 'bandage', subs: ['Бандажі', 'Аптечки'] },
] as const

export type Product = { id: number; slug: string; name: string; brand: string; category: string; sub: string; image: string; price: number; old?: number; label?: string; rating: number; reviews: number; feature: string; stock: 'in' | 'order' | 'out'; variants: string[] }
const items: [string,string,string,string,number,number|undefined,string|undefined,string,Product['stock']][] = [
  ['Тонометр автоматичний M2 Basic','Omron','pressure','Автоматичні',1699,1999,'Хіт продажу','Манжета 22–32 см','in'],
  ['Інгалятор компресорний MED-120','B.Well','breathing','Компресорні',1499,1799,'−17%','Доросла й дитяча маски','in'],
  ['Термометр безконтактний NC 200','Microlife','temperature','Інфрачервоні',1199,undefined,'Новинка','Безконтактне вимірювання','in'],
  ['Пульсоксиметр універсальний PO 30','Beurer','diagnostics','Пульсоксиметри',949,1099,'−14%','Кольоровий дисплей','in'],
  ['Ваги діагностичні BF 700','Beurer','diagnostics','Ваги',1899,2199,undefined,'Скляна платформа','in'],
  ['Електрична зубна щітка Daily Clean','Oral-B','care','Догляд за зубами',1369,undefined,'Новинка','Змінна насадка','in'],
  ['Термометр електронний MT 3001','Microlife','temperature','Електронні',219,269,undefined,'Звуковий сигнал','in'],
  ['Бандаж на коліно Active Support','MedTextile','ortho','Бандажі',659,undefined,undefined,'Еластична фіксація','in'],
  ['Аптечка домашня Compact','MedTextile','ortho','Аптечки',489,599,undefined,'Компактний органайзер','in'],
  ['Тонометр плечовий PRO-35','B.Well','pressure','Плечові',1399,undefined,undefined,'Великий РК-дисплей','order'],
  ['Інгалятор мембранний MicroAir','Omron','breathing','Мембранні',2899,3299,'Новинка','Портативний формат','out'],
  ['Іригатор портативний Aquajet','B.Well','care','Іригатори',1799,undefined,'Новинка','Два режими подачі води','order'],
]
export const products: Product[] = items.map(([name,brand,category,sub,price,old,label,feature,stock],i) => ({id:i+1,slug:`${brand.toLowerCase().replace(/[^a-z]/g,'')}-${i+1}`,name,brand,category,sub,image:`/product-${i+1}.webp`,price,old,label,feature,stock,rating:[4.9,4.8,4.9,4.7,4.8,4.9][i%6],reviews:[48,32,21,19,16,14,12,8,9,7,6,4][i],variants:i===0 ? ['Стандарт','З адаптером'] : i===7 ? ['M','L','XL'] : i===5 ? ['Білий','Блакитний'] : ['Стандарт']}))
export const brands = [...new Set(products.map(p=>p.brand))]
export const money = (n:number) => `${new Intl.NumberFormat('uk-UA').format(n)} ₴`
export const stockLabel = {in:'В наявності',order:'Під замовлення',out:'Немає в наявності'}
export const variantPrice = (p:Product,v:string) => p.price + (v==='З адаптером' ? 250 : 0)
export const searchProducts = (query:string) => { const q=query.toLocaleLowerCase().trim(); return products.filter(p=>q.split(/\s+/).every(word=>`${p.name} ${p.brand} ${p.sub} ${categories.find(c=>c.slug===p.category)?.name}`.toLocaleLowerCase().includes(word))) }
export const offers = [{slug:'home-check',title:'Домашня діагностика',description:'Добірка приладів для щоденного контролю показників.',category:'pressure'},{slug:'smart-care',title:'Турбота щодня',description:'Знижки на товари для гігієни та домашнього догляду.',category:'care'}]
export const info: Record<string,{title:string; sections:[string,string][]}> = {
  about:{title:'Про Privivka',sections:[['Турбота у вашому ритмі','Privivka — демонстраційна вітрина медтехніки, домашньої діагностики та товарів для щоденного догляду. Тут можна порівняти характеристики, зібрати кошик і пройти тестове оформлення.']]},
  contacts:{title:'Контакти',sections:[['Служба підтримки','Для демонстраційних запитань: hello@privivka.com.ua. Пн–Пт, 09:00–18:00. Контакти наведено як приклад оформлення.']]},
  delivery:{title:'Доставка й оплата',sections:[['Нова пошта','У демо можна обрати відділення або кур’єрську доставку. Вартість розраховується в кошику.'],['Оплата','Доступні демонстраційні сценарії післяплати, успішної та неуспішної онлайн-оплати. Реальні платежі не проводяться.']]},
  returns:{title:'Гарантія та повернення',sections:[['Гарантія виробника','Умови залежать від конкретної моделі й виробника. Перед реальною покупкою перевіряйте гарантійні документи.'],['Повернення','Ця вітрина не приймає реальні замовлення. Наведені умови не є публічною офертою.']]},
  reviews:{title:'Відгуки про магазин',sections:[['Олена · демонстраційний відгук','Зручно порівнювати моделі: одразу видно виробника, ціну та наявність.'],['Максим · демонстраційний відгук','Знайшов термометр через пошук і оформив тестове замовлення без реєстрації.']]},
  faq:{title:'Часті запитання',sections:[['Чи можна зробити реальне замовлення?','Ні. Цей сайт демонструє інтерфейс магазину.'],['Чи є промокод для демо?','Введіть CARE10 у кошику, щоб отримати демонстраційну знижку 10%.'],['Які дані зберігаються?','Кошик, вибране, порівняння та історія переглядів зберігаються у цьому браузері.']]},
  terms:{title:'Публічна оферта',sections:[['Статус демонстрації','Цей сайт не є офертою і не укладає договорів купівлі-продажу. Ціни та наявність наведено для демонстрації.']]},
  privacy:{title:'Політика конфіденційності',sections:[['Дані у браузері','Стан кошика та списків зберігається на цьому пристрої. Контактні поля тестового оформлення не передаються на сервер. Не вводьте справжні персональні або платіжні дані.']]},
}
