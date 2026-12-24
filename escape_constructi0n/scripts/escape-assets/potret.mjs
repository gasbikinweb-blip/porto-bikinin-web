// Memotret model 3D dengan Chrome tanpa jendela. Dipakai oleh gambar3d.mjs dan untuk pemeriksaan.
import { execFile } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import esbuild from 'esbuild';

const CHROME = process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';

/** Jalankan `kode` (TypeScript, boleh impor dari src/lib) di Chrome; tiap kirim(nama, dataUrl) masuk ke `terima` */
export async function potret(kode, terima, batasMs = 170000) {
  const { outputFiles } = await esbuild.build({
    stdin: {
      contents: `const kirim=(n,d)=>fetch('/kirim?n='+encodeURIComponent(n),{method:'POST',body:d});
${kode}`,
      resolveDir: process.cwd(),
      loader: 'ts',
    },
    bundle: true,
    write: false,
    format: 'esm',
    target: 'es2022',
    tsconfig: 'tsconfig.json',
  });
  const tunggu = [];
  let chrome;
  await new Promise((selesai, gagal) => {
    const batas = setTimeout(() => tutup(new Error('Chrome terlalu lama')), batasMs);
    const tutup = (e) => {
      clearTimeout(batas);
      chrome?.kill();
      server.close();
      if (e) gagal(e);
      else selesai();
    };
    const server = http.createServer((q, s) => {
      const u = new URL(q.url, 'http://x');
      if (u.pathname === '/kode.js')
        return s.setHeader('content-type', 'text/javascript').end(outputFiles[0].text);
      if (u.pathname !== '/kirim')
        return s
          .setHeader('content-type', 'text/html')
          .end(
            '<meta charset=utf8><canvas id=k></canvas><script type=module src=/kode.js></script><script>onerror=(m)=>fetch("/kirim?n=ERROR",{method:"POST",body:String(m)});onunhandledrejection=e=>onerror(e.reason?.stack||e.reason)</script>',
          );
      let d = '';
      q.on('data', (x) => (d += x)).on('end', () => {
        s.end();
        const n = u.searchParams.get('n');
        if (n === 'ERROR') return tutup(new Error(d));
        if (n === 'SELESAI') return tutup();
        tunggu.push(terima(n, Buffer.from(d.split(',')[1], 'base64')));
      });
    });
    server.listen(0, '127.0.0.1', () => {
      chrome = execFile(
        CHROME,
        [
          '--headless=new',
          '--no-first-run',
          '--enable-unsafe-swiftshader',
          '--hide-scrollbars',
          `--user-data-dir=${mkdtempSync(path.join(os.tmpdir(), 'potret-'))}`,
          `http://127.0.0.1:${server.address().port}/`,
        ],
        () => {},
      );
    });
  });
  await Promise.all(tunggu);
}
