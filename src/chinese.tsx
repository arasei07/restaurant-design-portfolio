import { Demo, Photo, Visit } from './shared'
export default function Chinese(){return <article className="chinese">
 <header className="china-header"><a href="#story">お店のこと</a><a href="#top" className="china-seal">華龍楼</a><a href="#menu">お品書き</a><a href="#access">店舗情報</a></header>
 <section className="china-hero"><div><p className="china-wordmark">華龍楼</p><p className="china-reading">かりゅうろう</p><h1>香り立つ、<br/>本格中華の味わい。</h1></div><div className="china-moon"><Photo shop="chinese" name="mapo" alt="湯気が立つ四川麻婆豆腐" eager/></div><a className="china-button" href="#menu">お品書きを見る</a></section>
 <section id="story" className="china-story inset" data-reveal><h2>香り、火入れ、食卓のにぎわい。</h2><p>花椒の香り、蒸したての点心、強火で仕上げる炒飯。香りと食感の違いを、一卓で楽しめる中華料理を目指します。</p></section>
 <section id="menu" className="china-menu inset" data-reveal><h2>華龍楼のお品書き</h2><div className="china-grid">{[['mapo','四川麻婆豆腐','¥1,280'],['dumpling','小籠包','¥780'],['rice','黄金炒飯','¥1,080'],['shrimp','海老のチリソース','¥1,480'],['dimsum','点心盛り合わせ','¥1,280']].map(([im,n,p])=><figure key={im}><Photo shop="chinese" name={im} alt={n}/><figcaption><b>{n}</b><span>{p}</span></figcaption></figure>)}</div><div className="china-course"><h3>華龍楼コース</h3><p>前菜、点心、海老料理、炒飯、甘味　¥4,200</p></div></section>
 <section className="china-room"><Photo shop="chinese" name="room" alt="赤い格子と温かな照明のダイニング"/><div><h2>食卓を囲むひととき</h2><p>赤い格子と真鍮の照明。食事と会話が自然に弾む空間をイメージしました。</p></div></section><Visit name="華龍楼"/><Demo name="華龍楼"/>
 </article>}
