import { pages, Photo, sitePath, type Page } from './shared'
type Concept = {kind:string; heading:string; brand:string; title:string; action:string; shop:Page; image:string; alt:string}
const concepts:Concept[]=[
 {kind:'food',heading:'飲食店・カフェ',brand:'TABLE & TASTE',title:'今日を、食卓から。',action:'メニューを見る',shop:'italian',image:'pasta',alt:'ラグーパスタ'},
 {kind:'salon',heading:'美容室・サロン',brand:'nue salon',title:'わたしに、余白を。',action:'メニュー',shop:'creative',image:'salon',alt:'白を基調とした美容室'},
 {kind:'fashion',heading:'アパレル・ファッション',brand:'FORMA',title:'FORM IN MOTION',action:'COLLECTION',shop:'creative',image:'fashion',alt:'モノクロームのファッション'},
 {kind:'sport',heading:'スポーツジム・フィットネス',brand:'GRIT',title:'BUILD YOUR POWER',action:'PROGRAM',shop:'creative',image:'gym',alt:'トレーニング中の人物'},
 {kind:'hotel',heading:'ホテル・旅館',brand:'山静庵',title:'山に抱かれ、ほどける。',action:'客室を見る',shop:'creative',image:'inn',alt:'山間の旅館'},
 {kind:'property',heading:'不動産',brand:'YORI ESTATE',title:'暮らしの、その先へ。',action:'住まいを探す',shop:'creative',image:'house',alt:'明るい外壁の住宅'},
 {kind:'company',heading:'企業・コーポレート',brand:'FIELD & CO.',title:'ともに、次をつくる。',action:'事業紹介',shop:'creative',image:'studio',alt:'明るい作業環境'},
 {kind:'event',heading:'イベント・キャンペーン',brand:'NIGHT MARKET',title:'街の夜が、はじまる。',action:'開催情報',shop:'izakaya',image:'entrance',alt:'夜の提灯と街の灯り'},
 {kind:'store',heading:'ECサイト',brand:'SUNDAY PANTRY',title:'いいものを、日々に。',action:'商品を見る',shop:'cafe',image:'cake',alt:'器に盛ったチーズケーキ'},
 {kind:'personal',heading:'個人向けポートフォリオ',brand:'STUDIO M.',title:'DESIGN THAT FEELS',action:'SELECTED WORKS',shop:'creative',image:'studio',alt:'制作机とスケッチ'},
]
function Mock({item,decorative=false}:{item:Concept;decorative?:boolean}) {
 return <div className={`mock mock-${item.kind}`} aria-hidden={decorative||undefined}><div className="mock-bar"><strong>{item.brand}</strong><span>ABOUT ・ VIEW</span></div><div className="mock-body"><Photo shop={item.shop} name={item.image} alt={decorative?'':item.alt}/><div className="mock-copy"><b>{item.title}</b><span>{item.action}</span></div></div></div>
}
const services=['オリジナルWebデザイン','店舗ホームページ制作','ランディングページ制作','Webサイトのコーディング','レスポンシブデザイン','画像加工','既存サイトのデザイン改善','Webサイトの公開サポート','納品後の修正対応','継続的な更新やページ追加']
const process=[['ヒアリング','目的と必要な情報、見てほしい相手を確認。'],['デザイン・構成の提案','ページの流れ、写真、配色、文字の方向性をご提案。'],['Webサイト制作','決まった構成を、実際に操作できる形に。'],['確認・修正','PCとスマートフォンでチェックし、気になる点を調整。'],['納品・公開','公開環境を用意し、リンクの動作を確認。'],['アフターサポート','公開後の更新と困りごとをご相談いただけます。']]
const tools=[['写真とグラフィック','Adobe Photoshop・Illustrator・Firefly','写真の調整、ロゴや図版、イメージ素材の作成。'],['設計と実装','OpenAI Codex・Cursor・HTML・CSS・JavaScript・React・TypeScript','構成案の試作とレスポンシブ実装。読みやすさや操作の細部を調整。'],['公開と更新','GitHub・Vercel','ソースの履歴を管理し、公開と修正を再現しやすく。']]
export default function Creative(){return <article className="creative">
 <header className="creative-header"><a href="#top"><span className="studio-mark" aria-hidden="true">✳</span> CREATIVE WEB DESIGN</a><nav aria-label="制作サービス"><a href="#works">制作実績</a><a href="#services">サービス</a><a href="#support">サポート</a></nav></header>
 <section className="studio-hero inset"><div className="studio-intro"><h1>どんな業種にも、<br/>そのブランドらしい<br/>Webサイトを。</h1><p>AIのスピードと、人の手によるこだわりを組み合わせ、魅力が伝わるWebサイトを制作します。</p><a className="studio-button" href="#works">制作実績を見る</a></div><div className="device-stage" role="img" aria-label="飲食、美容、ファッション、ジム、企業サイトの制作イメージ">
 <div className="device device-main"><Mock item={concepts[0]} decorative/></div><div className="device device-fashion"><Mock item={concepts[2]} decorative/></div><div className="device device-salon"><Mock item={concepts[1]} decorative/></div><div className="device device-sport"><Mock item={concepts[3]} decorative/></div><div className="device device-company"><Mock item={concepts[6]} decorative/></div>
 </div></section>
 <section className="inset studio-section" id="ideas" data-reveal><h2>対応可能なデザインイメージ</h2><p>業種によって、写真の選び方、文字の強弱、サイトの流れを変えます。以下は制作イメージです。</p><div className="bento">{concepts.map(item=><figure key={item.kind}><Mock item={item}/><figcaption>{item.heading}</figcaption></figure>)}</div></section>
 <section className="inset studio-section" id="works" data-reveal><h2>制作実績</h2><div className="work-list">
 <a href="https://cream-puff-website.vercel.app/"><span>店舗サイト</span><b>シュークリーム専門店 Chou Fleur</b><span>サイトを見る</span></a>
 <a href="https://jobquest-iota.vercel.app/"><span>Webアプリ</span><b>RPG風性格診断 ジョブクエスト</b><span>サイトを見る</span></a>
 <div><span>アプリ</span><b>習慣化・キャラクター育成アプリ「レベリング」</b><span>公開URL未掲載</span></div><div><span>イベント</span><b>学内イベント向けWebサイト</b><span>公開URL未掲載</span></div>
 </div><div className="restaurant-works"><h3>飲食店向けデザインサンプル</h3>{pages.slice(0,5).map(item=><a key={item.id} href={sitePath(item.path)}>{item.name}<span>見る</span></a>)}</div></section>
 <section className="studio-method" data-reveal><div className="inset studio-section"><div><h2>AIで制作を進め、<br/>人の目で仕上げる。</h2><Photo shop="creative" name="studio" alt="スケッチとノートパソコンが並ぶ制作机"/></div><div><h3>AIによる制作補助</h3><p>デザインアイデア、構成案、画像素材や文章のたたき台を作り、コーディングの効率を高めます。</p><h3>人の手による仕上げ</h3><p>ご要望を確認し、ブランドに合わせてフォント、配色、余白、写真や文章の配置を調整します。スマートフォンでも操作し、修正と最終確認を行います。</p></div></div></section>
 <section className="inset studio-section" id="services" data-reveal><h2>制作サービス</h2><ul className="service-list">{services.map(item=><li key={item}>{item}</li>)}</ul></section>
 <section className="inset studio-section studio-tools" data-reveal><h2>使用ツール</h2>{tools.map(([phase,names,description])=><article key={phase}><h3>{phase}</h3><p><strong>{names}</strong><br/>{description}</p></article>)}</section>
 <section className="inset studio-section" data-reveal><h2>制作の流れ</h2><ol className="steps">{process.map(([title,body],i)=><li key={title}><span>STEP {String(i+1).padStart(2,'0')}</span><div><h3>{title}</h3><p>{body}</p></div></li>)}</ol></section>
 <section className="studio-support" id="support"><div className="inset studio-section"><h2>アフターサポート</h2><p>文章や写真の差し替え、軽微なデザイン修正、表示不具合への対応、店舗情報の更新、ページ追加、継続的な改善をご相談いただけます。</p><p><strong>納品後30日間の軽微な修正に無料で対応可能。詳細な対応範囲は契約時にご相談ください。</strong>大幅な変更や新規機能の追加は別途ご相談ください。</p></div></section>
 <footer className="studio-footer inset"><h2>あなたのブランドに合った、<br/>オリジナルのWebサイトを。</h2><p>デザインから公開、その後のサポートまで、丁寧に対応いたします。</p><a href="#top">ページトップへ</a></footer>
 </article>}
