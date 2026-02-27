const express = require('express');
const cors = require('cors');

const app = express();
const port = 3000;

app.use(cors({
  origin: '*',
  exposedHeaders: ['ETag', 'Last-Modified']
}));

let lastModified = new Date();

const data = {
  message: "Hola, este es la información en tu Caché :("
};

const etag = `"${Buffer.from(JSON.stringify(data)).toString('base64')}"`;


app.get('/data-etag', (req, res) => {
  const ifNoneMatch = req.headers['if-none-match'];

  console.log('ETag generado:', etag);
  console.log('If-None-Match:', ifNoneMatch);

  if (ifNoneMatch === etag) {
    return res.status(304).end();
  }

  res.setHeader('ETag', etag);
  res.json(data);
});


app.get('/data-last-modified', (req, res) => {
  const ifModifiedSince = req.headers['if-modified-since'];

  console.log('Last-Modified:', lastModified);
  console.log('If-Modified-Since:', ifModifiedSince);

  if (ifModifiedSince && new Date(ifModifiedSince) >= lastModified) {
    return res.status(304).end();
  }

  res.setHeader('Last-Modified', lastModified.toUTCString());
  res.json(data);
});

app.get('/product', (req, res) => {
  const product = {
    name: "Laptop Pro",
    price: 140
  };

  const ifModifiedSince = req.headers['if-modified-since'];

  console.log('Última modificación:', lastModified);
  console.log('If-Modified-Since:', ifModifiedSince);

  if (ifModifiedSince && new Date(ifModifiedSince) >= lastModified) {
    return res.status(304).end();
  }

  res.setHeader('Last-Modified', lastModified.toUTCString());
  res.json(product);
});

app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});