'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.join(__dirname,'..','docs');
function files(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?files(path.join(dir,e.name)):[path.join(dir,e.name)]);}
for(const file of files(root)){
 const relative=path.relative(root,file);
 assert(!/(^|\/)(?:\.env(?:\.|$)|\.git|credentials|id_rsa)/i.test(relative),'Unexpected private file in public output');
 if(!/\.(html|css|js|json|svg|txt)$/.test(file))continue;
 const content=fs.readFileSync(file,'utf8');
 assert(!/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|\bAKIA[0-9A-Z]{16}\b|\bgh[pousr]_[A-Za-z0-9]{30,}\b/.test(content),'Potential secret in public output (value redacted)');
 if(file.endsWith('.html')){
  assert(content.includes('http-equiv="Content-Security-Policy"'),'Missing CSP');
  assert(content.includes('name="referrer" content="no-referrer"'),'Missing referrer policy');
  assert(!/<script[^>]+src=["']https?:/i.test(content),'Remote script');
  assert(!/<form\b/i.test(content),'Unexpected form');
 }
 if(file.endsWith('.css'))assert(!/@import|url\(\s*["']?https?:/i.test(content),'Remote CSS dependency');
 if(file.endsWith('.svg'))assert(!/<script\b|\son[a-z]+\s*=|<foreignObject\b|(?:href|src)=["']https?:/i.test(content),'Active SVG content');
}
console.log('Public output checks passed: CSP, local resources, no obvious credentials or active SVG content.');
