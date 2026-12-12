import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('./game/',import.meta.url));
const types={'.html':'text/html','.css':'text/css','.js':'text/javascript'};
createServer(async(req,res)=>{const path=resolve(root,'.'+decodeURIComponent(((req.url??'/').split('?')[0]==='/'?'/index.html':(req.url??'/').split('?')[0])));if(!path.startsWith(root.endsWith(sep)?root:root+sep)){res.writeHead(403).end();return;}try{const data=await readFile(path.endsWith(sep)?path+'index.html':path);res.writeHead(200,{'Content-Type':types[extname(path)]??(path.endsWith(sep)?'text/html':'application/octet-stream'),'Cache-Control':'no-store'});res.end(data);}catch{res.writeHead(404).end('Not found');}}).listen(Number(process.env.PORT)||8080,'127.0.0.1',()=>console.log('Thornclock: http://127.0.0.1:8080'));
