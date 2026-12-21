import fs from 'node:fs';
import path from 'node:path';

const output = '_site';
fs.rmSync(output, {recursive:true, force:true});
fs.mkdirSync(output, {recursive:true});
for (const file of ['index.html','site.css','site.js']) {
  fs.copyFileSync(path.join('website',file),path.join(output,file));
}
for (const {source,destination} of JSON.parse(fs.readFileSync('website/media.json','utf8'))) {
  if (path.isAbsolute(source) || source.split('/').includes('..') || path.isAbsolute(destination) || destination.split('/').includes('..')) throw Error('Invalid media path');
  const target=path.join(output,destination);
  fs.mkdirSync(path.dirname(target),{recursive:true});
  fs.copyFileSync(source,target);
}
console.log('Built static site in '+output);
