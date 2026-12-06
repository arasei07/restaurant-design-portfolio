import { defineConfig } from 'vite'
export default defineConfig(({mode}) => {
 const pages = mode === 'github-pages'
 const base = pages ? '/restaurant-design-portfolio/' : '/'
 return {
 base,
 build:{rollupOptions:{input:['index.html','cafe/index.html','chinese/index.html','izakaya/index.html','ramen/index.html','creative/index.html']}},
 plugins:[{name:'absolute-og-image',transformIndexHtml:{order:'pre',handler(html){
  const domain=pages ? 'arasei07.github.io' : process.env.VERCEL_PROJECT_PRODUCTION_URL
  return domain && /^[a-z0-9.-]+$/i.test(domain) ? html.replace(/(property="og:image" content=")\/images\//, '$1https://'+domain+base+'images/') : html
 }}}]
 }
})
