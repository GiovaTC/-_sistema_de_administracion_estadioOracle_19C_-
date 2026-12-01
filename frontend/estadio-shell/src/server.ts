
import { APP_BASE_HREF } from '@angular/common';
import { CommonEngine, isMainModule } from '@angular/ssr/node';
import express from 'express';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import bootstrap from './main.server';

const serverDistFolder = dirname(fileURLToPath(import.meta.url));

const browserDistFolder = resolve(
  serverDistFolder,
  '../browser'
);

const indexHtml = join(
  serverDistFolder,
  'index.server.html'
);

const app = express();

const commonEngine = new CommonEngine();

// Archivos estáticos
app.use(
  express.static(browserDistFolder, {
    maxAge: '1y',
    index: false
  })
);

// Renderizado Angular SSR
app.get('**', (req, res, next) => {

  const { protocol, originalUrl, baseUrl, headers } = req;

  commonEngine.render({
    bootstrap,
    documentFilePath: indexHtml,
    url: `${protocol}://${headers.host}${originalUrl}`,
    publicPath: browserDistFolder,
    providers: [
      {
        provide: APP_BASE_HREF,
        useValue: baseUrl
      }
    ]
  })
  .then(html => res.send(html))
  .catch(next);

});

// Iniciar servidor
if (isMainModule(import.meta.url)) {

  const port = process.env['PORT'] || 4000;

  app.listen(port, () => {
    console.log(
      `Angular SSR ejecutándose en http://localhost:${port}`
    );
  });

}

export default app;
