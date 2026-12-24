import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';

const root = resolve('dist');
const mime = {
  '.html':'text/html; charset=utf-8', '.css':'text/css; charset=utf-8', '.mjs':'text/javascript; charset=utf-8',
  '.webp':'image/webp', '.png':'image/png', '.jpg':'image/jpeg', '.json':'application/json', '.woff2':'font/woff2', '.xml':'application/xml', '.txt':'text/plain; charset=utf-8',
};
createServer(async (req,res) => {
  try {
    const {pathname} = new URL(req.url,'http://localhost');
    let file = resolve(root,'.' + decodeURIComponent(pathname));
    if (file !== root && !file.startsWith(root+sep)) {
      res.writeHead(400).end();
      return;
    }
    let status = 200;
    if (await stat(file).then(info=>info.isDirectory()).catch(()=>false)) file = resolve(file,'index.html');
    let body;
    try {
      body = await readFile(file);
    } catch (error) {
      if (error.code !== 'ENOENT' && error.code !== 'ENOTDIR') throw error;
      status = 404;
      file = resolve(root,'404.html');
      body = await readFile(file);
    }
    res.writeHead(status,{'Content-Type':mime[extname(file)] || 'application/octet-stream','X-Content-Type-Options':'nosniff'});
    res.end(req.method === 'HEAD' ? undefined : body);
  } catch (error) {
    if (error instanceof URIError) res.writeHead(400).end();
    else {
      console.error(error);
      res.writeHead(500).end();
    }
  }
}).listen(Number(process.env.PORT ?? 3000),'0.0.0.0');
