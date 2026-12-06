import { useEffect, type ReactNode } from 'react'
export const sitePath = (path: string) => import.meta.env.BASE_URL + path.replace(/^\//, '')
export const pages = [
 {id:'italian',name:'ITALIAN',path:'/'},{id:'cafe',name:'CAFE',path:'/cafe/'},{id:'chinese',name:'CHINESE',path:'/chinese/'},
 {id:'izakaya',name:'IZAKAYA',path:'/izakaya/'},{id:'ramen',name:'RAMEN',path:'/ramen/'},{id:'creative',name:'CREATIVE',path:'/creative/'},
] as const
export type Page = typeof pages[number]['id']

export function Switcher({page}:{page:Page}) {
 const index=pages.findIndex(item=>item.id===page)
 const current=pages[index]
 const select=(compact=false)=>pages.map((item,i)=><a key={item.id} href={sitePath(item.path)} aria-current={item.id===page?'page':undefined}>{String(i+1).padStart(2,'0')} {item.name}{compact && item.id===page ? '（表示中）':''}</a>)
 return <aside className="portfolio-switch" aria-label="ポートフォリオ切り替え">
  <nav className="portfolio-wide" aria-label="ポートフォリオ">{select()}</nav>
  <details className="portfolio-compact"><summary>{String(index+1).padStart(2,'0')} {current.name} <span>デザイン切り替え</span></summary><nav aria-label="ポートフォリオ">{select(true)}</nav></details>
  <a className="portfolio-creative" href={sitePath('/creative/')} aria-current={page==='creative'?'page':undefined}>制作サービス</a>
 </aside>
}

export function Neighbors({page}:{page:Page}) {
 const i=pages.findIndex(item=>item.id===page)
 const prev=pages[(i+pages.length-1)%pages.length]
 const next=pages[(i+1)%pages.length]
 return <nav className="portfolio-neighbors" aria-label="前後のデザイン"><a href={sitePath(prev.path)}>前のデザイン <strong>{prev.name}</strong></a><a href={sitePath(next.path)}>次のデザイン <strong>{next.name}</strong></a></nav>
}

export function Photo({shop,name,alt,eager=false}:{shop:Page;name:string;alt:string;eager?:boolean}) {
 return <img src={sitePath(`/images/${shop}/${name}.jpg`)} alt={alt} loading={eager?'eager':'lazy'} decoding={eager?'auto':'async'} fetchPriority={eager?'high':'auto'} />
}

export function Visit({name,children}:{name:string;children?:ReactNode}) {
 return <section id="access" className="visit" data-reveal><div><h2>店舗情報・アクセス</h2><p className="visit-brand">{name}</p><p>所在地・営業時間・定休日・電話番号・交通案内は、正式情報確認後に掲載します。</p>{children}</div></section>
}
export function Demo({name}:{name:string}){return <footer className="shop-footer"><strong>{name}</strong><p>架空の店舗を想定した制作サンプルです。写真・メニュー・価格はイメージです。</p><a href="#top">ページトップへ</a></footer>}
export function Reveal() {
 useEffect(()=>{
  if (!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){entry.target.classList.remove('pending');observer.unobserve(entry.target)}},{rootMargin:'25px'})
  document.querySelectorAll('[data-reveal]').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight) el.classList.add('pending');observer.observe(el)})
  return ()=>observer.disconnect()
 },[])
 return null
}
