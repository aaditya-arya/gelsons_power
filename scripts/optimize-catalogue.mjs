import sharp from 'sharp';
import {readFile,mkdir,stat} from 'node:fs/promises';
const entries=JSON.parse(await readFile('.sites-runtime/catalogue-image-manifest.json','utf8'));
await mkdir('public/images/catalogue',{recursive:true});
let done=0,index=0;
async function worker(){while(index<entries.length){const entry=entries[index++];try{await stat(entry.output)}catch{await sharp(entry.input).rotate().resize({width:760,height:760,fit:'inside',withoutEnlargement:true}).webp({quality:85}).toFile(entry.output)}done++;if(done%80===0)console.log('Optimized images:',done,'/',entries.length)}}
await Promise.all(Array.from({length:4},worker));
console.log('Optimized all',entries.length,'catalogue images.');
