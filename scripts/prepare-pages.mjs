import { cpSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const root = fileURLToPath(new URL('../', import.meta.url));
const source = path.join(root, 'dist');
const output = path.join(root, 'docs');
mkdirSync(output, {recursive:true});
for(const name of readdirSync(source)) cpSync(path.join(source,name),path.join(output,name),{recursive:true});
writeFileSync(path.join(output,'.nojekyll'),'');
for(const name of readdirSync(source)) {
 if(!readFileSync(path.join(source,name)).equals(readFileSync(path.join(output,name)))) throw new Error(`Publishing copy differs: ${name}`);
}
console.log('GitHub Pages files prepared in docs/.');
