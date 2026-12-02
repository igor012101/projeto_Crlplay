const http = require('http'); 

const server = http.createServer((req, res) => {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain');
    res.end('aqui esta a lista de seus amigos!');
});

server.listen(3000, () => { console.log('Servidor rodando na porta 3000');});