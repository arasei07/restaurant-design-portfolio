import { createRoot } from 'react-dom/client'
import { useEffect } from 'react'
import { Neighbors, Switcher, Reveal, pages } from './shared'
import Italian from './italian'
import Cafe from './cafe'
import Chinese from './chinese'
import Izakaya from './izakaya'
import Ramen from './ramen'
import Creative from './creative'
import './base.css'
import './italian.css'
import './cafe.css'
import './chinese.css'
import './izakaya.css'
import './ramen.css'
import './creative.css'
const page=pages.find(item=>item.id===document.body.dataset.page)?.id ?? 'italian'
const Page={italian:Italian,cafe:Cafe,chinese:Chinese,izakaya:Izakaya,ramen:Ramen,creative:Creative}[page]
function App(){
 useEffect(()=>{if(location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'})},[])
 return <><span id="top"/><a href="#main" className="skip">本文へ移動</a><Switcher page={page}/><main id="main"><Page/></main><Neighbors page={page}/><Reveal/></>
}
createRoot(document.getElementById('root')!).render(<App/>)
