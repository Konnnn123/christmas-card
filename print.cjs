// Render without a browser or any network calls.
const fs=require('fs')
const source=['config','pencil','scenes','art'].map(n=>fs.readFileSync('src/'+n+'.js','utf8')).join('\n').split('document.body')[0]
const font=fs.readFileSync('src/zen.woff2').toString('base64')
const {paper,art}=new Function(source+';return {paper,art:defs+trim+places+title+wish+stamp+signature}')()
fs.writeFileSync('postcard.svg',`<svg xmlns="http://www.w3.org/2000/svg" width="148mm" height="209.338mm" viewBox="0 0 900 1273" fill="none" stroke-linecap="round" stroke-linejoin="round">
<style>@font-face{font-family:Zen;src:url(data:font/woff2;base64,${font})}text{font-family:Zen,"Yu Gothic",sans-serif}</style>
<rect width="900" height="1273" fill="${paper}"/>
${art}
<filter id="paper"><feTurbulence baseFrequency=".8" numOctaves="3"/><feColorMatrix type="saturate" values="0"/></filter>
<rect width="900" height="1273" opacity=".075" filter="url(#paper)"/>
</svg>`)

