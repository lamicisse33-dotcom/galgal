const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
test('an incoming invitation only opens after the player clicks the counter',async()=>{
 const nodes=[],handlers={};
 function node(tag){return {tag,children:[],dataset:{},style:{},hidden:false,attributes:{},append(...x){this.children.push(...x);nodes.push(...x)},replaceChildren(){this.children=[]},setAttribute(k,v){this.attributes[k]=v},addEventListener(k,f){this[k]=f},querySelector(k){if(k==='h1')return {after:x=>nodes.push(x)};if(k==='[data-av-count]')return this.count||=(Object.create(null));return null},querySelectorAll(k){return this.children.filter(x=>x.tag==='button')},getBoundingClientRect(){return {width:50,height:30,top:10,bottom:40}}}}
 const header=node('header'),body=node('body');body.classList={contains:()=>false};const document={body,head:node('head'),hidden:false,getElementById:()=>null,querySelector:k=>k==='main>header'?header:null,querySelectorAll:k=>nodes.filter(n=>n.className==='av-presence-dock'),createElement:node,addEventListener(k,f){(handlers[k]||=[]).push(f)}};
 const localStorage={getItem:k=>k==='av_profile_secret'?'a'.repeat(64):'Joueur',setItem(){}};
 const ctx={document,window:{},location:{hostname:'localhost',pathname:'/online.html'},localStorage,crypto:{},fetch:async()=>({ok:true,json:async()=>({players:[],connections:[],invites:[{id:'one',from:'Ami',size:2}]})}),AbortSignal:{timeout:()=>0},setTimeout:()=>1,clearTimeout(){},console,Map,JSON};
 vm.runInNewContext(fs.readFileSync(require('node:path').join(__dirname,'../online/presence.js'),'utf8'),ctx);
 await new Promise(r=>setImmediate(r));
 const dock=nodes.find(n=>n.className==='av-presence-dock');
 assert.equal(dock.dataset.invites,'true');assert.equal(nodes.some(n=>n.id==='av-invite-center'),false);
 dock.onclick();let dialog=nodes.find(n=>n.id==='av-invite-center');assert.ok(dialog);assert.equal(dialog.hidden,false);assert.equal(dock.attributes['aria-expanded'],'true');
 handlers.keydown.forEach(f=>f({key:'Escape'}));assert.equal(dialog.hidden,true);assert.equal(dock.dataset.invites,'true');
});
