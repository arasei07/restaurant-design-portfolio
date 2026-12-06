import { Demo, Photo, Visit } from './shared'
export default function Italian(){return <article className="italian">
 <header className="lumina-header"><a href="#top" className="lumina-brand"><img src="/lumina.svg" alt="" width="41" height="41"/><span>TRATTORIA <b>LUMINA</b></span></a><nav aria-label="ルミナ"><a href="#story">CONCEPT</a><a href="#menu">MENU</a><a href="#gallery">GALLERY</a><a href="#access">ACCESS</a></nav><a className="lumina-outline" href="#reservation">RESERVATION</a></header>
 <section className="lumina-hero"><Photo shop="italian" name="hero" alt="照明の灯った店内と、木の食卓に置いたラグーパスタとワイン" eager/><div><p>TRATTORIA LUMINA</p><h1>おいしい時間を、<br/>大切な人と。</h1><p className="lumina-copy">気取らず、ゆっくり、食卓を囲む。<br/>あたたかな灯りのカジュアルイタリアン。</p><a className="lumina-button" href="#menu">メニューを見る</a></div></section>
 <section id="story" className="lumina-editorial inset" data-reveal><Photo shop="italian" name="interior" alt="深緑のソファが並ぶダイニング"/><div><p className="lumina-label">CONCEPT</p><h2>いつもの日も、特別な日も。</h2><p>焼きたてのピッツァを分け合い、会話の合間にワインをひとくち。ルミナは、食卓を囲む時間そのものを楽しむためのトラットリアです。</p><p>バジルの香り、トマトの酸味、こんがりと焼いた生地。食材の持ち味を大切に、最後のひとくちまで楽しめる一皿を目指します。</p></div></section>
 <section id="menu" className="lumina-menu" data-reveal><div className="inset"><p className="lumina-label">SIGNATURE DISHES</p><h2>ルミナのおすすめ</h2><div className="lumina-dishes">
  {[['pasta','牛肉のラグー タリアテッレ','¥1,680'],['pizza','マルゲリータ','¥1,580'],['steak','牛ステーキ ローズマリー風味','¥2,780']].map(([im,name,price])=><figure key={im}><Photo shop="italian" name={im} alt={name}/><figcaption><strong>{name}</strong><span>{price}</span></figcaption></figure>)}
 </div><div className="lumina-courses"><div><h3>Lunch</h3><p>パスタと季節のサラダ　¥1,980</p></div><div><h3>Dinner</h3><p>前菜・メイン・ドルチェ　¥4,500</p></div></div></div></section>
 <section id="gallery" className="inset lumina-gallery" data-reveal><div><p className="lumina-label">THE DINING ROOM</p><h2>ルミナの風景</h2></div><Photo shop="italian" name="table" alt="窓辺に整えたふたり用のテーブル"/><Photo shop="italian" name="counter" alt="木製のカウンター席"/></section>
 <Visit name="TRATTORIA LUMINA"><div id="reservation"><h3>ご予約について</h3><p>予約案内のデモです。実際の予約や情報送信は行いません。</p></div></Visit><Demo name="TRATTORIA LUMINA"/>
 </article>}
