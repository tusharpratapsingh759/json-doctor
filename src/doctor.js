import fs from 'node:fs';
export function readJson(file){let text;try{text=fs.readFileSync(file,'utf8');}catch(e){throw Error('Cannot read '+file+': '+e.message);}try{return JSON.parse(text);}catch(e){throw Error('Invalid JSON in '+file+': '+e.message);}}
export function formatJson(value){return JSON.stringify(value,null,2);}
export function listPaths(value){const out=[];function walk(node,p='$'){const type=node===null?'null':Array.isArray(node)?'array':typeof node;out.push({path:p,type});if(Array.isArray(node))node.forEach((v,i)=>walk(v,p+'['+i+']'));else if(node&&typeof node==='object')Object.entries(node).forEach(([k,v])=>walk(v,p+'.'+k));}walk(value);return out;}
