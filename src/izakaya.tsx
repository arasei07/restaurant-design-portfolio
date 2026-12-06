import { Demo, Photo, Visit } from './shared'
export default function Izakaya(){return <article className="izakaya">
 <header className="yoi-header"><a href="#top" className="yoi-logo">酒と肴 よいどころ</a><nav aria-label="よいどころ"><a href="#story">店のこと</a><a href="#menu">お品書き</a><a href="#access">店案内</a></nav></header>
 <section className="yoi-hero"><div><p className="stamp" aria-hidden="true">酒</p><h1>今日も一日、<br/>おつかれさま。</h1></div><Photo shop="izakaya" name="entrance" alt="赤提灯と暖簾が迎える居酒屋の入口" eager/></section>
 <section id="story" className="yoi-story inset" data-reveal><div><h2>暖簾の先に、いつもの一杯。</h2><p>焼き台から聞こえる音と、木のカウンターのぬくもり。仕事帰りにふらっと寄って、気の合う仲間と一皿ずつ。肩の力を抜いて過ごせる酒場です。</p></div><Photo shop="izakaya" name="room" alt="木のカウンターに照明が灯る居酒屋"/></section>
 <section id="menu" className="yoi-menu" data-reveal><div className="inset"><h2>本日のおすすめ</h2><div className="yoi-photos">{[['yakitori','炭火焼き鳥'],['sashimi','刺身盛り'],['karaage','鶏の唐揚げ']].map(([im,n])=><figure key={im}><Photo shop="izakaya" name={im} alt={n}/><figcaption>{n}</figcaption></figure>)}</div><div className="yoi-strips">{[['焼き鳥五本盛り','¥980'],['刺身三種盛り','¥1,280'],['鶏の唐揚げ','¥680'],['角ハイボール','¥520'],['宴会コース','¥3,800']].map(([n,p])=><div key={n}><h3>{n}</h3><p>{p}</p></div>)}</div><p className="yoi-note">宴会コースは、焼き物・刺身・揚げ物を囲むお品書きの一例です。</p></div></section><Visit name="酒と肴 よいどころ"/><Demo name="酒と肴 よいどころ"/>
 </article>}
