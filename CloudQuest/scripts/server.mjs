import {createAuth} from '../server/auth.mjs'
import http from 'node:http'
import {readFile} from 'node:fs/promises'
import {resolve,extname,sep} from 'node:path'
import {fileURLToPath} from 'node:url'
const prod=process.argv.includes('--production'), root=resolve(fileURLToPath(new URL(prod?'../dist/':'../',import.meta.url))), ix=process.argv.indexOf('--port'),port=Number(ix>=0?process.argv[ix+1]:process.env.PORT||(prod?4173:5173))
const types={'.html':'text/html','.css':'text/css','.js':'text/javascript','.json':'application/json','.svg':'image/svg+xml','.md':'text/plain'}
const auth=createAuth()
http.createServer(async(req,res)=>{try{const name=decodeURIComponent(new URL(req.url,'http://local').pathname).slice(1)||'index.html';if(name.startsWith('api/')){try{await auth(req,res,'/'+name)}catch{if(!res.headersSent){res.writeHead(500);res.end('Account service unavailable.')}}return}if(!/^(index\.html|sw\.js|(?:src|assets)\/[\w./-]+)$/.test(name))throw Error();const path=resolve(root,name);if(!path.startsWith(root+sep)||name.split('/').includes('..'))throw Error();const body=await readFile(path);res.writeHead(200,{'Content-Type':(types[extname(path)]||'text/plain')+'; charset=utf-8','Cache-Control':'no-cache'});res.end(body)}catch{res.writeHead(404);res.end('File unavailable')}}).listen(port,'0.0.0.0',()=>console.log('CloudQuest running at http://localhost:'+port))

