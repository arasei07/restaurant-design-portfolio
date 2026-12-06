import { defineConfig } from 'vite'
export default defineConfig({
 build:{rollupOptions:{input:['index.html','cafe/index.html','chinese/index.html','izakaya/index.html','ramen/index.html','creative/index.html']}},
 plugins:[{name:'absolute-og-image',transformIndexHtml(html){
  const domain=process.env.VERCEL_PROJECT_PRODUCTION_URL
  return domain && /^[a-z0-9.-]+$/i.test(domain) ? html.replace(/(property="og:image" content=")(\/images\/)/,'$1https://'+domain+'$2') : html
 }}]
})
