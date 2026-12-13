import fs from 'node:fs';
import path from 'node:path';
import {componentCall, hasMembership, previewStates} from './component-preview.mjs';

// Keep the offline gallery portable. Reuse compiled styles, examples and isolated
// previews. Dark mode is a root class, so the two themes share one copy of markup.
export function showcase(out, manifests, titleFor) {
  const read = file => fs.readFileSync(path.join(out,file),'utf8');
  const styles = ['css','tailwind'];
  const data = {shell:read('assets/preview-shell.css'), init:read('assets/preview.js'), items:[]};
  for (const style of styles) data[style] = read('assets/preview-'+style+'.css');
  for (const m of manifests) {
    const variants = ['default','custom',...(m.parameters?.variant?.options||[]).map(v=>'sample-'+v)];
    const states = hasMembership(m.name) ? previewStates : ['visitor'];
    const item = {name:m.name,title:titleFor(m.name),description:m.description,variants,states,
      script:m.files.filter(f=>f.type==='js').map(f=>f.content).join('\n'),html:{},code:{}};
    for (const style of styles) for (const v of variants) {
      item.code[style+v]=componentCall(m,v==='custom',style,v.startsWith('sample-')?v.slice(7):undefined);
      for (const state of states) {
        const page = read('previews/'+m.name+'-'+style+'-light-'+v+'-'+state+'.html');
        const body = page.slice(page.indexOf('<body>')+6,page.indexOf('<script src="/assets/preview.js"'));
        if (style==='css' || body!==item.html['css'+v+state]) item.html[style+v+state]=body;
      }
    }
    data.items.push(item);
  }
  const template = fs.readFileSync(new URL('../docs/showcase.html',import.meta.url),'utf8');
  return template.replace('/*REGISTRY*/',()=>JSON.stringify(data).replaceAll('<','\\u003c'));
}

