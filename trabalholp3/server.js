
const http = require('http');
const fs = require('fs');

const hostname = '127.0.0.1';
const port = 3000;

const server = http.createServer((req, res) => {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/html; charset=utf-8');

    //const arquivohtml = fs.readFileSync('public/index.html'); acessar a pagina
    
  let arquivoHtml;

  const url=req.url;

  if(url=='/' || url=='/index.html'){
arquivoHtml = fs.readFileSync('public/index.html');
res.writeHead(200,{'Content-type': 'text/html'});
res.write(arquivoHtml);
return res.end();
  }

else if(url== '/pagina1.html'){
arquivoHtml = fs.readFileSync('public/pagina1.html');
res.writeHead(200,{'Content-type': 'text/html'});
res.write(arquivoHtml);
return res.end();
}
else if(url=='/pagina2.html'){
arquivoHtml = fs.readFileSync('public/pagina2.html');
res.writeHead(200,{'Content-type': 'text/html'});
res.write(arquivoHtml);
return res.end();
}
else if(url=='/pagina3.html'){
arquivoHtml = fs.readFileSync('public/pagina3.html');
res.writeHead(200,{'Content-type': 'text/html'});
res.write(arquivoHtml);
return res.end();
}
else if(url=='/pagina4.html'){
arquivoHtml = fs.readFileSync('public/pagina4.html');
res.writeHead(200,{'Content-type': 'text/html'});
res.write(arquivoHtml);
return res.end();
}
else if(url=='/pagina5.html'){
arquivoHtml = fs.readFileSync('public/pagina5.html');
res.writeHead(200,{'Content-type': 'text/html'});
res.write(arquivoHtml);
return res.end();
}
else{
  res.writeHead(404, {'Content-Type': 'text/html'});
  res.end('<h1>Página não encontrada</h1>');
  return;
}
    res.end(arquivoHtml);
});

//modulo 
/** 
const arquivohtml = fs.readFileSync('public/pagina1.html'); 
const pagina2.html = fs.readFileSync('public/pagina2.html'); 
const pagina3.html= fs.readFileSync('public/pagina3.html'); 
const pagina4.html = fs.readFileSync('public/pagina4.html'); 
const pagina5.html = fs.readFileSync('public/pagin5.html'); 
*/



server.listen(port, hostname, () => {
    console.log(`Servidor rodando em http://${hostname}:${port}/`);
    
});

//crem deus pai:
/**
 * 
 * o chat recomendou fazer isso para a imagem rodar no node js
 * 
 * 
 * 
 * if (url.endsWith('.jpg')) {
  const imagem = fs.readFileSync('public/' + url);
  res.writeHead(200, {'Content-Type': 'image/jpeg'});
  res.end(imagem);
  return;
}
 */