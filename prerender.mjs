import { readFile, writeFile } from 'node:fs/promises';
import { createServer } from 'vite';

const server = await createServer({
  mode: 'production',
  server: { middlewareMode: true, hmr: false },
  appType: 'custom',
});
try {
  const { pages, render } = await server.ssrLoadModule('/src/render.tsx');
  const template = await readFile('dist/index.html', 'utf8');
  for (const [path, , name, description] of pages) {
    const title = name + ' | Keo Automation';
    const html = template
      .replace(/<title>.*?<\/title>/, '<title>' + title + '</title>')
      .replace(
        /(<meta property="og:title" content=")[^"]+"/,
        '$1' + title + '"',
      )
      .replace(
        /(<meta (?:name="description"|property="og:description") content=")[^"]+"/g,
        (_, prefix) => prefix + description + '"',
      )
      .replace(
        '<div id="root"></div>',
        () => '<div id="root">' + render(path) + '</div>',
      );
    await writeFile('dist' + (path === '/' ? '/index' : path) + '.html', html);
  }
} finally {
  await server.close();
}
