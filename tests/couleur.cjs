"use strict";

const {readFileSync}=require("node:fs");
const {join}=require("node:path");
const {runInNewContext}=require("node:vm");

const html=readFileSync(join(__dirname,"..","index.html"),"utf8");
const debut=html.indexOf("const PILIERS ="), fin=html.indexOf("var CLE=",debut);
if(debut<0 || fin<0)throw new Error("Le moteur du jeu n’a pas été trouvé dans index.html.");

// Exécute le vrai moteur de la page sans lancer l’interface.
runInNewContext(html.slice(debut,fin)+`
function assert(ok,msg){if(!ok)throw new Error(msg);}
function simuler({couleur,pilier,gagnant,ouvre,alignes=true,jour=null,deja=false}){
 const p=nouvellePartie({verdict:"piliers",rnd:tirage(37),donne:jour});
 p.initiative=ouvre;p.pioche=[];
 const perdant=3-gagnant, paquet=construirePaquet();
 const autre=PILIERS.find(c=>c!==couleur && c!==pilier);
 for(const [i,col] of PILIERS.filter(c=>c!==pilier).entries()){
   const c=paquet.find(x=>x.pilier===(alignes||col!==autre?couleur:autre)&&x.pts===[5,15,20][i]);
   p.plis[col].push({...c,gagnePar:gagnant,manche:0});
 }
 if(deja)p.historique.push({gagnant,pilierGagnant:couleur,butin:0,bonusCouleur:{joueur:gagnant,pilier:couleur,points:40}});
 p.mains[gagnant]=[paquet.find(c=>c.pilier===pilier&&c.pts===40)];
 p.mains[perdant]=[paquet.find(c=>c.pilier===couleur&&c.pts===10)];
 const r=resoudreManche(p,{pilier1:p.mains[1][0].pilier,carte1:p.mains[1][0].id,pilier2:p.mains[2][0].pilier,carte2:p.mains[2][0].id});
 return {r,p,sommet:p.plis[pilier].at(-1),total:totauxParPilier(p,gagnant)};
}
let n=0;
for(const couleur of PILIERS) for(const pilier of PILIERS) for(const gagnant of [1,2]) for(const ouvre of [1,2]){
 const {r,p,sommet,total}=simuler({couleur,pilier,gagnant,ouvre});
 const cas=[couleur,pilier,gagnant,ouvre].join(" / ");
 assert(r.gagnant===gagnant&&r.butin===50,cas+" pot");
 assert(sommet.pilier===couleur&&p.plis[pilier].length===2,cas+" ordre");
 assert(r.bonusCouleur?.joueur===gagnant&&r.bonusCouleur.pilier===couleur&&r.bonusCouleur.points===40&&!r.bonusAccord,cas+" bonus");
 for(const col of PILIERS)assert(total[col]===(col===couleur?40:0)+(col===pilier?50:0),cas+" points par pilier");
 n++;
}
for(const couleur of PILIERS){
 const pilier=PILIERS.find(p=>p!==couleur);
 for(const condition of [{alignes:false},{jour:20261209},{deja:true}]){
  const {r,sommet}=simuler({couleur,pilier,gagnant:1,ouvre:2,...condition});
  assert(!r.bonusCouleur&&sommet.pilier===pilier,"protection des autres cas "+couleur);
 }
}
assert(n===64,"Nombre de scénarios");
console.log("64 combinaisons valides et 12 cas sans bonus ont été vérifiés.");
`,{console});
