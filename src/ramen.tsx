import { Demo, Photo, Visit } from './shared'
export default function Ramen(){return <article className="ramen">
 <header className="homura-header"><a href="#top"><small>麺処</small> 焔</a><nav aria-label="麺処 焔"><a href="#menu">お品書き</a><a href="#craft">こだわり</a><a href="#access">店舗情報</a></nav></header>
 <section className="homura-hero"><Photo shop="ramen" name="hero" alt="黒い丼に盛った湯気の立つ醤油ラーメン" eager/><div><h1>一杯に、<br/>すべてを。</h1><p>スープ、麺、チャーシュー。<br/>丼の中で、ひとつになる。</p><a href="#menu">お品書き</a></div></section>
 <section id="menu" className="homura-menu inset" data-reveal><h2>焔の一杯</h2><div className="homura-grid">{[['hero','特製 焔らーめん','¥1,250'],['soy','醤油らーめん','¥900'],['miso','味噌らーめん','¥980'],['spicy','辛味噌らーめん','¥1,080']].map(([im,n,p])=><figure key={im}><Photo shop="ramen" name={im} alt={n}/><figcaption><b>{n}</b><span>{p}</span></figcaption></figure>)}</div><p className="homura-toppings">トッピング　味玉 ¥150 ／ 海苔 ¥120 ／ チャーシュー ¥350</p></section>
 <section id="craft" className="homura-craft" data-reveal><div className="inset"><h2>何ひとつ、脇役はない。</h2><div>{[['hero','スープ','最初に広がる香りと、あとを引くコク。'],['noodles','麺','スープを連れてくる、しなやかな口当たり。'],['pork','チャーシュー','噛むほどに、肉の旨みがほどける。']].map(([im,n,p])=><figure key={im}><Photo shop="ramen" name={im} alt={n}/><figcaption><b>{n}</b><p>{p}</p></figcaption></figure>)}</div></div></section><Visit name="麺処 焔"/><Demo name="麺処 焔"/>
 </article>}
