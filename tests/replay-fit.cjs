const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
test('the replay fits a fixed viewport while the slider remains outside the scaled board',()=>{
 const handlers={}, stage={clientWidth:390,clientHeight:620}, table={style:{},offsetWidth:390,offsetHeight:830};
 const label={textContent:''}, classes=new Set();
 let modal={open:false,isConnected:true,showModal(){this.open=true},close(){this.open=false},classList:{toggle(k,v){v?classes.add(k):classes.delete(k)}},querySelector(k){return k==='.av-replay-stage'?stage:k==='#av-replay-table'?table:k==='#av-replay-label'?label:null}};
 const window={addEventListener(k,f){handlers[k]=f}}, document={addEventListener(k,f){handlers[k]=f}};
 const ctx={window,document,WeakMap,JSON,ResizeObserver:class{observe(){}disconnect(){}},requestAnimationFrame:f=>f()};
 vm.runInNewContext(fs.readFileSync(require('node:path').join(__dirname,'../online/replay-table.js'),'utf8'),ctx);
 const state={mains:{1:[],2:[]},jokers:{1:[],2:[]},totaux:{1:{},2:{}},plis:{},scores:{}};
 const html=window.avReplayTable.mountHTML([{avant:state,apres:state,pli:{poses:[],manche:1}}],[],null,()=>'',()=>'',f=>f.label);
 assert.match(html,/<dialog/);assert.match(html,/<footer[^>]+class="av-replay-controls"/);
 handlers.click({target:{closest:k=>k==='[data-av-replay-open]'?{parentElement:{querySelector:()=>modal}}:null}});
 assert.equal(modal.open,true);assert.match(table.style.transform,/scale\(0\.746/);
 stage.clientWidth=1400;stage.clientHeight=680;table.offsetWidth=1120;table.offsetHeight=610;
 handlers.resize();assert.equal(table.style.width,'1120px');assert.equal(table.style.transform,'translate(-50%,-50%) scale(1)');assert.ok(classes.has('av-replay-wide'));
 handlers.input({target:{id:'av-replay-slider',value:'1',closest:()=>modal}});assert.equal(label.textContent,'Pli 1 · résultat');
 handlers.click({target:{closest:k=>k==='[data-av-replay-close]'?{closest:()=>modal}:null}});assert.equal(modal.open,false);
});
