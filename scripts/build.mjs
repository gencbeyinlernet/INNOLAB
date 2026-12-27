// src/ -> index.html (tek dosya; GitHub Pages kökten açar, internetsiz de çalışır)
import { build } from 'esbuild';
import { readFileSync, writeFileSync } from 'node:fs';
const r = await build({ entryPoints: ['src/main.tsx'], bundle: true, minify: true, write: false, format: 'iife', target: 'es2020', jsx: 'automatic', define: { 'process.env.NODE_ENV': '"production"' }, legalComments: 'none' });
const f = (a, w) => { const b = readFileSync(`node_modules/@fontsource/barlow/files/barlow-${a}-${w}-normal.woff2`).toString('base64'); return `@font-face{font-family:Barlow;font-weight:${w};font-display:swap;src:url(data:font/woff2;base64,${b}) format("woff2")${a === 'latin-ext' ? ';unicode-range:U+0100-02AF,U+1E00-1EFF,U+20A0-20CF' : ''}}`; };
const css = ['latin', 'latin-ext'].flatMap((a) => [400, 600].map((w) => f(a, w))).join('') + readFileSync('src/style.css', 'utf8');
const js = r.outputFiles[0].text;
writeFileSync('index.html', `<!DOCTYPE html>
<html lang="tr" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>INNOLAB sanal atölye</title>
<meta name="claude:search" content="Ortaokul, lise ve meslek lisesi için Türkçe sanal laboratuvar. Fen, fizik, kimya, biyoloji, matematik, astronomi, bilişim, coğrafya, tarih, dil, sanat, müzik, spor ve meslek derslerinde çalışan simülasyonlar. Öğrenci değişkeni değiştirir, ölçümü izler, görevi çözer, rapor alır. Sarı-siyah atölye görünümü, 3B modeller, öğretmen ve yönetici panelleri. Diğer adları: virtual lab, deney simülatörü.">
<meta name="description" content="Ortaokul, lise ve meslek lisesinin bütün dersleri için çalışan simülasyonlar ve sanal atölye.">
<style>${css}</style>
</head>
<body>
<div id="kok"><p style="padding:32px;font-size:20px">INNOLAB açılıyor</p></div>
<noscript><p style="padding:32px">INNOLAB için tarayıcıda JavaScript açık olmalı.</p></noscript>
<script>${js}</script>
</body>
</html>
`);
console.log('index.html', Math.round((css.length + js.length) / 1024), 'KB');
