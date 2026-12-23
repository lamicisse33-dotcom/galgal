/* Localisation of the interface only. Game state, card identifiers and scores remain unchanged. */
(()=>{
'use strict';
const key='atoutvie-language';
let language='en';try{if(localStorage.getItem(key)==='fr')language='fr'}catch{}
const dict=new Map(`Attends ton tour|Wait for your turn
Les cartes jouées apparaîtront ici.|Played cards will appear here.
Choisis une carte|Choose a card
Choisis un pilier|Choose a pillar
Ton nom|Your name
Choisis ton mode de jeu|Choose your game mode
Deux équipes de deux|Two teams of two
Face à un autre joueur|Against another player
⚔ Duel à 2|⚔ Two-player duel
♟ Table à 4|♟ Four-player table
Rejoindre mon salon précédent|Return to my previous room
Reprendre mon salon précédent|Return to my previous room
Un ami t’invite à jouer à ATOUT VIE.|A friend invites you to play ATOUT VIE.
La partie commence dès que tous les joueurs ont rejoint.|The match starts when all players have joined.
Rejoindre une partie|Join a match
Rejoindre la partie|Join match
Inviter des amis|Invite friends
Inviter un ami à jouer avec moi|Create a room
Partie en pause|Game paused
Quitter la partie|Leave match
Que souhaites-tu faire ?|What would you like to do?
Un autre joueur a mis la partie en pause.|Another player paused the match.
Invitation de revanche reçue.|Rematch invitation received.
Invitation envoyée · en attente de la réponse…|Invitation sent · waiting for a reply…
La série est terminée.|The series is over.
Terminer la série|End series
Tu remportes la série|You win the series
Braqueur|Thief
Connexion au serveur…|Connecting to the server…
Connexion au salon…|Connecting to the room…
Connexion interrompue. Reconnexion automatique…|Connection lost. Reconnecting automatically…
En attente…|Waiting…
La partie reprendra automatiquement au retour du joueur (10 minutes maximum).|The match resumes automatically when the player returns (up to 10 minutes).
Quitter le duel|Leave duel
En attente|Waiting
Langue|Language
Voix du jeu|Game voice
Voix féminine|Female voice
Voix masculine|Male voice
Écouter la voix|Listen to voice
Voix indisponible dans cette langue sur cet appareil.|Voice unavailable in this language on this device.
Annonces brèves : événements importants uniquement.|Short announcements: important events only.
Solo disponible hors connexion.|Solo available offline.
Préparation du jeu hors connexion…|Preparing offline play…
🌐 Langue|🌐 Language
Jouer|Play
Reprendre ma partie|Resume my game
Ton nom de joueur|Your player name
Entre ton nom pour retrouver les scores de tes parties sur cet appareil.|Enter your name to keep your game scores on this device.
Création originale de KHALAM · © 2026 · Tous droits réservés.|Original KHALAM creation · © 2026 · All rights reserved.
Découvrir ATOUT VIE · Création et droits de KHALAM|Discover ATOUT VIE · Creation and rights of KHALAM
Choisir la langue|Choose language
Quatre piliers de la vie —|Four pillars of life —
. Seize manches. Chaque pilier va à qui y a le plus de points : le plus de piliers gagne.|. Sixteen tricks. Each pillar goes to the player with the most points on it: the most pillars wins.
. Dix manches. Le plus de points gagne.|. Ten tricks. The most points wins.
Choisis un pilier|Choose a pillar
en touchant son emblème — ou touche directement une carte : son pilier est choisi en même temps. L’adversaire doit en prendre un autre.|by tapping its emblem — or tap a card directly to choose its pillar. Your opponent must choose another.
Pose une carte|Play a card
de ce pilier : glisse-la, ou touche-la deux fois.|from that pillar: drag it or double-tap it.
La plus forte gagne la somme des deux.|The highest card wins the sum of both.
Elle va sur le pilier de ta carte : prends la tête du plus de piliers. Tes jokers : bouton 🃏 sous le plateau.|The points go to your card’s pillar: lead in as many pillars as possible. Your jokers are under the board (🃏).
Gagne une manche dans les quatre piliers : +40. Tes jokers : bouton 🃏 sous le plateau.|Win a trick in all four pillars: +40. Your jokers are under the board (🃏).
Compte les cartes : il y en a 32, toujours les mêmes.|Track the cards: there are 32, always the same.
🃏 Jokers|🃏 Jokers
© 2026 KHALAM · Tous droits réservés.|© 2026 KHALAM · All rights reserved.
La partie est à toi.|You win the game.
La partie est à elle.|AI wins the game.
Partie nulle.|Draw.
QR code vers atoutvie.khalam.app|QR code to atoutvie.khalam.app
Langue de l’interface|Interface language
Le choix est conservé sur cet appareil.|Your choice is saved on this device.
Paramètres|Settings
par KHALAM · Paramètres|by KHALAM · Settings
par KHALAM|by KHALAM
‹ Retour aux paramètres|‹ Back to settings
Retour aux paramètres|Back to settings
Reprendre la partie|Resume game
♟ Solo|♟ Solo
Difficulté · Verdict · Nombre de manches|Difficulty · Victory condition · Number of tricks
🌐 Multijoueur|🌐 Multiplayer
Multijoueur|Multiplayer
Duel à deux · Table à quatre|Two-player duel · Four-player table
🂠 Apparence|🂠 Appearance
Apparence|Appearance
Choisir un dos de carte|Choose a card back
♫ Son|♫ Sound
Son|Sound
Musique · Effets · Voix|Music · Effects · Voice
Comment jouer|How to play
COMMENT JOUER|HOW TO PLAY
Comment jouer · Guide illustré|How to play · Illustrated guide
Guide illustré complet · FR / EN / العربية|Full illustrated guide · FR / EN / العربية
🏆 Mon palmarès|🏆 My records
⌂ Menu d’accueil|⌂ Home menu
Accueil|Home
Fermer|Close
Ouvrir|Open
Retour|Back
Annuler|Cancel
Confirmer|Confirm
Continuer|Continue
Rejouer|Play again
REJOUER|PLAY AGAIN
Partager|Share
PARTAGER|SHARE
Détails du résultat|Result details
Revoir toute la partie|Replay the whole game
↶ Revoir toute la partie|↶ Replay the whole game
VICTOIRE|VICTORY
DÉFAITE|DEFEAT
ÉGALITÉ|DRAW
TOI|YOU
ELLE|AI
Toi|You
Elle|AI
Nord|North
Est|East
Ouest|West
Spiritualité|Spirituality
Amour|Love
Santé|Health
Argent|Money
Spiritualité, Amour, Santé, Argent|Spirituality, Love, Health, Money
Détachement|Detachment
Ouverture|Openness
Ancrage|Grounding
Intention|Intention
Compréhension|Understanding
Intégrité|Integrity
Abondance|Abundance
Confiance|Trust
Joie|Joy
Loyauté|Loyalty
Chaleur|Warmth
Gratitude|Gratitude
Don|Giving
Engagement|Commitment
Bienveillance|Kindness
Douceur|Gentleness
Prudence|Caution
Repos|Rest
Discipline|Discipline
Prévoyance|Foresight
Mesure|Moderation
Réconfort|Comfort
Longévité|Longevity
Plénitude|Fulfilment
Parole|Word
Sagesse|Wisdom
Partage|Sharing
Stabilité|Stability
Justesse|Fairness
Responsabilité|Responsibility
Fiabilité|Reliability
Générosité|Generosity
Piliers|Pillars
Classique|Classic
Équilibre|Balance
Convergence|Convergence
Couleur|Colour
Carré de Vie|Square of Life
Dernier Défi|Last Challenge
Verdict de la Balance|Balance Verdict
Multiplicateur|Multiplier
Bouclier|Shield
Fantôme|Ghost
👻 Fantôme|👻 Ghost
Difficulté|Difficulty
Apprentie|Apprentice
Sage|Sage
Verdict|Victory condition
Manches par partie|Tricks per game
Choisis ton niveau de difficulté|Choose your difficulty
Le changement de durée prend effet à la partie suivante.|The new length applies to the next game.
Jouer avec des amis|Play with friends
Choisis un duel à deux ou une table à quatre dans le salon en ligne.|Choose a two-player duel or a four-player table in the online lobby.
🌐 Jouer en ligne · 2 ou 4 joueurs|🌐 Play online · 2 or 4 players
🔊 Effets du jeu|🔊 Sound effects
🎵 Musique|🎵 Music
Activer le son|Enable sound
Couper le son|Mute sound
🗣️ Voix : activée — couper|🗣️ Voice: on — mute
🗣️ Voix : coupée — activer|🗣️ Voice: off — enable
La voix annonce le pilier choisi et, à égalité, qui emporte la manche.|The voice announces the chosen pillar and the winner in a tie.
☀️ Donne du jour|☀️ Daily Deal
Donne du jour|Daily Deal
Installer ATOUT VIE|Install ATOUT VIE
Installer l’application|Install the app
Mettre à jour le jeu|Update game
Bordeaux classique|Classic burgundy
Ivoire classique|Classic ivory
Bleu classique|Classic blue
Bordeaux|Burgundy
Ivoire|Ivory
Bleu royal|Royal blue
Violet impérial|Imperial purple
Émeraude royale|Royal emerald
Obsidienne rubis|Ruby obsidian
KHALAM · CRÉATION ORIGINALE|KHALAM · ORIGINAL CREATION
Quatre piliers. Une stratégie.|Four pillars. One strategy.
La vie distribue les cartes.|Life deals the cards.
L’intelligence construit la victoire.|Intelligence builds the victory.
Jeu de cartes de stratégie original conçu par un créateur sénégalais et développé par KHALAM à Dakar. Anticipation, réflexion, neuf combinaisons et défis entre amis.|An original strategy card game designed by a Senegalese creator and developed by KHALAM in Dakar. Anticipation, tactics, nine combinations and challenges with friends.
ENTRAÎNEMENT & STRATÉGIE|TRAINING & STRATEGY
Jouer en solo|Play solo
Défie l’Apprentie ou la Sage.|Challenge the Apprentice or the Sage.
MULTIJOUEUR EN LIGNE|ONLINE MULTIPLAYER
Duel à 2 • Table à 4|2-player duel • 4-player table
Découvrir le jeu|Discover the game
Fiche technique|Technical guide
© 2026 KHALAM — Tous droits réservés.|© 2026 KHALAM — All rights reserved.
Invention originale conçue et développée par KHALAM.|An original invention designed and developed by KHALAM.
Jouer en ligne · KHALAM|Play online · KHALAM
🌐 Jouer en ligne|🌐 Play online
Jouer en ligne|Play online
Paramètres des cartes|Card settings
🎙 Vocal|🎙 Voice
⏸ Pause|⏸ Pause
en ligne|online
Joueurs disponibles en ligne|Players available online
Joueurs connectés|Online players
Joueurs disponibles|Available players
Inviter des amis|Invite friends
Rejoindre une partie|Join a game
Ton nom|Your name
Enregistre ton nom.|Enter your name.
Un ami t’invite à jouer à ATOUT VIE.|A friend invited you to ATOUT VIE.
Choisis ton mode de jeu|Choose your game mode
⚔ Duel à 2|⚔ 2-player duel
♟ Table à 4|♟ 4-player table
Face à un autre joueur|Against another player
Deux équipes de deux|Two teams of two
Rejoindre|Join
Inviter un ami|Invite a friend
Actualiser|Refresh
Connexion au serveur…|Connecting to server…
Connexion impossible|Unable to connect
Reconnexion en cours…|Reconnecting…
Partie en pause|Game paused
Pli terminé|Trick complete
Validation…|Confirming…
À toi de jouer|Your turn
Quitter la partie|Leave game
Invitation à jouer|Game invitation
Accepter|Accept
Refuser|Decline
Invitation expirée.|Invitation expired.
Invitation envoyée. Continue ta partie !|Invitation sent. Keep playing!
Tu ouvres.|You lead.
Touche un pilier — ou directement une carte.|Tap a pillar or a card directly.
⚡ Elle a pris|⚡ AI chose
Prends un autre pilier, ou touche directement une carte.|Choose another pillar or tap a card directly.
🎴 Elle a posé|🎴 AI played
face cachée|face down
sur|on
Réponds avec une carte de|Respond with a card from
🎴 Les deux piliers sont pris.|🎴 Both pillars are selected.
Pose une carte de|Play a card from
Tu remportes la manche|You win the trick
Elle remporte la manche|AI wins the trick
égalité — avantage à celui qui a ouvert|tie — the opening player wins
Joue une carte ou lance le défi.|Play a card or start the challenge.
Réponds ou lance le défi.|Respond or start the challenge.
Touche un pilier éclairé pour le défier.|Tap a highlighted pillar to challenge it.
Touche une carte de ta main.|Tap a card in your hand.
Tu poses ta carte…|You play your card…
Elle pose sa carte…|AI plays its card…
1. Les quatre piliers|1. The four pillars
2. Remporter un pli|2. Win a trick
3. Les neuf combinaisons|3. The nine combinations
4. Les jokers|4. The jokers
5. Les moments décisifs|5. Decisive moments
6. Les modes de jeu|6. Game modes
7. Analyse ta partie|7. Review your game
8. Conversation vocale mains libres|8. Hands-free voice chat
ATOUT VIE · Création originale de KHALAM|ATOUT VIE · An original KHALAM creation
Domine le plus de piliers. En Classique, le meilleur total gagne.|Dominate the most pillars. In Classic, the highest total wins.
+65 points sur Santé|+65 points on Health
Choisis une carte ; ton adversaire répond sur un autre pilier si possible. La plus forte gagne les deux valeurs. À égalité, celui qui ouvre gagne. L’ouverture alterne.|Choose a card; your opponent responds with a different pillar if possible. The higher card wins both values. Ties go to the opening player. The opening turn alternates.
Couleur · +40|Colour · +40
Quatre sommets de même couleur : +40 sur ce pilier.|Four top cards of the same suit: +40 on that pillar.
Équilibre · +40|Balance · +40
Chaque sommet correspond à son pilier : +10 sur chacun.|Each top card matches its pillar: +10 on each.
Convergence · +20|Convergence · +20
Quatre couleurs différentes sans alignement parfait : +5 sur chacun.|Four different suits without perfect alignment: +5 on each.
Quatre à la suite – Ordre · +40|Four in a row – Ordered · +40
10–20–30–40 ou 20–30–40–50, croissant ou décroissant. Au pilier du pli.|10–20–30–40 or 20–30–40–50, ascending or descending. Points go to the winning pillar.
Quatre à la suite – Désordre · +20|Four in a row – Unordered · +20
Les mêmes valeurs dans un autre ordre. Au pilier du pli.|The same values in another order. Points go to the winning pillar.
Carré de Vie · +80|Square of Life · +80
Quatre valeurs identiques. Au pilier du pli gagné.|Four equal values. Points go to the winning pillar.
Alliance · +20|Alliance · +20
Deux cartes d’un pilier et deux cartes d’un autre. Au pilier du pli gagné.|Two cards from one pillar and two cards from another. Points go to the winning pillar.
Trilogie · +15|Trilogy · +15
Trois cartes d’un même pilier et une carte d’un autre. Au pilier du pli gagné.|Three cards from one pillar and one from another. Points go to the winning pillar.
Ascension · +30|Ascension · +30
Valeurs strictement croissantes dans l’ordre Spiritualité, Amour, Santé, Argent. Au pilier du pli gagné.|Strictly increasing values in Spirituality, Love, Health, Money order. Points go to the winning pillar.
Les légendes indiquent les positions des quatre piliers. Bonus compatibles cumulables et répétés si la combinaison reste présente après un pli gagné. Les neuf combinaisons s’appliquent en duel à deux hors Donne du jour ; à la table à quatre, Alliance, Trilogie et Ascension sont actives.|Labels show the positions of the four pillars. Compatible bonuses stack and may repeat if the combination remains after a winning trick. All nine combinations apply in two-player games except the Daily Deal; Alliance, Trilogy and Ascension are also active at the four-player table.
Remporte le pli même avec une carte plus faible.|Wins the trick even with a lower card.
Double les points du pli pour le vainqueur, sauf protection adverse applicable.|Doubles the winner’s trick points unless blocked by the opposing Shield.
Bloque le Brakeur adverse et protège contre son Multiplicateur pendant deux plis.|Blocks the opposing Brakeur and protects against its Multiplier for two tricks.
Fait apparaître une carte surprise de 5 à 50 points.|Reveals a surprise card worth 5 to 50 points.
Un joker par joueur et par pli.|One joker per player per trick.
Razzia anticipée|Early Razzia
Remporte les quatre piliers.|Win all four pillars.
Domine les quatre piliers avec exactement quatre cartes en main et une pioche vide : victoire immédiate.|Dominate all four pillars with exactly four cards in hand and an empty draw pile: instant victory.
Si tu es mené, défie un pilier adverse une fois pendant les deux derniers plis, même avec une autre couleur.|If behind, challenge an opposing pillar once in the final two tricks, even with a different suit.
À égalité en duel, quatre confrontations départagent les joueurs. Nouvelle pesée si nécessaire.|In a tied duel, four confrontations decide the winner. Repeat the weighing if needed.
Razzia anticipée et Dernier Défi : duel Piliers, hors Donne du jour. En Classique : +40 pour un pli gagné dans chaque pilier.|Early Razzia and Last Challenge: Pillars duels, excluding the Daily Deal. Classic: +40 for winning a trick in each pillar.
♟ Contre l’IA|♟ Against AI
Affronte l’Apprentie ou la Sage en duel.|Challenge the Apprentice or Sage in a duel.
♣ Table à quatre|♣ Four-player table
Toi et Nord contre Est et Ouest : deux équipes, huit plis. Conteste un pilier adverse ; une carte hors couleur vaut zéro.|You and North against East and West: two teams, eight tricks. Challenge an opposing pillar; an off-suit card scores zero.
☀ Donne du jour|☀ Daily Deal
Même défi pour tous : seule la première tentative compte.|Same challenge for everyone: only the first attempt counts.
🌐 Jeu à distance|🌐 Online play
Duel en ligne à deux ou table en ligne à quatre : ouvre le salon, choisis un joueur disponible et attends son acceptation. |Two-player duel or four-player table: open the lobby, select an available player and wait for acceptance.
Duel en ligne|Online duel
Après acceptation de l’appel et autorisation du micro, les deux joueurs discutent librement pendant la partie. Chacun peut couper son micro ou raccrocher.|After accepting the call and granting microphone access, both players can talk freely during the game. Either may mute or hang up.
Reviens sur les plis, comprends tes erreurs et retrouve tes scores.|Review tricks, understand your mistakes and see your scores.
Joue sur ton téléphone|Play on your phone
Scanne pour ouvrir ATOUT VIE.|Scan to open ATOUT VIE.
En savoir plus|Learn more
Comment jouer · Guide illustré|How to play · Illustrated guide
Double-touche une carte jouable pour la poser en ligne.|Double-tap a playable card to play it online.
Entraîne-toi en solo, puis défie les joueurs connectés.|Practise solo, then challenge online players.
En cas d’égalité, la Balance départage les joueurs.|In a tie, the Balance decides the winner.
`.trim().split('\n').map(x=>x.trim().split('|')));
const patterns=[
 [/^Partie (\d+) · Pli (\d+)\/(\d+)$/,"Game $1 · Trick $2/$3"],
 [/^(.+) \(toi\)(.*)$/,"$1 (you)$2"],
 [/^(.*?) · (Spiritualité|Amour|Santé|Argent)$/,(m,n,p)=>n+" · "+dict.get(p)],
 [/^(\d+) \/ (\d+) joueurs prêts$/,"$1 / $2 players ready"],
 [/^(\d+) \/ (\d+) parties$/,"$1 / $2 games"],

 [/^(\d+) manches?$/,'$1 tricks'],[/^1 carte$/,'1 card'],[/^(\d+) cartes?$/,'$1 cards'],
 [/^🃏 Mes jokers \((\d+)\)$/,'🃏 My jokers ($1)'],[/^Salon · (.*)$/,'Lobby · $1'],
 [/^Tour de (.*)$/,'Turn: $1'],[/^En attente de (.*)$/,'Waiting for $1'],
 [/^Pli (\d+)$/,'Trick $1'],[/^Manche (\d+)$/,'Trick $1'],
 [/^☀️ Donne du jour · (.*)$/,'☀️ Daily Deal · $1'],
 [/^(.+) armé$/,'$1 armed'],[/^— il s’appliquera à la carte que tu vas poser\.$/,'— it applies to the card you play next.'],
 [/^Piliers :$/,'Pillars:'],[/^Classique :$/,'Classic:'],
 [/^chaque pilier va à qui y a gagné le plus de points\. Le plus de piliers l’emporte ; à égalité, une manche décisive\.$/,'Each pillar goes to the player with the most points on it. Most pillars wins; a tie triggers a decider.'],
 [/^le plus gros total gagne, et \+40 à qui remporte une manche dans les quatre piliers\.$/,'The highest total wins, with +40 for winning one trick in every pillar.'],
 [/^(Spiritualité|Amour|Santé|Argent)([. !]|\s+\d+)?$/,(m,p,s)=>dict.get(p)+(s||'')],
 [/^([\d]+) contre ([\d]+)$/,'$1 against $2'],
 [/^Quatre à la suite — Ordre(.*)$/,'Four in a row — Ordered$1'],
 [/^Quatre à la suite — Désordre(.*)$/,'Four in a row — Unordered$1'],
 [/^(.*) · pioche (\d+)$/,(m,x,n)=>x.replace('Apprentie','Apprentice')+' · draw pile '+n],
 [/^Deux partout ; le Verdict de la Balance est à toi\. La partie est à toi\.$/,'Two each; you win the Balance Verdict and the game.'],
 [/^Deux partout ; le Verdict de la Balance est à elle\. La partie est à elle\.$/,'Two each; the AI wins the Balance Verdict and the game.']
];
function translate(s){let t=s.trim(),v=dict.get(t);if(v===undefined){for(const [r,repl] of patterns){if(r.test(t)){v=t.replace(r,repl);break}}}return v===undefined?s:s.replace(t,v)}
const originals=new WeakMap(), attrs=new WeakMap(), skip='script,style,textarea,input,code,svg,[contenteditable],.av-joueur,[data-av-no-translate]';
function process(n){if(n.nodeType!==3||!n.parentElement||n.parentElement.closest(skip))return;const value=n.nodeValue;let rec=originals.get(n);if(rec&&value!==rec.shown)rec=null;const source=rec?rec.source:value;const shown=language==='en'?translate(source):source;if(shown!==value)n.nodeValue=shown;originals.set(n,{source,shown})}
function attributes(e){if(e.closest(skip)&&!e.matches('input'))return;let rec=attrs.get(e)||{};for(const a of ['title','aria-label','placeholder','alt']){if(!e.hasAttribute(a))continue;const val=e.getAttribute(a),old=rec[a],source=old&&old.shown===val?old.source:val,shown=language==='en'?translate(source):source;if(shown!==val)e.setAttribute(a,shown);rec[a]={source,shown}}attrs.set(e,rec);if(e.matches('a[href]')&&!e.hasAttribute('hreflang')){const original=e.getAttribute('href');const doc=original.match(/^(comment-jouer|a-propos|fiche-technique)(?:-en)?\.html$/);if(doc){e.dataset.avDoc=doc[1];if(doc[1]==='comment-jouer')e.dataset.avGuide='1';e.setAttribute('href',doc[1]+(language==='en'?'-en':'')+'.html')}}}
function scan(root){if(root.nodeType===3){process(root);return}if(root.nodeType!==1&&root.nodeType!==9)return;if(root.nodeType===1){if(root.matches(skip)&&!root.matches('input'))return;attributes(root)}let w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);while(w.nextNode())process(w.currentNode);root.querySelectorAll('[title],[aria-label],[placeholder],[alt],a[href="comment-jouer.html"],a[href="comment-jouer-en.html"],a[href="a-propos.html"],a[href="a-propos-en.html"],a[href="fiche-technique.html"],a[href="fiche-technique-en.html"],a[data-av-doc]').forEach(attributes)}
function set(v){if(!['fr','en'].includes(v))return;language=v;try{localStorage.setItem(key,v)}catch{}document.documentElement.lang=v;scan(document);document.querySelectorAll('[data-av-language]').forEach(s=>s.value=v);document.dispatchEvent(new CustomEvent('av-language-change',{detail:v}))}
function picker(){return '<div class="av-language-picker" style="margin:12px 0"><label style="display:flex;align-items:center;justify-content:space-between;gap:12px"><b>Langue de l’interface</b><select data-av-language aria-label="Choisir la langue" style="font:inherit;color:inherit;background:#172334;border:1px solid #d2b879;border-radius:8px;padding:9px;max-width:54%"><option value="fr"'+(language==='fr'?' selected':'')+'>Français</option><option value="en"'+(language==='en'?' selected':'')+'>English</option></select></label><p style="font-size:12px;opacity:.8">Le choix est conservé sur cet appareil.</p></div>'+(window.AVVoiceLanguage?.picker()||'')}
window.AVLanguage={get:()=>language,set,picker,translate:s=>language==='en'?translate(s):s};
document.documentElement.lang=language;
document.addEventListener('change',e=>{if(e.target.matches('[data-av-language]'))set(e.target.value)});
window.addEventListener('storage',e=>{if(e.key===key)set(e.newValue==='fr'?'fr':'en')});
function start(){scan(document);new MutationObserver(records=>{for(const r of records){if(r.type==='characterData')process(r.target);else if(r.type==='attributes')attributes(r.target);else r.addedNodes.forEach(scan)}}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['title','aria-label','placeholder','alt']});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
