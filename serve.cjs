const fs=require('node:fs'),path=require('node:path')
require('node:http').createServer((q,r)=>{
 const f=q.url==='/'?'index.html':q.url.slice(1).split('?')[0]
 if(!/^(index.html|src\/[a-z]+\.(js|css|woff2|mp3))$/.test(f)){r.writeHead(404);return r.end()}
 r.setHeader('Content-Type',({mp3:'audio/mpeg',woff2:'font/woff2',js:'text/javascript',css:'text/css',html:'text/html'})[f.split('.').pop()]+'; charset=utf-8')
 r.end(fs.readFileSync(path.join(__dirname,f)))
}).listen(51606,'127.0.0.1')




