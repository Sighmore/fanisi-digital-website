import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {createServer} from 'vite';
import React from 'react';
import {renderToString} from 'react-dom/server';
import {pages,seoHead} from '../src/maintenance/seo.mjs';
const server=await createServer({server:{middlewareMode:true},appType:'custom'});
try{
 let html=await readFile('dist/index.html','utf8');
 for(const [tag]of html.matchAll(/<link\b[^>]*rel="stylesheet"[^>]*>/g)){
  const href=tag.match(/href="([^"]+)"/)[1];if(!href.startsWith('/assets/'))throw new Error('Unexpected stylesheet');
  const css=await readFile('dist'+href,'utf8');html=html.replace(tag,()=>`<style data-fanisi-styles>${css.replace(/<\/style/gi,'<\\/style')}</style>`);
 }
 const {Page}=await server.ssrLoadModule('/src/maintenance/Site.tsx');
 for(const path of Object.keys(pages)){
  const markup=renderToString(React.createElement(Page,{path}));
  const output=html.replace(/<!--fanisi-seo-start-->[\s\S]*?<!--fanisi-seo-end-->/,()=>seoHead(true,path)).replace('<div id="root"></div>',()=>`<div id="root">${markup}</div>`);
  await mkdir(`dist${path}`,{recursive:true});await writeFile(`dist${path}index.html`,output);console.log(`Rendered ${path}`);
 }
 const redirects={'/solutions/':'/services/','/our-work/':'/services/','/guides/':'/services/','/solutions/website-development/':'/services/','/solutions/whatsapp-automation/':'/services/','/solutions/crm-solutions/':'/services/','/clearops-preview/':'/'};
 for(const [from,to]of Object.entries(redirects)){await mkdir(`dist${from}`,{recursive:true});await writeFile(`dist${from}index.html`,`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex,follow"><meta http-equiv="refresh" content="0;url=${to}"><link rel="canonical" href="https://fanisidigital.co.ke${to}"><title>Page moved | Fanisi IT</title></head><body><p>This page has moved to <a href="${to}">Fanisi IT equipment services</a>.</p></body></html>`);}
 await writeFile('dist/404.html','<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Page not found | Fanisi IT</title><h1>Page not found</h1><p><a href="/">Return to Fanisi IT</a></p></html>');
}finally{await server.close();}
