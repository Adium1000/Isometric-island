import { readFile, writeFile } from 'node:fs/promises';
const read = name => readFile(new URL('./MD/'+name,import.meta.url),'utf8').then(text=>text.replace(/\r\n/g,'\n'));
const bundle={documents:{privacy:await read('PrivacyPolicy.md'),terms:await read('TermsOfService.md')},licenses:{}};
for(const [id,file,name,license] of [
 ['roboto','Roboto.md','Roboto','SIL Open Font License 1.1'],
 ['pressstart','PressStart2P.md','Press Start 2P','SIL Open Font License 1.1'],
 ['material','MaterialSymbols.md','Material Symbols Rounded','Apache License 2.0']
]) {
 const markdown=await read(file);
 const start=markdown.indexOf('\x60\x60\x60text\n');
 const end=markdown.lastIndexOf('\n\x60\x60\x60');
 if(start<0||end<=start)throw new Error('Missing complete license block: '+file);
 bundle.licenses[id]={name,license,file:'../Legal%20Documents/MD/'+file,text:markdown.slice(start+8,end)+'\n'};
}
const header='// Orientation: generated local bundle from Legal Documents/MD; rebuild with build-documents.mjs after editing a source.\n// Citirea pe file:// functioneaza fara fetch si fara server. Textele originale sunt in MD.\n';
await writeFile(new URL('./documents.js',import.meta.url),header+'window.ISLAND_LEGAL_DOCUMENTS = '+JSON.stringify(bundle).replace(/</g,'\\u003c')+';\n');
console.log('Bundled 2 policies and 3 asset licenses from local Markdown.');
