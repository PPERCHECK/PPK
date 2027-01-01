/* Run from ssaitok/: npm install --no-save --ignore-scripts terser; node build-bookmarklet.cjs */
const fs=require('node:fs/promises');
const path=require('node:path');
const terser=require('terser');
(async()=>{
 const source=await fs.readFile(path.join(__dirname,'bookmarklet.js'),'utf8');
 const result=await terser.minify(source,{compress:true,mangle:true,format:{comments:false,ascii_only:true}});
 if(!result.code)throw new Error('Empty bookmarklet');
 const uri='javascript:'+encodeURIComponent(result.code);
 const index=path.join(__dirname,'index.html');
 const html=await fs.readFile(index,'utf8');
 const pattern=/(id="install"[^>]*\bhref=")(?:javascript:[^"]*|__BOOKMARKLET_HREF__)(")/;
 if(!pattern.test(html))throw new Error('Missing bookmarklet installation anchor');
 await fs.writeFile(index,html.replace(pattern,(_,prefix,suffix)=>prefix+uri+suffix));
 await fs.writeFile(path.join(__dirname,'bookmarklet.url.txt'),uri+'\n');
 console.log('Bookmark URL size:',uri.length);
})().catch(err=>{console.error(err);process.exit(1)});
