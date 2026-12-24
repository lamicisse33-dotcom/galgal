/* ATOUT VIE — KHALAM. French source keys never change game identifiers. */
(()=>{
'use strict';
const languages=['fr','en','ar','es','zh'],cols={en:1,ar:2,es:3,zh:4};
const norm=s=>String(s).trim().replace(/[’‘]/g,"'").replace(/\s+/g,' ');
const rows=`Langue|Language|اللغة|Idioma|语言
Voix du jeu|Game voice|صوت اللعبة|Voz del juego|游戏语音
Voix féminine|Female voice|صوت نسائي|Voz femenina|女声
Voix masculine|Male voice|صوت رجالي|Voz masculina|男声
Écouter la voix|Listen to voice|استمع إلى الصوت|Escuchar la voz|试听语音
Voix indisponible dans cette langue sur cet appareil.|Voice unavailable in this language on this device.|الصوت غير متاح بهذه اللغة على هذا الجهاز.|La voz no está disponible en este idioma en este dispositivo.|此设备不支持该语言的语音。
Annonces brèves : événements importants uniquement.|Short announcements: important events only.|إعلانات قصيرة للأحداث المهمة فقط.|Avisos breves: solo eventos importantes.|仅播报重要事件。
Solo disponible hors connexion.|Solo available offline.|اللعب الفردي متاح دون اتصال.|El modo individual está disponible sin conexión.|单人模式支持离线游玩。
Préparation du jeu hors connexion…|Preparing offline play…|جارٍ تجهيز اللعب دون اتصال…|Preparando el juego sin conexión…|正在准备离线游戏…
🌐 Langue|🌐 Language|🌐 اللغة|🌐 Idioma|🌐 语言
Jouer|Play|العب|Jugar|开始游戏
Reprendre ma partie|Resume my game|استئناف لعبتي|Continuar mi partida|继续我的游戏
Ton nom de joueur|Your player name|اسم اللاعب|Tu nombre de jugador|玩家名称
Entre ton nom pour retrouver les scores de tes parties sur cet appareil.|Enter your name to keep your game scores on this device.|أدخل اسمك لحفظ نتائج ألعابك على هذا الجهاز.|Introduce tu nombre para conservar tus resultados en este dispositivo.|输入名称以在此设备保存游戏成绩。
Création originale de KHALAM · © 2026 · Tous droits réservés.|Original KHALAM creation · © 2026 · All rights reserved.|إبداع أصلي من KHALAM · © 2026 · جميع الحقوق محفوظة.|Creación original de KHALAM · © 2026 · Todos los derechos reservados.|KHALAM 原创 · © 2026 · 版权所有。
Découvrir ATOUT VIE · Création et droits de KHALAM|Discover ATOUT VIE · Creation and rights of KHALAM|اكتشف ATOUT VIE · إبداع وحقوق KHALAM|Descubre ATOUT VIE · Creación y derechos de KHALAM|探索 ATOUT VIE · KHALAM 原创与版权
Choisir la langue|Choose language|اختر اللغة|Elegir idioma|选择语言
Quatre piliers de la vie —|Four pillars of life —|ركائز الحياة الأربع —|Los cuatro pilares de la vida —|人生四大支柱 —
. Seize manches. Chaque pilier va à qui y a le plus de points : le plus de piliers gagne.|. Sixteen tricks. Each pillar goes to the player with the most points on it: the most pillars wins.|. ست عشرة جولة. يفوز بكل ركيزة صاحب أعلى نقاط فيها، والفائز هو من يهيمن على أكبر عدد من الركائز.|. Dieciséis bazas. Cada pilar lo gana quien tenga más puntos; gana quien domine más pilares.|。十六墩。每个支柱由得分最高者赢得；赢得最多支柱者获胜。
. Dix manches. Le plus de points gagne.|. Ten tricks. The most points wins.|. عشر جولات. يفوز صاحب أعلى مجموع نقاط.|. Diez bazas. Gana quien consiga más puntos.|。十墩。总分最高者获胜。
Choisis un pilier|Choose a pillar|اختر ركيزة|Elige un pilar|选择一个支柱
en touchant son emblème — ou touche directement une carte : son pilier est choisi en même temps. L’adversaire doit en prendre un autre.|by tapping its emblem — or tap a card directly to choose its pillar. Your opponent must choose another.|بلمس رمزها، أو المس بطاقة مباشرة لاختيار ركيزتها. على خصمك اختيار ركيزة أخرى.|Toca su emblema o directamente una carta para elegir su pilar. Tu rival debe elegir otro.|点击徽标或直接点击一张牌来选择对应支柱。对手须选择另一个支柱。
Pose une carte|Play a card|العب بطاقة|Juega una carta|出一张牌
de ce pilier : glisse-la, ou touche-la deux fois.|from that pillar: drag it or double-tap it.|من هذه الركيزة: اسحبها أو المسها مرتين.|de ese pilar: arrástrala o tócala dos veces.|属于该支柱：拖动或双击出牌。
La plus forte gagne la somme des deux.|The highest card wins the sum of both.|البطاقة الأقوى تفوز بمجموع القيمتين.|La carta más fuerte gana la suma de ambas.|较大的牌赢得两张牌的点数之和。
Elle va sur le pilier de ta carte : prends la tête du plus de piliers. Tes jokers : bouton 🃏 sous le plateau.|The points go to your card’s pillar: lead in as many pillars as possible. Your jokers are under the board (🃏).|تذهب النقاط إلى ركيزة بطاقتك. تصدّر أكبر عدد من الركائز. الجوكرات تحت اللوحة 🃏.|Los puntos van al pilar de tu carta. Domina tantos pilares como puedas. Tus comodines están bajo el tablero 🃏.|点数计入你出牌的支柱。尽可能多地领先。王牌在牌桌下方 🃏。
Gagne une manche dans les quatre piliers : +40. Tes jokers : bouton 🃏 sous le plateau.|Win a trick in all four pillars: +40. Your jokers are under the board (🃏).|اربح جولة في الركائز الأربع لتحصل على 40 نقطة إضافية. الجوكرات تحت اللوحة 🃏.|Gana una baza en los cuatro pilares: +40. Tus comodines están bajo el tablero 🃏.|在四个支柱各赢一墩可获 +40。王牌在牌桌下方 🃏。
Compte les cartes : il y en a 32, toujours les mêmes.|Track the cards: there are 32, always the same.|تابع البطاقات: عددها 32، وهي نفسها دائماً.|Cuenta las cartas: son 32, siempre las mismas.|记住牌张：共有32张，始终相同。
🃏 Jokers|🃏 Jokers|🃏 جوكرات|🃏 Comodines|🃏 王牌
© 2026 KHALAM · Tous droits réservés.|© 2026 KHALAM · All rights reserved.|© 2026 KHALAM · جميع الحقوق محفوظة.|© 2026 KHALAM · Todos los derechos reservados.|© 2026 KHALAM · 版权所有。
La partie est à toi.|You win the game.|لقد فزت بالمباراة.|Has ganado la partida.|你赢得了游戏。
La partie est à elle.|AI wins the game.|فاز الخصم بالمباراة.|El rival gana la partida.|对手赢得了游戏。
Partie nulle.|Draw.|تعادل.|Empate.|平局。
QR code vers atoutvie.khalam.app|QR code to atoutvie.khalam.app|رمز QR لموقع atoutvie.khalam.app|Código QR de atoutvie.khalam.app|atoutvie.khalam.app 的二维码
Langue de l’interface|Interface language|لغة الواجهة|Idioma de la interfaz|界面语言
Le choix est conservé sur cet appareil.|Your choice is saved on this device.|يُحفظ اختيارك على هذا الجهاز.|Tu elección se guarda en este dispositivo.|选择将保存在此设备。
Paramètres|Settings|الإعدادات|Configuración|设置
par KHALAM · Paramètres|by KHALAM · Settings|من KHALAM · الإعدادات|por KHALAM · Configuración|KHALAM · 设置
par KHALAM|by KHALAM|من KHALAM|por KHALAM|由 KHALAM 制作
‹ Retour aux paramètres|‹ Back to settings|‹ العودة إلى الإعدادات|‹ Volver a configuración|‹ 返回设置
Retour aux paramètres|Back to settings|العودة إلى الإعدادات|Volver a configuración|返回设置
Reprendre la partie|Resume game|استئناف المباراة|Reanudar la partida|继续游戏
♟ Solo|♟ Solo|♟ فردي|♟ Individual|♟ 单人
Difficulté · Verdict · Nombre de manches|Difficulty · Victory condition · Number of tricks|الصعوبة · شرط الفوز · عدد الجولات|Dificultad · Condición de victoria · Número de bazas|难度 · 胜利条件 · 墩数
🌐 Multijoueur|🌐 Multiplayer|🌐 متعدد اللاعبين|🌐 Multijugador|🌐 多人
Multijoueur|Multiplayer|متعدد اللاعبين|Multijugador|多人
Duel à deux · Table à quatre|Two-player duel · Four-player table|مبارزة ثنائية · طاولة رباعية|Duelo de dos · Mesa de cuatro|双人对决 · 四人牌桌
🂠 Apparence|🂠 Appearance|🂠 المظهر|🂠 Apariencia|🂠 外观
Apparence|Appearance|المظهر|Apariencia|外观
Choisir un dos de carte|Choose a card back|اختر ظهر البطاقة|Elegir reverso de carta|选择牌背
♫ Son|♫ Sound|♫ الصوت|♫ Sonido|♫ 声音
Son|Sound|الصوت|Sonido|声音
Musique · Effets · Voix|Music · Effects · Voice|الموسيقى · المؤثرات · الصوت|Música · Efectos · Voz|音乐 · 音效 · 语音
Comment jouer|How to play|طريقة اللعب|Cómo jugar|玩法说明
COMMENT JOUER|HOW TO PLAY|طريقة اللعب|CÓMO JUGAR|玩法说明
Comment jouer · Guide illustré|How to play · Illustrated guide|طريقة اللعب · دليل مصور|Cómo jugar · Guía ilustrada|玩法说明 · 图解指南
Guide illustré complet · FR / EN / العربية|Full illustrated guide · FR / EN / العربية|الدليل المصور الكامل · FR / EN / العربية|Guía ilustrada completa · FR / EN / العربية|完整图解指南 · FR / EN / العربية
🏆 Mon palmarès|🏆 My records|🏆 سجل إنجازاتي|🏆 Mi historial|🏆 我的战绩
⌂ Menu d’accueil|⌂ Home menu|⌂ القائمة الرئيسية|⌂ Menú principal|⌂ 主菜单
Accueil|Home|الرئيسية|Inicio|首页
Fermer|Close|إغلاق|Cerrar|关闭
Ouvrir|Open|فتح|Abrir|打开
Retour|Back|رجوع|Volver|返回
Annuler|Cancel|إلغاء|Cancelar|取消
Confirmer|Confirm|تأكيد|Confirmar|确认
Continuer|Continue|متابعة|Continuar|继续
Rejouer|Play again|العب مجدداً|Volver a jugar|再玩一次
REJOUER|PLAY AGAIN|العب مجدداً|VOLVER A JUGAR|再玩一次
Partager|Share|مشاركة|Compartir|分享
PARTAGER|SHARE|مشاركة|COMPARTIR|分享
Détails du résultat|Result details|تفاصيل النتيجة|Detalles del resultado|结果详情
Revoir toute la partie|Replay the whole game|إعادة مشاهدة المباراة كاملة|Revisar toda la partida|回看整局游戏
↶ Revoir toute la partie|↶ Replay the whole game|↶ إعادة مشاهدة المباراة كاملة|↶ Revisar toda la partida|↶ 回看整局游戏
VICTOIRE|VICTORY|انتصار|VICTORIA|胜利
DÉFAITE|DEFEAT|هزيمة|DERROTA|失败
ÉGALITÉ|DRAW|تعادل|EMPATE|平局
TOI|YOU|أنت|TÚ|你
ELLE|AI|الخصم|RIVAL|对手
Toi|You|أنت|Tú|你
Elle|AI|الخصم|Rival|对手
Nord|North|الشمال|Norte|北
Est|East|الشرق|Este|东
Ouest|West|الغرب|Oeste|西
Spiritualité|Spirituality|الروحانية|Espiritualidad|精神
Amour|Love|الحب|Amor|爱
Santé|Health|الصحة|Salud|健康
Argent|Money|المال|Dinero|财富
Spiritualité, Amour, Santé, Argent|Spirituality, Love, Health, Money|الروحانية، الحب، الصحة، المال|Espiritualidad, Amor, Salud, Dinero|精神、爱、健康、财富
Détachement|Detachment|التجرد|Desapego|超脱
Ouverture|Openness|الانفتاح|Apertura|开放
Ancrage|Grounding|الثبات|Arraigo|扎根
Intention|Intention|النية|Intención|意念
Compréhension|Understanding|التفاهم|Comprensión|理解
Intégrité|Integrity|النزاهة|Integridad|诚信
Abondance|Abundance|الوفرة|Abundancia|丰盛
Confiance|Trust|الثقة|Confianza|信任
Joie|Joy|الفرح|Alegría|喜悦
Loyauté|Loyalty|الوفاء|Lealtad|忠诚
Chaleur|Warmth|الدفء|Calidez|温暖
Gratitude|Gratitude|الامتنان|Gratitud|感恩
Don|Giving|العطاء|Entrega|奉献
Engagement|Commitment|الالتزام|Compromiso|承诺
Bienveillance|Kindness|الإحسان|Benevolencia|善意
Douceur|Gentleness|اللطف|Ternura|温柔
Prudence|Caution|الحذر|Prudencia|谨慎
Repos|Rest|الراحة|Descanso|休息
Discipline|Discipline|الانضباط|Disciplina|自律
Prévoyance|Foresight|طول النظر|Previsión|远见
Mesure|Moderation|الاعتدال|Moderación|适度
Réconfort|Comfort|المواساة|Consuelo|慰藉
Longévité|Longevity|طول العمر|Longevidad|长寿
Plénitude|Fulfilment|الاكتمال|Plenitud|圆满
Parole|Word|الكلمة|Palabra|诺言
Sagesse|Wisdom|الحكمة|Sabiduría|智慧
Partage|Sharing|المشاركة|Compartir|共享
Stabilité|Stability|الاستقرار|Estabilidad|稳定
Justesse|Fairness|الإنصاف|Equidad|公正
Responsabilité|Responsibility|المسؤولية|Responsabilidad|责任
Fiabilité|Reliability|الموثوقية|Fiabilidad|可靠
Générosité|Generosity|الكرم|Generosidad|慷慨
Piliers|Pillars|الركائز|Pilares|支柱
Classique|Classic|كلاسيكي|Clásico|经典
Équilibre|Balance|التوازن|Equilibrio|平衡
Convergence|Convergence|التلاقي|Convergencia|汇聚
Couleur|Colour|اللون|Color|同色
Carré de Vie|Square of Life|مربع الحياة|Cuadrado de la Vida|生命方阵
Dernier Défi|Last Challenge|التحدي الأخير|Último desafío|最终挑战
Verdict de la Balance|Balance Verdict|حكم الميزان|Veredicto de la balanza|天平裁决
Multiplicateur|Multiplier|المضاعف|Multiplicador|倍增
Bouclier|Shield|الدرع|Escudo|护盾
Fantôme|Ghost|الشبح|Fantasma|幽灵
👻 Fantôme|👻 Ghost|👻 الشبح|👻 Fantasma|👻 幽灵
Difficulté|Difficulty|الصعوبة|Dificultad|难度
Apprentie|Apprentice|المبتدئة|Aprendiz|学徒
Sage|Sage|الحكيمة|Sabia|智者
Verdict|Victory condition|شرط الفوز|Condición de victoria|胜利条件
Manches par partie|Tricks per game|عدد الجولات في المباراة|Bazas por partida|每局墩数
Choisis ton niveau de difficulté|Choose your difficulty|اختر مستوى الصعوبة|Elige tu nivel de dificultad|选择难度
Le changement de durée prend effet à la partie suivante.|The new length applies to the next game.|يسري تغيير المدة في المباراة القادمة.|La nueva duración se aplica a la siguiente partida.|新时长将在下一局生效。
Jouer avec des amis|Play with friends|العب مع الأصدقاء|Jugar con amigos|与好友游戏
Choisis un duel à deux ou une table à quatre dans le salon en ligne.|Choose a two-player duel or a four-player table in the online lobby.|اختر مبارزة ثنائية أو طاولة رباعية في الصالة الإلكترونية.|Elige un duelo de dos o una mesa de cuatro en la sala en línea.|在在线大厅选择双人对决或四人牌桌。
🌐 Jouer en ligne · 2 ou 4 joueurs|🌐 Play online · 2 or 4 players|🌐 العب عبر الإنترنت · لاعبان أو أربعة|🌐 Jugar en línea · 2 o 4 jugadores|🌐 在线游戏 · 2人或4人
🔊 Effets du jeu|🔊 Sound effects|🔊 مؤثرات اللعبة|🔊 Efectos del juego|🔊 游戏音效
🎵 Musique|🎵 Music|🎵 الموسيقى|🎵 Música|🎵 音乐
Activer le son|Enable sound|تفعيل الصوت|Activar sonido|开启声音
Couper le son|Mute sound|كتم الصوت|Silenciar sonido|静音
🗣️ Voix : activée — couper|🗣️ Voice: on — mute|🗣️ الصوت مفعّل — إيقاف|🗣️ Voz activada — desactivar|🗣️ 语音已开启 — 关闭
🗣️ Voix : coupée — activer|🗣️ Voice: off — enable|🗣️ الصوت متوقف — تفعيل|🗣️ Voz desactivada — activar|🗣️ 语音已关闭 — 开启
La voix annonce le pilier choisi et, à égalité, qui emporte la manche.|The voice announces the chosen pillar and the winner in a tie.|يعلن الصوت الركيزة المختارة، وعند التعادل، الفائز بالجولة.|La voz anuncia el pilar elegido y quién gana la baza en caso de empate.|语音播报所选支柱及平局时的获胜者。
☀️ Donne du jour|☀️ Daily Deal|☀️ تحدي اليوم|☀️ Reto del día|☀️ 每日挑战
Donne du jour|Daily Deal|تحدي اليوم|Reto del día|每日挑战
Installer ATOUT VIE|Install ATOUT VIE|ثبّت ATOUT VIE|Instalar ATOUT VIE|安装 ATOUT VIE
Installer l’application|Install the app|ثبّت التطبيق|Instalar la aplicación|安装应用
Mettre à jour le jeu|Update game|حدّث اللعبة|Actualizar el juego|更新游戏
Bordeaux classique|Classic burgundy|عنابي كلاسيكي|Burdeos clásico|经典酒红
Ivoire classique|Classic ivory|عاجي كلاسيكي|Marfil clásico|经典象牙白
Bleu classique|Classic blue|أزرق كلاسيكي|Azul clásico|经典蓝
Bordeaux|Burgundy|عنابي|Burdeos|酒红
Ivoire|Ivory|عاجي|Marfil|象牙白
Bleu royal|Royal blue|أزرق ملكي|Azul real|皇家蓝
Violet impérial|Imperial purple|بنفسجي إمبراطوري|Púrpura imperial|帝王紫
Émeraude royale|Royal emerald|زمردي ملكي|Esmeralda real|皇家翡翠
Obsidienne rubis|Ruby obsidian|سبج ياقوتي|Obsidiana rubí|红宝石黑曜
KHALAM · CRÉATION ORIGINALE|KHALAM · ORIGINAL CREATION|KHALAM · إبداع أصلي|KHALAM · CREACIÓN ORIGINAL|KHALAM · 原创作品
Quatre piliers. Une stratégie.|Four pillars. One strategy.|أربع ركائز. استراتيجية واحدة.|Cuatro pilares. Una estrategia.|四大支柱，一种策略。
La vie distribue les cartes.|Life deals the cards.|الحياة توزع البطاقات.|La vida reparte las cartas.|人生发牌。
L’intelligence construit la victoire.|Intelligence builds the victory.|الذكاء يصنع النصر.|La inteligencia construye la victoria.|智慧铸就胜利。
Jeu de cartes de stratégie original conçu par un créateur sénégalais et développé par KHALAM à Dakar. Anticipation, réflexion, neuf combinaisons et défis entre amis.|An original strategy card game designed by a Senegalese creator and developed by KHALAM in Dakar. Anticipation, tactics, nine combinations and challenges with friends.|لعبة بطاقات استراتيجية أصلية صممها مبدع سنغالي وطورتها KHALAM في داكار. التوقع والتفكير وتسع مجموعات وتحديات مع الأصدقاء.|Juego de cartas estratégico original diseñado por un creador senegalés y desarrollado por KHALAM en Dakar. Anticipación, reflexión, nueve combinaciones y desafíos con amigos.|由塞内加尔创作者设计、KHALAM 在达喀尔开发的原创策略卡牌游戏。预判、思考、九种组合及好友挑战。
ENTRAÎNEMENT & STRATÉGIE|TRAINING & STRATEGY|التدريب والاستراتيجية|ENTRENAMIENTO Y ESTRATEGIA|训练与策略
Jouer en solo|Play solo|العب فردياً|Jugar en solitario|单人游戏
Défie l’Apprentie ou la Sage.|Challenge the Apprentice or the Sage.|تحدَّ المبتدئة أو الحكيمة.|Desafía a la Aprendiz o la Sabia.|挑战学徒或智者。
MULTIJOUEUR EN LIGNE|ONLINE MULTIPLAYER|متعدد اللاعبين عبر الإنترنت|MULTIJUGADOR EN LÍNEA|在线多人
Duel à 2 • Table à 4|2-player duel • 4-player table|مبارزة ثنائية • طاولة رباعية|Duelo de 2 • Mesa de 4|双人对决 • 四人牌桌
Découvrir le jeu|Discover the game|اكتشف اللعبة|Descubrir el juego|了解游戏
Fiche technique|Technical guide|البطاقة التقنية|Ficha técnica|技术资料
© 2026 KHALAM — Tous droits réservés.|© 2026 KHALAM — All rights reserved.|© 2026 KHALAM — جميع الحقوق محفوظة.|© 2026 KHALAM — Todos los derechos reservados.|© 2026 KHALAM — 版权所有。
Invention originale conçue et développée par KHALAM.|An original invention designed and developed by KHALAM.|ابتكار أصلي صممته وطوّرته KHALAM.|Invención original diseñada y desarrollada por KHALAM.|由 KHALAM 原创设计与开发。
Jouer en ligne · KHALAM|Play online · KHALAM|العب عبر الإنترنت · KHALAM|Jugar en línea · KHALAM|在线游戏 · KHALAM
🌐 Jouer en ligne|🌐 Play online|🌐 العب عبر الإنترنت|🌐 Jugar en línea|🌐 在线游戏
Jouer en ligne|Play online|العب عبر الإنترنت|Jugar en línea|在线游戏
Paramètres des cartes|Card settings|إعدادات البطاقات|Configuración de cartas|卡牌设置
🎙 Vocal|🎙 Voice|🎙 محادثة صوتية|🎙 Voz|🎙 语音
⏸ Pause|⏸ Pause|⏸ توقف مؤقت|⏸ Pausa|⏸ 暂停
en ligne|online|متصل|en línea|在线
Joueurs disponibles en ligne|Players available online|اللاعبون المتاحون عبر الإنترنت|Jugadores disponibles en línea|在线可用玩家
Joueurs connectés|Online players|اللاعبون المتصلون|Jugadores conectados|在线玩家
Joueurs disponibles|Available players|اللاعبون المتاحون|Jugadores disponibles|可用玩家
Inviter des amis|Invite friends|دعوة الأصدقاء|Invitar amigos|邀请好友
Rejoindre une partie|Join a game|انضم إلى مباراة|Unirse a una partida|加入游戏
Ton nom|Your name|اسمك|Tu nombre|你的名字
Enregistre ton nom.|Enter your name.|سجّل اسمك.|Introduce tu nombre.|请输入名称。
Un ami t’invite à jouer à ATOUT VIE.|A friend invited you to ATOUT VIE.|دعاك صديق للعب ATOUT VIE.|Un amigo te invita a jugar ATOUT VIE.|好友邀请你玩 ATOUT VIE。
Choisis ton mode de jeu|Choose your game mode|اختر وضع اللعب|Elige el modo de juego|选择游戏模式
⚔ Duel à 2|⚔ 2-player duel|⚔ مبارزة ثنائية|⚔ Duelo de 2|⚔ 双人对决
♟ Table à 4|♟ 4-player table|♟ طاولة رباعية|♟ Mesa de 4|♟ 四人牌桌
Face à un autre joueur|Against another player|ضد لاعب آخر|Contra otro jugador|与另一位玩家对战
Deux équipes de deux|Two teams of two|فريقان من لاعبين|Dos equipos de dos|两队，每队两人
Rejoindre|Join|انضم|Unirse|加入
Inviter un ami|Invite a friend|دعوة صديق|Invitar a un amigo|邀请好友
Actualiser|Refresh|تحديث|Actualizar|刷新
Connexion au serveur…|Connecting to server…|جارٍ الاتصال بالخادم…|Conectando al servidor…|正在连接服务器…
Connexion impossible|Unable to connect|تعذر الاتصال|No se pudo conectar|无法连接
Reconnexion en cours…|Reconnecting…|إعادة الاتصال…|Reconectando…|正在重新连接…
Partie en pause|Game paused|المباراة متوقفة مؤقتاً|Partida en pausa|游戏已暂停
Pli terminé|Trick complete|انتهت الجولة|Baza terminada|本墩结束
Validation…|Confirming…|جارٍ التحقق…|Validando…|正在确认…
À toi de jouer|Your turn|حان دورك|Tu turno|轮到你了
Quitter la partie|Leave game|غادر المباراة|Salir de la partida|退出游戏
Invitation à jouer|Game invitation|دعوة للعب|Invitación a jugar|游戏邀请
Accepter|Accept|قبول|Aceptar|接受
Refuser|Decline|رفض|Rechazar|拒绝
Invitation expirée.|Invitation expired.|انتهت صلاحية الدعوة.|Invitación caducada.|邀请已过期。
Invitation envoyée. Continue ta partie !|Invitation sent. Keep playing!|أُرسلت الدعوة. واصل اللعب!|Invitación enviada. ¡Sigue jugando!|邀请已发送。继续游戏！
Tu ouvres.|You lead.|أنت تبدأ.|Tú abres.|你先出牌。
Touche un pilier — ou directement une carte.|Tap a pillar or a card directly.|المس ركيزة أو بطاقة مباشرة.|Toca un pilar o directamente una carta.|点击一个支柱或直接点击一张牌。
⚡ Elle a pris|⚡ AI chose|⚡ اختار الخصم|⚡ El rival eligió|⚡ 对手选择了
Prends un autre pilier, ou touche directement une carte.|Choose another pillar or tap a card directly.|اختر ركيزة أخرى أو المس بطاقة مباشرة.|Elige otro pilar o toca una carta directamente.|选择另一个支柱，或直接点击一张牌。
🎴 Elle a posé|🎴 AI played|🎴 لعب الخصم|🎴 El rival jugó|🎴 对手出了
face cachée|face down|مقلوبة|boca abajo|背面朝上
sur|on|على|en|在
Réponds avec une carte de|Respond with a card from|رد ببطاقة من|Responde con una carta de|请出一张属于
🎴 Les deux piliers sont pris.|🎴 Both pillars are selected.|🎴 تم اختيار الركيزتين.|🎴 Ambos pilares están elegidos.|🎴 两个支柱已选定。
Pose une carte de|Play a card from|العب بطاقة من|Juega una carta de|出一张属于
Tu remportes la manche|You win the trick|لقد ربحت الجولة|Ganas la baza|你赢得本墩
Elle remporte la manche|AI wins the trick|ربح الخصم الجولة|El rival gana la baza|对手赢得本墩
égalité — avantage à celui qui a ouvert|tie — the opening player wins|تعادل — الأفضلية لمن بدأ|empate — ventaja para quien abrió|平局 — 先出牌者获胜
Joue une carte ou lance le défi.|Play a card or start the challenge.|العب بطاقة أو ابدأ التحدي.|Juega una carta o inicia el desafío.|出牌或发起挑战。
Réponds ou lance le défi.|Respond or start the challenge.|رد أو ابدأ التحدي.|Responde o inicia el desafío.|应牌或发起挑战。
Touche un pilier éclairé pour le défier.|Tap a highlighted pillar to challenge it.|المس ركيزة مضيئة لتحديها.|Toca un pilar iluminado para desafiarlo.|点击高亮支柱进行挑战。
Touche une carte de ta main.|Tap a card in your hand.|المس بطاقة من يدك.|Toca una carta de tu mano.|点击手牌中的一张牌。
Tu poses ta carte…|You play your card…|أنت تلعب بطاقتك…|Estás jugando tu carta…|你正在出牌…
Elle pose sa carte…|AI plays its card…|الخصم يلعب بطاقته…|El rival está jugando su carta…|对手正在出牌…
1. Les quatre piliers|1. The four pillars|1. الركائز الأربع|1. Los cuatro pilares|1. 四大支柱
2. Remporter un pli|2. Win a trick|2. ربح الجولة|2. Ganar una baza|2. 赢得一墩
3. Les neuf combinaisons|3. The nine combinations|3. المجموعات التسع|3. Las nueve combinaciones|3. 九种组合
4. Les jokers|4. The jokers|4. الجوكرات|4. Los comodines|4. 王牌
5. Les moments décisifs|5. Decisive moments|5. اللحظات الحاسمة|5. Momentos decisivos|5. 决胜时刻
6. Les modes de jeu|6. Game modes|6. أوضاع اللعب|6. Modos de juego|6. 游戏模式
7. Analyse ta partie|7. Review your game|7. حلّل مباراتك|7. Analiza tu partida|7. 分析你的游戏
8. Conversation vocale mains libres|8. Hands-free voice chat|8. محادثة صوتية دون استخدام اليدين|8. Chat de voz manos libres|8. 免提语音通话
ATOUT VIE · Création originale de KHALAM|ATOUT VIE · An original KHALAM creation|ATOUT VIE · إبداع أصلي من KHALAM|ATOUT VIE · Creación original de KHALAM|ATOUT VIE · KHALAM 原创
Domine le plus de piliers. En Classique, le meilleur total gagne.|Dominate the most pillars. In Classic, the highest total wins.|سيطر على أكبر عدد من الركائز. في الوضع الكلاسيكي يفوز أعلى مجموع.|Domina el mayor número de pilares. En Clásico gana el mayor total.|赢得最多支柱。经典模式中总分最高者获胜。
+65 points sur Santé|+65 points on Health|+65 نقطة على الصحة|+65 puntos en Salud|健康 +65 分
Choisis une carte ; ton adversaire répond sur un autre pilier si possible. La plus forte gagne les deux valeurs. À égalité, celui qui ouvre gagne. L’ouverture alterne.|Choose a card; your opponent responds with a different pillar if possible. The higher card wins both values. Ties go to the opening player. The opening turn alternates.|اختر بطاقة؛ يرد خصمك من ركيزة أخرى إن أمكن. الأقوى تربح القيمتين. عند التعادل يفوز من بدأ. يتناوب اللاعبان على البداية.|Elige una carta; tu rival responde en otro pilar si puede. La más fuerte gana ambas cifras. En empate gana quien abre. Se alterna la apertura.|选择一张牌；对手尽可能从另一支柱应牌。较大的牌赢得两张牌的点数。平局时先出牌者胜。轮流先出。
Couleur · +40|Colour · +40|اللون · +40|Color · +40|同色 · +40
Quatre sommets de même couleur : +40 sur ce pilier.|Four top cards of the same suit: +40 on that pillar.|أربع بطاقات علوية من لون واحد: +40 على هذه الركيزة.|Cuatro cartas superiores del mismo color: +40 en ese pilar.|四张顶牌同色：该支柱 +40。
Équilibre · +40|Balance · +40|التوازن · +40|Equilibrio · +40|平衡 · +40
Chaque sommet correspond à son pilier : +10 sur chacun.|Each top card matches its pillar: +10 on each.|كل بطاقة علوية تطابق ركيزتها: +10 لكل منها.|Cada carta superior coincide con su pilar: +10 en cada uno.|每张顶牌匹配对应支柱：每个支柱 +10。
Convergence · +20|Convergence · +20|التلاقي · +20|Convergencia · +20|汇聚 · +20
Quatre couleurs différentes sans alignement parfait : +5 sur chacun.|Four different suits without perfect alignment: +5 on each.|أربعة ألوان مختلفة دون تطابق كامل: +5 لكل ركيزة.|Cuatro colores distintos sin alineación perfecta: +5 en cada pilar.|四色不同但未完全对应：每个支柱 +5。
Quatre à la suite – Ordre · +40|Four in a row – Ordered · +40|أربع متتالية – مرتبة · +40|Cuatro seguidas – Orden · +40|四连牌 — 有序 · +40
10–20–30–40 ou 20–30–40–50, croissant ou décroissant. Au pilier du pli.|10–20–30–40 or 20–30–40–50, ascending or descending. Points go to the winning pillar.|10–20–30–40 أو 20–30–40–50، تصاعدياً أو تنازلياً. النقاط لركيزة الجولة.|10–20–30–40 o 20–30–40–50, ascendente o descendente. Al pilar de la baza.|10–20–30–40 或 20–30–40–50，升序或降序。计入本墩支柱。
Quatre à la suite – Désordre · +20|Four in a row – Unordered · +20|أربع متتالية – غير مرتبة · +20|Cuatro seguidas – Desorden · +20|四连牌 — 无序 · +20
Les mêmes valeurs dans un autre ordre. Au pilier du pli.|The same values in another order. Points go to the winning pillar.|القيم نفسها بترتيب آخر. النقاط لركيزة الجولة.|Los mismos valores en otro orden. Al pilar de la baza.|相同点数但顺序不同。计入本墩支柱。
Carré de Vie · +80|Square of Life · +80|مربع الحياة · +80|Cuadrado de la Vida · +80|生命方阵 · +80
Quatre valeurs identiques. Au pilier du pli gagné.|Four equal values. Points go to the winning pillar.|أربع قيم متطابقة. النقاط لركيزة الجولة الفائزة.|Cuatro valores iguales. Al pilar de la baza ganada.|四张点数相同。计入获胜墩的支柱。
Alliance · +20|Alliance · +20|التحالف · +20|Alianza · +20|联盟 · +20
Deux cartes d’un pilier et deux cartes d’un autre. Au pilier du pli gagné.|Two cards from one pillar and two cards from another. Points go to the winning pillar.|بطاقتان من ركيزة وبطاقتان من أخرى. النقاط لركيزة الجولة الفائزة.|Dos cartas de un pilar y dos de otro. Al pilar de la baza ganada.|同一支柱两张，另一支柱两张。计入获胜墩支柱。
Trilogie · +15|Trilogy · +15|الثلاثية · +15|Trilogía · +15|三重奏 · +15
Trois cartes d’un même pilier et une carte d’un autre. Au pilier du pli gagné.|Three cards from one pillar and one from another. Points go to the winning pillar.|ثلاث بطاقات من ركيزة وواحدة من أخرى. النقاط لركيزة الجولة الفائزة.|Tres cartas de un pilar y una de otro. Al pilar de la baza ganada.|同一支柱三张，另一支柱一张。计入获胜墩支柱。
Ascension · +30|Ascension · +30|الصعود · +30|Ascensión · +30|攀升 · +30
Valeurs strictement croissantes dans l’ordre Spiritualité, Amour, Santé, Argent. Au pilier du pli gagné.|Strictly increasing values in Spirituality, Love, Health, Money order. Points go to the winning pillar.|قيم متزايدة بصرامة بترتيب الروحانية، الحب، الصحة، المال. النقاط لركيزة الجولة الفائزة.|Valores estrictamente crecientes en orden Espiritualidad, Amor, Salud, Dinero. Al pilar de la baza ganada.|按精神、爱、健康、财富顺序点数严格递增。计入获胜墩支柱。
Les légendes indiquent les positions des quatre piliers. Bonus compatibles cumulables et répétés si la combinaison reste présente après un pli gagné. Les neuf combinaisons s’appliquent en duel à deux hors Donne du jour ; à la table à quatre, Alliance, Trilogie et Ascension sont actives.|Labels show the positions of the four pillars. Compatible bonuses stack and may repeat if the combination remains after a winning trick. All nine combinations apply in two-player games except the Daily Deal; Alliance, Trilogy and Ascension are also active at the four-player table.|توضح التسميات مواقع الركائز الأربع. تتراكم المكافآت المتوافقة وتتكرر إذا بقيت المجموعة بعد جولة رابحة. تطبق المجموعات التسع في المبارزة الثنائية باستثناء تحدي اليوم؛ وفي الرباعية يعمل التحالف والثلاثية والصعود.|Las etiquetas indican las posiciones de los cuatro pilares. Los bonos compatibles se acumulan y se repiten si la combinación sigue presente tras una baza ganada. Las nueve combinaciones se aplican en duelos de dos salvo el reto del día; en la mesa de cuatro se activan Alianza, Trilogía y Ascensión.|标签标示四大支柱的位置。兼容奖励可叠加；赢墩后组合仍在则可重复得分。每日挑战外的双人对决适用全部九种组合；四人牌桌启用联盟、三重奏、攀升。
Remporte le pli même avec une carte plus faible.|Wins the trick even with a lower card.|اربح الجولة حتى ببطاقة أضعف.|Gana la baza incluso con una carta más débil.|即使牌较小也能赢得本墩。
Double les points du pli pour le vainqueur, sauf protection adverse applicable.|Doubles the winner’s trick points unless blocked by the opposing Shield.|ضاعف نقاط الجولة للفائز، إلا إذا منعتها حماية الخصم.|Duplica los puntos de la baza para el ganador, salvo protección rival aplicable.|获胜者的本墩点数翻倍，除非对手护盾生效。
Bloque le Brakeur adverse et protège contre son Multiplicateur pendant deux plis.|Blocks the opposing Brakeur and protects against its Multiplier for two tricks.|يمنع قاطع الخصم ويحمي من مضاعفه لجولتين.|Bloquea el Brakeur rival y protege contra su Multiplicador durante dos bazas.|阻挡对手的掠夺者，并在两墩内防御倍增。
Fait apparaître une carte surprise de 5 à 50 points.|Reveals a surprise card worth 5 to 50 points.|يكشف بطاقة مفاجأة من 5 إلى 50 نقطة.|Revela una carta sorpresa de 5 a 50 puntos.|揭示一张5至50点的惊喜牌。
Un joker par joueur et par pli.|One joker per player per trick.|جوكر واحد لكل لاعب في كل جولة.|Un comodín por jugador y por baza.|每位玩家每墩限用一张王牌。
Razzia anticipée|Early Razzia|اكتساح مبكر|Barrida anticipada|提前横扫
Remporte les quatre piliers.|Win all four pillars.|اربح الركائز الأربع.|Gana los cuatro pilares.|赢得四大支柱。
Domine les quatre piliers avec exactement quatre cartes en main et une pioche vide : victoire immédiate.|Dominate all four pillars with exactly four cards in hand and an empty draw pile: instant victory.|سيطر على الركائز الأربع مع أربع بطاقات بالضبط في يدك وكومة سحب فارغة: انتصار فوري.|Domina los cuatro pilares con exactamente cuatro cartas en mano y el mazo vacío: victoria inmediata.|手中恰有四张牌且牌堆为空时，控制全部四个支柱即可立即获胜。
Si tu es mené, défie un pilier adverse une fois pendant les deux derniers plis, même avec une autre couleur.|If behind, challenge an opposing pillar once in the final two tricks, even with a different suit.|إذا كنت متأخراً، تحدَّ ركيزة الخصم مرة واحدة خلال آخر جولتين حتى بلون مختلف.|Si vas perdiendo, desafía un pilar rival una vez en las dos últimas bazas, aun con otro color.|落后时，可在最后两墩挑战对手支柱一次，即使颜色不同。
À égalité en duel, quatre confrontations départagent les joueurs. Nouvelle pesée si nécessaire.|In a tied duel, four confrontations decide the winner. Repeat the weighing if needed.|عند التعادل في المبارزة، تفصل أربع مواجهات بين اللاعبين. تُعاد الموازنة إن لزم.|En empate del duelo, cuatro enfrentamientos deciden el ganador. Se repite la balanza si es necesario.|对决平局时以四场较量决出胜负，必要时再次称量。
Razzia anticipée et Dernier Défi : duel Piliers, hors Donne du jour. En Classique : +40 pour un pli gagné dans chaque pilier.|Early Razzia and Last Challenge: Pillars duels, excluding the Daily Deal. Classic: +40 for winning a trick in each pillar.|الاكتساح المبكر والتحدي الأخير في مبارزة الركائز خارج تحدي اليوم. في الكلاسيكي: +40 لجولة رابحة في كل ركيزة.|Barrida anticipada y Último desafío: duelo Pilares fuera del reto del día. En Clásico: +40 por ganar una baza en cada pilar.|提前横扫及最终挑战：支柱对决，每日挑战除外。经典模式：每个支柱各赢一墩得 +40。
♟ Contre l’IA|♟ Against AI|♟ ضد الذكاء الاصطناعي|♟ Contra la IA|♟ 对战 AI
Affronte l’Apprentie ou la Sage en duel.|Challenge the Apprentice or Sage in a duel.|واجه المبتدئة أو الحكيمة في مبارزة.|Enfréntate a la Aprendiz o la Sabia en duelo.|与学徒或智者对决。
♣ Table à quatre|♣ Four-player table|♣ طاولة رباعية|♣ Mesa de cuatro|♣ 四人牌桌
Toi et Nord contre Est et Ouest : deux équipes, huit plis. Conteste un pilier adverse ; une carte hors couleur vaut zéro.|You and North against East and West: two teams, eight tricks. Challenge an opposing pillar; an off-suit card scores zero.|أنت والشمال ضد الشرق والغرب: فريقان وثماني جولات. تحدَّ ركيزة الخصم؛ البطاقة من لون آخر قيمتها صفر.|Tú y Norte contra Este y Oeste: dos equipos, ocho bazas. Desafía un pilar rival; una carta de otro color vale cero.|你和北方对阵东方和西方：两队、八墩。挑战对手支柱；异色牌计零分。
☀ Donne du jour|☀ Daily Deal|☀ تحدي اليوم|☀ Reto del día|☀ 每日挑战
Même défi pour tous : seule la première tentative compte.|Same challenge for everyone: only the first attempt counts.|التحدي نفسه للجميع: تُحتسب المحاولة الأولى فقط.|Mismo desafío para todos: solo cuenta el primer intento.|所有人相同挑战：仅计第一次尝试。
🌐 Jeu à distance|🌐 Online play|🌐 اللعب عن بعد|🌐 Juego en línea|🌐 远程游戏
Duel en ligne à deux ou table en ligne à quatre : ouvre le salon, choisis un joueur disponible et attends son acceptation. |Two-player duel or four-player table: open the lobby, select an available player and wait for acceptance.|مبارزة ثنائية أو طاولة رباعية عبر الإنترنت: افتح الصالة واختر لاعباً متاحاً وانتظر قبوله.|Duelo en línea de dos o mesa de cuatro: abre la sala, elige un jugador disponible y espera su aceptación.|在线双人对决或四人牌桌：打开大厅，选择可用玩家并等待接受邀请。
Duel en ligne|Online duel|مبارزة عبر الإنترنت|Duelo en línea|在线对决
Après acceptation de l’appel et autorisation du micro, les deux joueurs discutent librement pendant la partie. Chacun peut couper son micro ou raccrocher.|After accepting the call and granting microphone access, both players can talk freely during the game. Either may mute or hang up.|بعد قبول المكالمة والسماح بالميكروفون يمكن للاعبين التحدث بحرية. لكل منهما كتم الميكروفون أو إنهاء المكالمة.|Tras aceptar la llamada y autorizar el micro, ambos jugadores hablan libremente. Cada uno puede silenciar su micro o colgar.|接受通话并授权麦克风后，双方可在游戏中自由交谈。双方均可静音或挂断。
Reviens sur les plis, comprends tes erreurs et retrouve tes scores.|Review tricks, understand your mistakes and see your scores.|راجع الجولات وافهم أخطاءك واسترجع نتائجك.|Revisa las bazas, comprende tus errores y consulta tus resultados.|回看每墩，理解失误并查看成绩。
Joue sur ton téléphone|Play on your phone|العب على هاتفك|Juega en tu teléfono|在手机上玩
Scanne pour ouvrir ATOUT VIE.|Scan to open ATOUT VIE.|امسح الرمز لفتح ATOUT VIE.|Escanea para abrir ATOUT VIE.|扫描二维码打开 ATOUT VIE。
En savoir plus|Learn more|اعرف المزيد|Más información|了解更多
Comment jouer · Guide illustré|How to play · Illustrated guide|طريقة اللعب · دليل مصور|Cómo jugar · Guía ilustrada|玩法说明 · 图解指南
Double-touche une carte jouable pour la poser en ligne.|Double-tap a playable card to play it online.|المس البطاقة القابلة للعب مرتين لوضعها عبر الإنترنت.|Toca dos veces una carta jugable para colocarla en línea.|双击可出牌张即可在线出牌。
Entraîne-toi en solo, puis défie les joueurs connectés.|Practise solo, then challenge online players.|تدرّب فردياً ثم تحدَّ اللاعبين المتصلين.|Practica en solitario y luego desafía a los jugadores conectados.|先单人练习，再挑战在线玩家。
En cas d’égalité, la Balance départage les joueurs.|In a tie, the Balance decides the winner.|عند التعادل يفصل الميزان بين اللاعبين.|En empate, la Balanza decide el ganador.|平局时由天平裁定胜者。
Brakeur|Raider|القاطع|Atracador|掠夺者
Braqueur|Raider|القاطع|Atracador|掠夺者
Alliance|Alliance|التحالف|Alianza|联盟
Trilogie|Trilogy|الثلاثية|Trilogía|三重奏
Ascension|Ascension|الصعود|Ascensión|攀升
Razzia|Sweep|اكتساح|Barrida|横扫
RAZZIA|SWEEP|اكتساح|BARRIDA|横扫
Harmonie|Harmony|الانسجام|Armonía|和谐
Suite|Sequence|تسلسل|Secuencia|连牌
Accord|Harmony|الانسجام|Armonía|和谐
Quatre à la suite — Ordre|Four in a row — Ordered|أربع متتالية — مرتبة|Cuatro seguidas — Orden|四连牌 — 有序
Quatre à la suite — Désordre|Four in a row — Unordered|أربع متتالية — غير مرتبة|Cuatro seguidas — Desorden|四连牌 — 无序
Conversations audio|Voice conversations|المحادثات الصوتية|Conversaciones de audio|语音通话
Activées|Enabled|مفعّلة|Activadas|已开启
Désactivées|Disabled|معطّلة|Desactivadas|已关闭
Ce joueur a désactivé les conversations audio|This player has disabled voice conversations|هذا اللاعب عطّل المحادثات الصوتية|Este jugador ha desactivado las conversaciones de audio|该玩家已关闭语音通话
Vous avez désactivé les conversations audio.|You have disabled voice conversations.|لقد عطّلت المحادثات الصوتية.|Has desactivado las conversaciones de audio.|你已关闭语音通话。
Conversations audio désactivées|Voice conversations disabled|المحادثات الصوتية معطّلة|Conversaciones de audio desactivadas|语音通话已关闭
🔇 Vocal|🔇 Voice|🔇 صوت|🔇 Voz|🔇 语音
🎙 Micro|🎙 Mic|🎙 ميكروفون|🎙 Micrófono|🎙 麦克风
🎙 Micro actif|🎙 Mic on|🎙 ميكروفون مفعّل|🎙 Micrófono activo|🎙 麦克风已开启
🎙 Accepter l’appel|🎙 Accept call|🎙 قبول المكالمة|🎙 Aceptar llamada|🎙 接听通话
Appeler|Call|اتصل|Llamar|呼叫
Accepter l’appel vocal|Accept voice call|قبول المكالمة الصوتية|Aceptar llamada de voz|接听语音通话
Couper mon micro|Mute my microphone|كتم ميكروفوني|Silenciar mi micrófono|关闭我的麦克风
Réactiver mon micro|Unmute my microphone|تشغيل ميكروفوني|Reactivar mi micrófono|开启我的麦克风
Raccrocher|Hang up|إنهاء المكالمة|Colgar|挂断
Microphone|Microphone|الميكروفون|Micrófono|麦克风
Micro désactivé.|Mic off.|الميكروفون معطّل.|Micrófono desactivado.|麦克风已关闭。
Appel vocal entrant — appuie sur le micro pour accepter.|Incoming call — tap the mic to accept.|مكالمة صوتية واردة — اضغط على الميكروفون للقبول.|Llamada entrante — pulsa el micrófono para aceptar.|语音来电 — 点击麦克风接听。
Connexion audio en cours…|Connecting audio…|جارٍ الاتصال الصوتي…|Conectando audio…|正在连接语音…
Vocal actif|Voice connected|المحادثة الصوتية مفعّلة|Voz activa|语音已连接
Appel terminé.|Call ended.|انتهت المكالمة.|Llamada finalizada.|通话已结束。
Serveur vocal non mis à jour. Réessaie après actualisation.|Voice server not updated. Refresh and try again.|خادم الصوت غير محدّث. حدّث الصفحة وحاول مجدداً.|Servidor de voz sin actualizar. Actualiza e inténtalo de nuevo.|语音服务器未更新，请刷新后重试。
Vocal interrompu, nouvelle tentative…|Voice interrupted, retrying…|انقطع الصوت، جارٍ إعادة المحاولة…|Voz interrumpida, reintentando…|语音中断，正在重试…
Vocal non pris en charge par cet appareil.|Voice is not supported on this device.|المحادثة الصوتية غير مدعومة على هذا الجهاز.|Este dispositivo no admite llamadas de voz.|此设备不支持语音通话。
Autorise le microphone…|Allow microphone access…|اسمح باستخدام الميكروفون…|Autoriza el micrófono…|请授权麦克风…
Appel indisponible. Réessaie.|Call unavailable. Try again.|المكالمة غير متاحة. أعد المحاولة.|Llamada no disponible. Inténtalo de nuevo.|无法通话，请重试。
Microphone ou appel indisponible.|Microphone or call unavailable.|الميكروفون أو المكالمة غير متاحين.|Micrófono o llamada no disponible.|麦克风或通话不可用。
Appel en cours — en attente de l’acceptation.|Calling — waiting for acceptance.|جارٍ الاتصال — في انتظار القبول.|Llamando — esperando aceptación.|正在呼叫 — 等待接听。
Micro actif — parle librement|Mic on — speak freely|الميكروفون مفعّل — تحدث بحرية|Micrófono activo — habla libremente|麦克风已开启 — 自由交谈
Reconnaissance vocale indisponible sur ce navigateur. Essaie Chrome ou Safari compatible.|Speech recognition unavailable in this browser. Try compatible Chrome or Safari.|التعرف على الكلام غير متاح في هذا المتصفح. جرّب Chrome أو Safari المتوافق.|El reconocimiento de voz no está disponible. Prueba Chrome o Safari compatibles.|此浏览器不支持语音识别。请尝试兼容的 Chrome 或 Safari。
Micro refusé ou indisponible. Vérifie les permissions.|Mic denied or unavailable. Check permissions.|الميكروفون مرفوض أو غير متاح. تحقق من الأذونات.|Micrófono rechazado o no disponible. Comprueba los permisos.|麦克风被拒绝或不可用，请检查权限。
Reconnaissance vocale interrompue par le réseau.|Speech recognition interrupted by the network.|انقطع التعرف على الكلام بسبب الشبكة.|El reconocimiento de voz se interrumpió por la red.|网络中断导致语音识别停止。
Joueurs en ligne|Online players|اللاعبون المتصلون|Jugadores en línea|在线玩家
Adversaires disponibles|Available opponents|الخصوم المتاحون|Rivales disponibles|可用对手
Bienvenue sur ATOUT VIE|Welcome to ATOUT VIE|مرحباً بك في ATOUT VIE|Bienvenido a ATOUT VIE|欢迎来到 ATOUT VIE
Mes amis|My friends|أصدقائي|Mis amigos|我的好友
Les joueurs invités ou rencontrés en partie apparaîtront ici, même hors ligne.|Invited players and opponents you have played will appear here, even offline.|سيظهر هنا اللاعبون المدعوون أو الذين لعبت ضدهم، حتى عند عدم اتصالهم.|Los jugadores invitados o con los que hayas jugado aparecerán aquí, incluso sin conexión.|受邀或与你对局过的玩家将显示在这里，即使离线。
En ligne|Online|متصل|En línea|在线
En ligne · en partie|Online · in game|متصل · في مباراة|En línea · jugando|在线 · 游戏中
Déconnecté|Offline|غير متصل|Desconectado|离线
Statut indisponible|Status unavailable|الحالة غير متاحة|Estado no disponible|状态不可用
Inviter|Invite|دعوة|Invitar|邀请
Défier|Challenge|تحدَّ|Desafiar|挑战
Rejeter|Reject|رفض|Rechazar|拒绝
Joueur permanent|Permanent player|لاعب دائم|Jugador permanente|常驻玩家
Joueur permanent connecté|Permanent player online|لاعب دائم متصل|Jugador permanente conectado|在线常驻玩家
Joueurs permanents connectés|Permanent players online|لاعبون دائمون متصلون|Jugadores permanentes conectados|在线常驻玩家
Joueurs virtuels|Virtual players|لاعبون افتراضيون|Jugadores virtuales|虚拟玩家
Virtuel|Virtual|افتراضي|Virtual|虚拟
Autres joueurs disponibles|Other available players|لاعبون آخرون متاحون|Otros jugadores disponibles|其他可用玩家
Rechercher un joueur|Search for a player|ابحث عن لاعب|Buscar un jugador|搜索玩家
Rechercher un joueur permanent|Search for a permanent player|ابحث عن لاعب دائم|Buscar un jugador permanente|搜索常驻玩家
Aucun joueur trouvé.|No player found.|لم يُعثر على لاعب.|No se encontró ningún jugador.|未找到玩家。
Enregistrer mon nom|Save my name|حفظ اسمي|Guardar mi nombre|保存我的名称
Annuaire momentanément indisponible.|Player directory temporarily unavailable.|دليل اللاعبين غير متاح مؤقتاً.|Directorio de jugadores temporalmente no disponible.|玩家目录暂时不可用。
Annuaire momentanément indisponible|Player directory temporarily unavailable|دليل اللاعبين غير متاح مؤقتاً|Directorio de jugadores temporalmente no disponible|玩家目录暂时不可用
Connexion à l’annuaire…|Connecting to directory…|جارٍ الاتصال بالدليل…|Conectando al directorio…|正在连接玩家目录…
Ignorer|Dismiss|تجاهل|Ignorar|忽略
Indisponible|Unavailable|غير متاح|No disponible|不可用
Défi lancé|Challenge started|بدأ التحدي|Desafío iniciado|挑战已发起
Envoyée|Sent|أُرسلت|Enviada|已发送
INVITATION ACCEPTÉE !|INVITATION ACCEPTED!|قُبلت الدعوة!|¡INVITACIÓN ACEPTADA!|邀请已接受！
Prépare-toi au duel…|Get ready for the duel…|استعد للمبارزة…|Prepárate para el duelo…|准备对决…
Invitation à jouer reçue — ouvrir la demande|Game invitation received — open request|وصلت دعوة للعب — افتح الطلب|Invitación recibida — abrir solicitud|收到游戏邀请 — 打开请求
Invitation reçue — appuie pour répondre|Invitation received — tap to reply|وصلت دعوة — اضغط للرد|Invitación recibida — pulsa para responder|收到邀请 — 点击回复
Invitation envoyée — en attente de réponse|Invitation sent — waiting for reply|أُرسلت الدعوة — بانتظار الرد|Invitación enviada — esperando respuesta|邀请已发送 — 等待回应
Une invitation est déjà en attente.|An invitation is already pending.|توجد دعوة معلقة بالفعل.|Ya hay una invitación pendiente.|已有待处理邀请。
Invitation terminée.|Invitation ended.|انتهت الدعوة.|Invitación finalizada.|邀请已结束。
Fermer ×|Close ×|إغلاق ×|Cerrar ×|关闭 ×
Salon indisponible.|Lobby unavailable.|الصالة غير متاحة.|Sala no disponible.|大厅不可用。
Ce joueur n’est plus disponible.|This player is no longer available.|هذا اللاعب لم يعد متاحاً.|Este jugador ya no está disponible.|该玩家已不可用。
Reprendre mon salon précédent|Resume my previous lobby|استئناف صالتي السابقة|Volver a mi sala anterior|返回之前的大厅
Inviter un ami à jouer avec moi|Invite a friend to play with me|ادعُ صديقاً للعب معي|Invitar a un amigo a jugar conmigo|邀请好友一起玩
La partie commence dès que tous les joueurs ont rejoint.|The game starts when all players have joined.|تبدأ المباراة عند انضمام جميع اللاعبين.|La partida comienza cuando todos los jugadores se hayan unido.|所有玩家加入后开始游戏。
Aucun joker restant|No jokers left|لا جوكر متبقٍ|No quedan comodines|没有剩余王牌
victoire(s)|win(s)|انتصار|victoria(s)|胜场
La série est terminée.|The series is over.|انتهت السلسلة.|La serie ha terminado.|系列赛结束。
Nouvelle invitation|New invitation|دعوة جديدة|Nueva invitación|新邀请
Invitation de revanche reçue.|Rematch invitation received.|وصلت دعوة لإعادة المباراة.|Invitación de revancha recibida.|收到重赛邀请。
Invitation envoyée · en attente de la réponse…|Invitation sent · waiting for reply…|أُرسلت الدعوة · بانتظار الرد…|Invitación enviada · esperando respuesta…|邀请已发送 · 等待回应…
Terminer la série|End the series|إنهاء السلسلة|Terminar la serie|结束系列赛
Revanche ?|Rematch?|إعادة المباراة؟|¿Revancha?|再战一次？
te propose de rejouer.|invites you to play again.|يقترح عليك إعادة اللعب.|te propone volver a jugar.|邀请你再玩一次。
▶ Reprendre le jeu|▶ Resume game|▶ استئناف اللعب|▶ Reanudar juego|▶ 继续游戏
⏳ En attente|⏳ Waiting|⏳ انتظار|⏳ En espera|⏳ 等待中
Quitter le duel|Leave duel|غادر المبارزة|Salir del duelo|退出对决
En attente…|Waiting…|في انتظار…|Esperando…|等待中…
Joueur|Player|لاعب|Jugador|玩家
Équipe|Team|فريق|Equipo|队伍
Notre équipe|Our team|فريقنا|Nuestro equipo|我方队伍
Leur équipe|Their team|فريقهم|Su equipo|对方队伍
nous|us|نحن|nosotros|我方
eux|them|هم|ellos|对方
notre équipe|our team|فريقنا|nuestro equipo|我方队伍
leur équipe|their team|فريقهم|su equipo|对方队伍
ACCÈS PRIVÉ|PRIVATE ACCESS|دخول خاص|ACCESO PRIVADO|私人访问
Installe ATOUT VIE sur ton téléphone.|Install ATOUT VIE on your phone.|ثبّت ATOUT VIE على هاتفك.|Instala ATOUT VIE en tu teléfono.|在手机上安装 ATOUT VIE。
Installer|Install|تثبيت|Instalar|安装
Non|No|لا|No|否
Oui|Yes|نعم|Sí|是
Une nouvelle version est prête.|A new version is ready.|إصدار جديد جاهز.|Hay una nueva versión disponible.|新版本已就绪。
Mettre à jour|Update|تحديث|Actualizar|更新
Plus tard|Later|لاحقاً|Más tarde|稍后
chargement…|loading…|جارٍ التحميل…|cargando…|加载中…
Aucune carte d’un pilier libre|No card from a free pillar|لا بطاقة من ركيزة متاحة|Ninguna carta de un pilar libre|没有空闲支柱的牌
conteste|challenge|تحدَّ|desafía|挑战
Prends un pilier libre|Choose a free pillar|اختر ركيزة متاحة|Elige un pilar libre|选择空闲支柱
: pose une carte morte (0)|: play a dead card (0)|: العب بطاقة ميتة (0)|: juega una carta muerta (0)|：出一张废牌（0）
— ou|— or|— أو|— o|— 或
un pilier adverse.|an opposing pillar.|ركيزة الخصم.|un pilar rival.|对手的支柱。
Ouvre le pli|Lead the trick|ابدأ الجولة|Abre la baza|先出牌
Carte morte · 0 pt|Dead card · 0 pt|بطاقة ميتة · 0 نقطة|Carta muerta · 0 pt|废牌 · 0分
Cartes jouées dans ce pli|Cards played in this trick|البطاقات التي لُعبت في هذه الجولة|Cartas jugadas en esta baza|本墩已出牌
⚖ Balance finale|⚖ Final balance|⚖ الميزان النهائي|⚖ Balanza final|⚖ 最终天平
Balance finale|Final balance|الميزان النهائي|Balanza final|最终天平
Revoir les plis|Review tricks|راجع الجولات|Revisar bazas|回看牌墩
Piliers :|Pillars:|الركائز:|Pilares:|支柱：
Équilibre :|Balance:|التوازن:|Equilibrio:|平衡：
Classique :|Classic:|كلاسيكي:|Clásico:|经典：
Français / English|Français / English / العربية / Español / 中文|Français / English / العربية / Español / 中文|Français / English / العربية / Español / 中文|Français / English / العربية / Español / 中文
TES JOKERS|YOUR JOKERS|جوكراتك|TUS COMODINES|你的王牌
Tu as utilisé tous tes jokers pour cette partie.|You've used all your jokers in this game.|استخدمت كل جوكراتك في هذه المباراة.|Has utilizado todos tus comodines en esta partida.|你已用完本局所有王牌。
Total|Total|المجموع|Total|总分
Résultat|Result|النتيجة|Resultado|结果
Score toi – adversaire|Your score – opponent|نتيجتك – الخصم|Tu puntuación – rival|你 — 对手得分
Partie|Game|مباراة|Partida|游戏
Pli|Trick|جولة|Baza|墩
Manche|Trick|جولة|Baza|墩
pioche|draw pile|كومة السحب|mazo|牌堆
Les parties terminées apparaissent ici.|Completed games appear here.|تظهر هنا المباريات المكتملة.|Las partidas terminadas aparecen aquí.|已完成的游戏显示在这里。
MON PALMARÈS|MY RECORDS|سجل إنجازاتي|MI HISTORIAL|我的战绩
Termine une partie et elle s’inscrit ici.|Finish a game and it will appear here.|أكمل مباراة وستُسجّل هنا.|Termina una partida y se registrará aquí.|完成一局后会记录在这里。
Ces chiffres restent sur ton téléphone.|These figures stay on your phone.|تبقى هذه الأرقام على هاتفك.|Estas cifras se guardan en tu teléfono.|这些数据保存在你的手机上。
TABLEAU DE BORD|DASHBOARD|لوحة المعلومات|PANEL DE CONTROL|统计面板
Aucune partie terminée pour l’instant.|No completed games yet.|لا مباريات مكتملة بعد.|Aún no hay partidas terminadas.|尚无已完成游戏。
Cartes remportées par pilier|Cards won by pillar|البطاقات الرابحة حسب الركيزة|Cartas ganadas por pilar|各支柱赢得的牌
Remettre à zéro|Reset|إعادة ضبط|Restablecer|重置
Détail des points|Points breakdown|تفاصيل النقاط|Detalle de puntos|点数明细
Duel|Duel|مبارزة|Duelo|对决
Le Verdict de la Balance|The Balance Verdict|حكم الميزان|El veredicto de la balanza|天平裁决
Le tableau des résultats va s’afficher|The results table will appear|سيظهر جدول النتائج|Aparecerá la tabla de resultados|即将显示结果
Les deux plateaux ont le même poids.|The two scales weigh the same.|كفتا الميزان متساويتان.|Los dos platillos pesan lo mismo.|天平两端重量相同。
Rejouer la pesée|Repeat weighing|أعد الموازنة|Repetir la pesada|重新称量
MANCHE DÉCISIVE|DECIDING TRICK|الجولة الحاسمة|BAZA DECISIVA|决胜墩
pilier|pillar|ركيزة|pilar|支柱
Jouer la manche décisive|Play the deciding trick|العب الجولة الحاسمة|Jugar la baza decisiva|进行决胜墩
Voir la fin de partie|See game result|شاهد نهاية المباراة|Ver el fin de la partida|查看游戏结局
Le jeu ne démarre pas.|The game isn't starting.|اللعبة لا تبدأ.|El juego no se inicia.|游戏无法启动。
Pose ta carte — d’un autre pilier, elle vaudra 0. Rien n’est vérifié.|Play your card — from another pillar it scores 0. Nothing is checked.|العب بطاقتك — من ركيزة أخرى ستكون قيمتها صفرًا. لا يتم التحقق.|Juega tu carta — de otro pilar valdrá 0. No se comprueba nada.|出牌——其他支柱的牌计0分。不作核查。
: elle vaudra 0.|: it will score 0.|: ستكون قيمتها صفرًا.|: valdrá 0.|：计0分。
Pose n’importe quelle carte sur|Play any card on|العب أي بطاقة على|Juega cualquier carta en|在以下支柱出任意牌
Équilibre des 4 piliers : +40 points !|Balance of 4 pillars: +40 points!|توازن الركائز الأربع: +40 نقطة!|Equilibrio de los 4 pilares: ¡+40 puntos!|四大支柱平衡：+40分！
Équilibre des 4 piliers : +40 !|Balance of 4 pillars: +40!|توازن الركائز الأربع: +40!|Equilibrio de los 4 pilares: ¡+40!|四大支柱平衡：+40！
Se joue sur n'importe quel pilier. Sa valeur, entre 5 et 50, n'est révélée qu'une fois posée.|Play on any pillar. Its value, from 5 to 50, is revealed only when played.|تُلعب على أي ركيزة. لا تظهر قيمتها بين 5 و50 إلا عند لعبها.|Se juega en cualquier pilar. Su valor, entre 5 y 50, solo se revela al jugarla.|可用于任何支柱。其5至50点的值只在出牌时揭晓。
au moment de choisir ton pilier|when choosing your pillar|عند اختيار ركيزتك|al elegir tu pilar|选择支柱时
Remporte TOUT le pot, même si ta carte est la plus faible.|Wins the ENTIRE pot, even if your card is the weakest.|يفوز بكل النقاط حتى إذا كانت بطاقتك الأضعف.|Gana TODO el bote, incluso si tu carta es la más débil.|赢得全部点数，即使你的牌最小。
au moment de poser ta carte|when playing your card|عند لعب بطاقتك|al jugar tu carta|出牌时
Double le pot du vainqueur du pli. Le Bouclier adverse peut annuler ton double si tu gagnes. Si ton adversaire gagne, il reçoit le double.|Doubles the trick winner's pot. The opposing Shield can cancel your double if you win. If your opponent wins, they get double.|يضاعف مجموع الفائز بالجولة. يمكن لدرع الخصم إلغاء المضاعفة إذا فزت. وإذا فاز خصمك يحصل على الضعف.|Duplica el bote del ganador de la baza. El Escudo rival puede anular tu doble si ganas. Si gana tu rival, recibe el doble.|本墩胜者点数翻倍。若你获胜，对方护盾可取消翻倍；若对方获胜，则对方得双倍。
Cette manche et la suivante, bloque le Brakeur adverse. Si l’adversaire a joué un Multiplicateur, le double est annulé quand il gagne et s’applique quand tu gagnes.|Blocks the opposing Raider this trick and the next. If the opponent played a Multiplier, their double is canceled when they win and applies when you win.|يمنع قاطع الخصم هذه الجولة والتالية. إذا لعب الخصم مضاعفًا، تُلغى المضاعفة عند فوزه وتطبق عند فوزك.|Bloquea al Atracador rival esta baza y la siguiente. Si el rival juega Multiplicador, se anula el doble cuando gana y se aplica cuando ganas tú.|本墩及下一墩阻挡对手掠夺者。若对手使用倍增，其获胜时翻倍取消，你获胜时翻倍生效。
Nul ne connaît sa valeur avant de la jouer.|No one knows its value before playing it.|لا أحد يعرف قيمتها قبل لعبها.|Nadie conoce su valor antes de jugarla.|出牌之前无人知晓其点数。
Posséder sans jamais être possédé par les choses.|Own things without ever being owned by them.|امتلك الأشياء دون أن تمتلكك.|Poseer sin dejarse poseer por las cosas.|拥有事物，而不被事物所拥有。
S'ouvrir à l'autre, c'est s'ouvrir à soi-même.|Opening up to others is opening up to yourself.|الانفتاح على الآخر انفتاح على الذات.|Abrirse al otro es abrirse a uno mismo.|向他人敞开心扉，就是向自己敞开心扉。
Des racines profondes résistent à toutes les tempêtes.|Deep roots withstand every storm.|الجذور العميقة تقاوم كل العواصف.|Las raíces profundas resisten todas las tormentas.|深厚的根能抵御一切风暴。
Chaque acte guidé par une intention juste porte ses fruits.|Every act guided by right intention bears fruit.|كل عمل تقوده نية صادقة يثمر.|Todo acto guiado por una intención justa da fruto.|善意引导的行为终会结出果实。
Comprendre l'autre, c'est déjà l'aimer.|Understanding others is already loving them.|فهم الآخر هو بداية محبته.|Comprender al otro ya es amarlo.|理解他人，本身就是爱。
La richesse sans valeurs n'est qu'une illusion.|Wealth without values is only an illusion.|الثروة بلا قيم مجرد وهم.|La riqueza sin valores es solo una ilusión.|没有价值观的财富只是假象。
L'abondance naît d'un cœur reconnaissant.|Abundance springs from a grateful heart.|الوفرة تنبع من قلب ممتن.|La abundancia nace de un corazón agradecido.|丰盛源于感恩之心。
La confiance est le ciment de toute relation durable.|Trust is the foundation of every lasting relationship.|الثقة أساس كل علاقة دائمة.|La confianza es el cimiento de toda relación duradera.|信任是每段长久关系的基石。
La joie partagée est une joie doublée.|Shared joy is doubled joy.|الفرح المشترك فرح مضاعف.|La alegría compartida es alegría duplicada.|分享的快乐是双倍的快乐。
La parole donnée vaut plus que tout contrat.|A promise is worth more than any contract.|الوعد أثمن من كل عقد.|La palabra dada vale más que cualquier contrato.|诺言胜过任何契约。
La chaleur humaine réchauffe plus que le soleil.|Human warmth warms more than the sun.|الدفء الإنساني أكثر دفئًا من الشمس.|La calidez humana abriga más que el sol.|人间温暖胜过阳光。
Dire merci transforme ce que l'on possède en richesse.|Saying thank you turns what we have into wealth.|قول الشكر يحول ما نملك إلى ثروة.|Dar las gracias convierte lo que poseemos en riqueza.|感恩让已有的一切成为财富。
Donner de son temps vaut plus que donner de l'or.|Giving your time is worth more than giving gold.|منح الوقت أثمن من منح الذهب.|Dar tu tiempo vale más que dar oro.|付出时间比付出黄金更珍贵。
S'engager, c'est bâtir sur du solide.|Commitment means building on solid ground.|الالتزام بناء على أساس متين.|Comprometerse es construir sobre bases sólidas.|承诺意味着在坚实基础上建造。
Prendre soin des autres commence par soi-même.|Caring for others begins with yourself.|رعاية الآخرين تبدأ برعاية الذات.|Cuidar de los demás empieza por uno mismo.|关爱他人始于关爱自己。
La douceur guérit ce que la force ne peut atteindre.|Gentleness heals what force cannot reach.|اللطف يشفي ما لا تصل إليه القوة.|La ternura cura lo que la fuerza no puede alcanzar.|温柔能治愈力量无法触及的地方。
Mieux vaut prévenir aujourd'hui que guérir demain.|Better to prevent today than cure tomorrow.|الوقاية اليوم خير من العلاج غدًا.|Más vale prevenir hoy que curar mañana.|今日预防胜过明日治疗。
Le repos n'est pas une pause, c'est une guérison.|Rest is not a pause; it is healing.|الراحة ليست توقفًا، بل شفاء.|El descanso no es una pausa, es recuperación.|休息不只是暂停，更是疗愈。
La constance transforme les rêves en réalité.|Consistency turns dreams into reality.|المثابرة تحول الأحلام إلى واقع.|La constancia transforma los sueños en realidad.|坚持使梦想成真。
Épargner sa santé, c'est épargner son avenir.|Protecting your health protects your future.|صون الصحة صون للمستقبل.|Cuidar la salud es cuidar el futuro.|守护健康就是守护未来。
Ni excès ni manque : la mesure préserve tout.|Neither excess nor lack: moderation preserves everything.|لا إفراط ولا تفريط: الاعتدال يصون كل شيء.|Ni exceso ni carencia: la moderación lo preserva todo.|不过度也不匮乏：适度守护一切。
Une présence vaut mieux que mille paroles.|A presence is worth more than a thousand words.|الحضور خير من ألف كلمة.|Una presencia vale más que mil palabras.|陪伴胜过千言万语。
Prendre soin de soi est le meilleur des placements.|Taking care of yourself is the best investment.|العناية بالذات أفضل استثمار.|Cuidarse es la mejor inversión.|照顾自己是最好的投资。
Un corps sain abrite un esprit apaisé.|A healthy body houses a peaceful mind.|الجسم السليم يسكنه عقل مطمئن.|Un cuerpo sano alberga una mente en paz.|健康的身体孕育平静的心灵。
Une parole sincère ouvre tous les cœurs.|A sincere word opens every heart.|الكلمة الصادقة تفتح كل القلوب.|Una palabra sincera abre todos los corazones.|真诚的话语打开每一颗心。
La vraie richesse est de savoir ce qui suffit.|True wealth is knowing what is enough.|الثروة الحقيقية هي معرفة الكفاية.|La verdadera riqueza es saber qué basta.|真正的财富在于知足。
Ce qui est partagé ne diminue jamais.|What is shared never diminishes.|ما نتشاركه لا ينقص أبدًا.|Lo que se comparte nunca disminuye.|分享之物永不减少。
Un foyer stable est le plus sûr des abris.|A stable home is the safest shelter.|البيت المستقر أكثر الملاجئ أمانًا.|Un hogar estable es el refugio más seguro.|稳定的家是最安全的庇护所。
Être juste, c'est être riche autrement.|Being fair is another kind of wealth.|الإنصاف نوع آخر من الثراء.|Ser justo es otra forma de riqueza.|公正是另一种财富。
Assumer ses choix, c'est grandir.|Taking responsibility for your choices is growing.|تحمّل مسؤولية الاختيارات هو النضج.|Asumir tus decisiones es crecer.|为自己的选择负责就是成长。
La confiance se gagne en actes, pas en paroles.|Trust is earned through actions, not words.|الثقة تُكتسب بالأفعال لا بالأقوال.|La confianza se gana con hechos, no palabras.|信任靠行动，而非言语赢得。
Donner sans compter, c'est recevoir sans limite.|Giving without counting is receiving without limit.|العطاء بلا حساب هو تلقي بلا حدود.|Dar sin contar es recibir sin límites.|无计较地给予，便能无限地收获。
Tes piliers|Your pillars|ركائزك|Tus pilares|你的支柱
Piliers adverses|Opponent's pillars|ركائز الخصم|Pilares rivales|对手支柱
Les cartes jouées apparaîtront ici.|Played cards will appear here.|تظهر البطاقات الملعوبة هنا.|Las cartas jugadas aparecerán aquí.|已出的牌将显示在这里。
Tes cartes|Your cards|بطاقاتك|Tus cartas|你的手牌
Tes jokers|Your jokers|جوكراتك|Tus comodines|你的王牌
Partie interrompue|Game interrupted|المباراة متوقفة|Partida interrumpida|游戏中断
Aucun autre pilier en main : exception autorisée|No other pillar in hand: exception allowed|لا ركيزة أخرى في يدك: استثناء مسموح|Ningún otro pilar en mano: excepción permitida|手中无其他支柱：允许例外
Double appui sur une carte pour jouer|Double tap a card to play|المس بطاقة مرتين للعب|Toca dos veces una carta para jugar|双击一张牌出牌
Attends ton tour|Wait for your turn|انتظر دورك|Espera tu turno|等待你的回合
Choisis une carte|Choose a card|اختر بطاقة|Elige una carta|选择一张牌
Équipe A|Team A|الفريق أ|Equipo A|A队
Équipe B|Team B|الفريق ب|Equipo B|B队
VICTOIRE !|VICTORY!|انتصار!|¡VICTORIA!|胜利！
Tu remportes la série|You win the series|لقد فزت بالسلسلة|Ganas la serie|你赢得系列赛
Ton adversaire remporte la série|Your opponent wins the series|خصمك يفوز بالسلسلة|Tu rival gana la serie|对手赢得系列赛
Série à égalité|Series tied|السلسلة متعادلة|Serie empatada|系列赛平局
En attente des autres joueurs…|Waiting for other players…|بانتظار اللاعبين الآخرين…|Esperando a los otros jugadores…|等待其他玩家…
⏸ En pause|⏸ Paused|⏸ متوقف مؤقتاً|⏸ En pausa|⏸ 已暂停
Connexion interrompue. Reconnexion automatique…|Connection interrupted. Reconnecting automatically…|انقطع الاتصال. إعادة الاتصال تلقائياً…|Conexión interrumpida. Reconectando automáticamente…|连接中断，正在自动重连…
Patiente un instant.|Please wait a moment.|انتظر لحظة.|Espera un momento.|请稍候。
Crée un nouveau salon pour inviter.|Create a new lobby to invite.|أنشئ صالة جديدة للدعوة.|Crea una nueva sala para invitar.|创建新大厅以邀请玩家。
Rejoins-moi sur ATOUT VIE pour jouer ensemble !|Join me on ATOUT VIE to play together!|انضم إلي في ATOUT VIE لنلعب معًا!|¡Únete a mí en ATOUT VIE para jugar juntos!|来 ATOUT VIE 和我一起玩！
Lien d’invitation copié. Envoie-le à ton ami.|Invitation link copied. Send it to your friend.|نُسخ رابط الدعوة. أرسله إلى صديقك.|Enlace de invitación copiado. Envíalo a tu amigo.|邀请链接已复制，发送给好友。
Lien d’invitation|Invitation link|رابط الدعوة|Enlace de invitación|邀请链接
Envoie ce lien à ton ami|Send this link to your friend|أرسل هذا الرابط إلى صديقك|Envía este enlace a tu amigo|把此链接发送给好友
Lien à partager|Link to share|رابط للمشاركة|Enlace para compartir|分享链接
Reprendre|Resume|استئناف|Reanudar|继续
Duels cumulés :|All duels:|المبارزات التراكمية:|Duelos acumulados:|累计对决：
Victoires cumulées|Lifetime wins|الانتصارات التراكمية|Victorias acumuladas|累计胜场
Pause|Pause|توقف مؤقت|Pausa|暂停
Manche décisive|Deciding trick|الجولة الحاسمة|Baza decisiva|决胜墩
Dernier pli|Last trick|آخر جولة|Última baza|上一墩
Balance|Balance|الميزان|Balanza|天平
Bienvenue dans Atout Vie.|Welcome to Atout Vie.|مرحباً بك في أتوت في.|Bienvenido a Atout Vie.|欢迎来到 Atout Vie。
Voix activée|Voice enabled|الصوت مفعّل|Voz activada|语音已开启
Ce n’est pas le moment.|Not your turn.|ليس دورك الآن.|No es tu turno.|还没轮到你。
Ton Fantôme est armé : pose-le sur un emblème.|Your Ghost is ready: play it on a pillar.|شبحك جاهز: العب به على أحد الرموز.|Tu Fantasma está listo: juégalo en un emblema.|幽灵已就绪：将其出在徽标上。
Le Verdict de la Balance !|The Balance Verdict!|حكم الميزان!|¡El veredicto de la balanza!|天平裁决！
Tu remportes la Verdict de la Balance !|You win the Balance Verdict!|لقد فزت بحكم الميزان!|¡Ganas el veredicto de la balanza!|你赢得天平裁决！
Elle remporte la Verdict de la Balance !|The opponent wins the Balance Verdict!|فاز الخصم بحكم الميزان!|¡El rival gana el veredicto de la balanza!|对手赢得天平裁决！
Bonjour !|Hello!|مرحباً!|¡Hola!|你好！
Merci !|Thank you!|شكراً!|¡Gracias!|谢谢！
Choisis un pilier, puis une carte.|Choose a pillar, then a card.|اختر ركيزة ثم بطاقة.|Elige un pilar y luego una carta.|先选择支柱，再选择牌。
On joue !|Let's play!|هيا نلعب!|¡Juguemos!|开始玩吧！
Parle-moi du jeu.|Ask me about the game.|حدثني عن اللعبة.|Háblame del juego.|问我游戏的问题。
Regarde les scores.|See the scores.|انظر إلى النتائج.|Mira las puntuaciones.|查看得分。
La Sage compte les cartes et sacrifie ses faibles. Elle gagne deux manches sur trois contre l’Apprentie.|The Sage counts cards and sacrifices weak ones. She wins two tricks out of three against the Apprentice.|تحسب الحكيمة البطاقات وتضحي بالضعيفة منها. تفوز بجولتين من ثلاث ضد المبتدئة.|La Sabia cuenta cartas y sacrifica las más débiles. Gana dos de cada tres bazas contra la Aprendiz.|智者计算牌张并牺牲弱牌。对阵学徒时三墩赢两墩。
Passe à la Sage quand tu la bats souvent.|Switch to the Sage when you often beat her.|انتقل إلى الحكيمة عندما تفوز كثيراً.|Pasa a la Sabia cuando la derrotes con frecuencia.|经常击败学徒后切换到智者。
L’Apprentie joue ses grosses cartes et|The Apprentice plays her high cards and|تلعب المبتدئة بطاقاتها القوية و|La Aprendiz juega sus cartas altas y|学徒打出大牌，并
revient sur les piliers où elle est derrière de peu|returns to pillars where she is slightly behind|تعود إلى الركائز التي تتأخر فيها قليلاً|vuelve a los pilares en los que va ligeramente por detrás|回到略微落后的支柱
vise ses deux piliers les plus faibles|targets her two weakest pillars|تستهدف أضعف ركيزتين لديها|busca sus dos pilares más débiles|针对最弱的两个支柱
vise les piliers qu’elle n’a pas encore gagnés|targets the pillars she has not yet won|تستهدف الركائز التي لم تفز بها بعد|busca los pilares que aún no ha ganado|针对尚未赢得的支柱
chaque pilier va à qui y a gagné le plus de points. Le plus de piliers l’emporte ; à égalité, une manche décisive.|Each pillar goes to the player with most points there. Most pillars wins; a tie triggers a decider.|يفوز بكل ركيزة صاحب أعلى نقاط فيها. يفوز من يحرز أكبر عدد من الركائز؛ وعند التعادل تُلعب جولة حاسمة.|Cada pilar lo gana quien tenga más puntos. Gana quien domine más pilares; si hay empate, se juega una baza decisiva.|每个支柱由得分最高者赢得。赢得最多支柱者获胜；平局进行决胜墩。
ton score est la somme de tes deux piliers les plus faibles. Un pilier délaissé te fait perdre, même avec un gros total.|Your score is the sum of your two weakest pillars. Neglecting a pillar can make you lose even with a high total.|نتيجتك مجموع أضعف ركيزتين لديك. إهمال ركيزة قد يؤدي لخسارتك حتى بمجموع عالٍ.|Tu puntuación es la suma de tus dos pilares más débiles. Abandonar uno te hace perder incluso con un gran total.|得分为最弱两个支柱之和。忽视一个支柱，即使总分很高也可能失败。
le plus gros total gagne, et +40 à qui remporte une manche dans les quatre piliers.|The highest total wins, with +40 for winning one trick in all four pillars.|يفوز أعلى مجموع، ويحصل من يربح جولة في الركائز الأربع على 40 نقطة إضافية.|Gana el total más alto, con +40 para quien gane una baza en cada uno de los cuatro pilares.|总分最高者获胜，在四个支柱各赢一墩额外 +40。
Jokers|Jokers|جوكرات|Comodines|王牌
Tour|Turn|دور|Turno|回合
cartes|cards|بطاقات|cartas|张牌
carte|card|بطاقة|carta|张牌
points|points|نقاط|puntos|分
pts|pts|نقاط|pts|分
point|point|نقطة|punto|分
gagne|wins|يفوز|gana|获胜
gagné|won|فاز|ganada|获胜
gagnée|won|فازت|ganada|获胜
contre|against|ضد|contra|对阵
armé|armed|جاهز|preparado|已就绪
brisé|broken|مكسور|roto|已破坏
bloqué, revient|blocked, returns|ممنوع، يعود|bloqueado, vuelve|已阻挡，返回
ton bouclier a tenu|your shield held|صمد درعك|tu escudo resistió|你的护盾生效
son joker est brisé|their joker is broken|تحطم جوكر الخصم|su comodín se rompió|对手王牌已破坏
elle récupère son joker|the opponent recovers their joker|الخصم يسترجع جوكره|el rival recupera su comodín|对手收回王牌
son bouclier a tenu|their shield held|صمد درع الخصم|su escudo resistió|对手护盾生效
ton joker est brisé|your joker is broken|تحطم جوكرك|tu comodín se rompió|你的王牌已破坏
tu récupères ton joker|you recover your joker|تسترجع جوكرك|recuperas tu comodín|你收回王牌
sur chaque pilier|on each pillar|على كل ركيزة|en cada pilar|每个支柱
pour|for|لـ|para|给
— il s’appliquera à la carte que tu vas poser.|— it applies to the card you play next.|— سيطبق على البطاقة القادمة.|— se aplica a la próxima carta.|— 将用于你下一张出的牌。
Adversaire|Opponent|الخصم|Rival|对手
Cartes adverses|Opponent's cards|بطاقات الخصم|Cartas rivales|对手的牌
Tu remportes la Balance !|You win the Balance!|لقد فزت بالميزان!|¡Ganas la Balanza!|你赢得天平！
Ton adversaire remporte la Balance !|Your opponent wins the Balance!|فاز خصمك بالميزان!|¡Tu rival gana la Balanza!|对手赢得天平！
Pesée des cartes…|Weighing the cards…|جارٍ وزن البطاقات…|Pesando las cartas…|正在称量牌张…
À toi de jouer. Touche une carte.|Your turn. Tap a card.|دورك. المس بطاقة.|Tu turno. Toca una carta.|轮到你了，点击一张牌。
Attends ton tour.|Wait for your turn.|انتظر دورك.|Espera tu turno.|等待你的回合。
Revoir la partie|Review game|راجع المباراة|Revisar partida|回看游戏
Fermer le replay|Close replay|إغلاق الإعادة|Cerrar repetición|关闭回放
Étape précédente|Previous step|الخطوة السابقة|Paso anterior|上一步
Étape suivante|Next step|الخطوة التالية|Paso siguiente|下一步
Reconstituer la partie|Replay game|إعادة بناء المباراة|Reconstruir la partida|重现游戏
Remporte TOUS les points du pot.|Wins ALL points in the pot.|يفوز بجميع نقاط الجولة.|Gana TODOS los puntos del bote.|赢得本墩全部点数。
Multiplie ×2 le total des 2 cartes.|Multiplies the total of both cards ×2.|يضاعف مجموع البطاقتين ×2.|Multiplica ×2 el total de las 2 cartas.|两张牌的总点数 ×2。
Repousse le joker adverse.|Repels the opposing joker.|يصد جوكر الخصم.|Repele el comodín rival.|阻挡对手王牌。
Fait apparaître une carte surprise.|Reveals a surprise card.|يكشف بطاقة مفاجأة.|Revela una carta sorpresa.|揭示一张惊喜牌。
Vous raflez TOUT le pot !|You take the ENTIRE pot!|لقد أحرزت كل النقاط!|¡Te llevas TODO el bote!|你赢得全部点数！
Le pot est multiplié par 2 !|The pot is doubled!|تضاعفت النقاط!|¡El bote se multiplica por 2!|本墩点数翻倍！
Le bouclier a tenu !|The shield held!|صمد الدرع!|¡El escudo resistió!|护盾生效！
Le Fantôme révèle sa valeur !|The Ghost reveals its value!|الشبح يكشف قيمته!|¡El Fantasma revela su valor!|幽灵揭晓点数！
PROTÉGÉ !|PROTECTED!|محمي!|¡PROTEGIDO!|已防护！
(virtuel)|(virtual)|(افتراضي)|(virtual)|（虚拟）
réfléchit|is thinking|يفكر|está pensando|正在思考
remporte la manche|wins the trick|يفوز بالجولة|gana la baza|赢得本墩
remporte le pli|wins the trick|يفوز بالجولة|gana la baza|赢得本墩
résultat|result|نتيجة|resultado|结果
pesée|weighing|وزن|pesada|称量`.split('\n').map(line=>line.split('|'));
const dictionary=new Map(rows.map(r=>[norm(r[0]),r]));
const lower=new Map(rows.map(r=>[norm(r[0]).toLowerCase(),r]));
const templates=[
[/^Jouer la carte (\d+)$/,'Play card $1','العب البطاقة $1','Jugar la carta $1','出第 $1 张牌'],
[/^ADVERSAIRE : (.+)!$/,'OPPONENT: {1}!','الخصم: {1}!','RIVAL: {1}!','对手：{1}！'],
[/^(.+) rafle TOUT le pot !$/,'$1 takes the ENTIRE pot!','أحرز $1 كل النقاط!','¡$1 se lleva TODO el bote!','$1 赢得全部点数！'],
[/^(.+) remporte le pli(.*)$/,'$1 wins the trick{2}','$1 يفوز بالجولة{2}','$1 gana la baza{2}','$1 赢得本墩{2}'],
[/^Dernier pli : (.+) · \+(\d+) sur (Spiritualité|Amour|Santé|Argent)(.*)$/,'Last trick: $1 · +$2 on {3}{4}','آخر جولة: $1 · +$2 على {3}{4}','Última baza: $1 · +$2 en {3}{4}','上一墩：$1 · {3} +$2{4}'],

[/^(\d[\d\s]*) joueurs? permanents? connectés?$/,'$1 permanent players online','$1 لاعب دائم متصل','$1 jugadores permanentes conectados','$1 位常驻玩家在线'],
[/^(\d[\d\s]*) joueurs? connectés?$/,'$1 players online','$1 لاعب متصل','$1 jugadores conectados','$1 位玩家在线'],
[/^(\d+) joueurs? réels? et (\d+) joueurs? permanents? en ligne$/,'$1 real players and $2 permanent players online','$1 لاعب حقيقي و$2 لاعب دائم متصل','$1 jugadores reales y $2 jugadores permanentes en línea','$1 位真实玩家及 $2 位常驻玩家在线'],
[/^Mes amis \((\d+)\)$/,'My friends ($1)','أصدقائي ($1)','Mis amigos ($1)','我的好友（$1）'],
[/^Connecté en tant que (.+)$/,'Connected as $1','متصل باسم $1','Conectado como $1','当前身份：$1'],
[/^Afficher (\d+) joueurs? de plus$/,'Show $1 more players','عرض $1 لاعبين إضافيين','Mostrar $1 jugadores más','再显示 $1 位玩家'],
[/^Retirer (.+) de mes amis$/,'Remove $1 from my friends','إزالة $1 من أصدقائي','Quitar a $1 de mis amigos','从好友中移除 $1'],
[/^Retirer (.+) de tes amis \?$/,'Remove $1 from your friends?','إزالة $1 من أصدقائك؟','¿Quitar a $1 de tus amigos?','从好友中移除 $1？'],
[/^🟢 (.+) a rejoint le jeu$/,'🟢 $1 joined the game','🟢 $1 انضم إلى اللعبة','🟢 $1 se ha unido al juego','🟢 $1 已加入游戏'],
[/^🟢 (.+) rejoint les joueurs permanents\.$/,'🟢 $1 joins the permanent players.','🟢 انضم $1 إلى اللاعبين الدائمين.','🟢 $1 se une a los jugadores permanentes.','🟢 $1 加入常驻玩家。'],
[/^🟢 (.+) vient de se connecter\.$/,'🟢 $1 has just connected.','🟢 اتصل $1 للتو.','🟢 $1 acaba de conectarse.','🟢 $1 刚刚上线。'],
[/^(.+) t'invite à jouer à (\d+) joueurs\.$/,'$1 invites you to a $2-player game.','يدعوك $1 إلى مباراة من $2 لاعبين.','$1 te invita a una partida de $2 jugadores.','$1 邀请你参加 $2 人游戏。'],
[/^Invitation envoyée à (.+)\.$/,'Invitation sent to $1.','أُرسلت الدعوة إلى $1.','Invitación enviada a $1.','邀请已发送给 $1。'],
[/^(.+) a rejoint le salon\.$/,'$1 joined the lobby.','انضم $1 إلى الصالة.','$1 se ha unido a la sala.','$1 已加入大厅。'],
[/^(.+) a rejeté l'invitation\.$/,'$1 rejected the invitation.','رفض $1 الدعوة.','$1 rechazó la invitación.','$1 拒绝了邀请。'],
[/^(.+) a rejeté la revanche\.$/,'$1 rejected the rematch.','رفض $1 إعادة المباراة.','$1 rechazó la revancha.','$1 拒绝重赛。'],
[/^(.+) te propose de rejouer\.$/,'$1 invites you to play again.','يقترح $1 عليك إعادة اللعب.','$1 te propone volver a jugar.','$1 邀请你再玩一次。'],
[/^(.+) · Virtuel$/,'$1 · Virtual','$1 · افتراضي','$1 · Virtual','$1 · 虚拟'],
[/^\(toi\)$/,'(you)','(أنت)','(tú)','（你）'],
[/^Salon · (.+)$/,'Lobby · $1','الصالة · $1','Sala · $1','大厅 · $1'],
[/^Partie (\d+) · Pli (\d+)\/(\d+)$/,'Game $1 · Trick $2/$3','مباراة $1 · جولة $2/$3','Partida $1 · Baza $2/$3','第 $1 局 · 第 $2/$3 墩'],
[/^Partie (\d+) sur (\d+) terminée$/,'Game $1 of $2 finished','انتهت المباراة $1 من $2','Partida $1 de $2 terminada','第 $1/$2 局已结束'],
[/^(\d+)\s*\/\s*(\d+) parties$/,'$1 / $2 games','$1 / $2 مباريات','$1 / $2 partidas','$1 / $2 局'],
[/^(\d+)\s*\/\s*(\d+) joueurs prêts$/,'$1 / $2 players ready','$1 / $2 لاعبين جاهزين','$1 / $2 jugadores listos','$1 / $2 位玩家已准备'],
[/^(\d+) égalité\(s\)$/,'$1 draw(s)','$1 تعادل','$1 empate(s)','$1 平局'],
[/^Tour de (.+)$/,'Turn: $1','دور $1','Turno de $1','轮到 $1'],
[/^En attente de (.+)$/,'Waiting for $1','بانتظار $1','Esperando a $1','等待 $1'],
[/^Joueur (\d+)$/,'Player $1','لاعب $1','Jugador $1','玩家 $1'],
[/^Pli (\d+)(.*)$/,'Trick $1{2}','جولة $1{2}','Baza $1{2}','第 $1 墩{2}'],
[/^Manche (\d+)(.*)$/,'Trick $1{2}','جولة $1{2}','Baza $1{2}','第 $1 墩{2}'],
[/^(\d+) manches?$/,'$1 tricks','$1 جولات','$1 bazas','$1 墩'],
[/^(\d+) cartes?$/,'$1 cards','$1 بطاقات','$1 cartas','$1 张牌'],
[/^🃏 Mes jokers \((\d+)\)$/,'🃏 My jokers ($1)','🃏 جوكراتي ($1)','🃏 Mis comodines ($1)','🃏 我的王牌（$1）'],
[/^(\d+) contre (\d+)$/,'$1 against $2','$1 مقابل $2','$1 contra $2','$1 对 $2'],
[/^([+-]?\d+) (pts|points?)$/,'$1 pts','$1 نقطة','$1 puntos','$1 分'],
[/^\+?(\d+) sur (Spiritualité|Amour|Santé|Argent)$/,'+$1 on {2}','+$1 على {2}','+$1 en {2}','{2} +$1'],
[/^Pilier (Spiritualité|Amour|Santé|Argent) réservé — choisis un autre$/,'Pillar {1} reserved — choose another','ركيزة {1} محجوزة — اختر غيرها','Pilar {1} reservado — elige otro','{1} 支柱已占用 — 请选择其他支柱'],
[/^(.+) armé$/,'{1} armed','{1} جاهز','{1} preparado','{1} 已就绪'],
[/^(.+) (réfléchit|remporte la manche)…?$/,'{1}: {2}','{1}: {2}','{1}: {2}','{1}：{2}'],
[/^Tu contestes (Spiritualité|Amour|Santé|Argent)\.$/,'You challenge {1}.','أنت تتحدى {1}.','Desafías {1}.','你挑战{1}。'],
[/^Manche décisive · (Spiritualité|Amour|Santé|Argent)$/,'Deciding trick · {1}','الجولة الحاسمة · {1}','Baza decisiva · {1}','决胜墩 · {1}'],
[/^(.+) · pioche (\d+)$/,'{1} · draw pile $2','{1} · كومة السحب $2','{1} · mazo $2','{1} · 牌堆 $2'],
[/^☀️ Donne du jour · (.+)$/,'☀️ Daily Deal · $1','☀️ تحدي اليوم · $1','☀️ Reto del día · $1','☀️ 每日挑战 · $1'],
[/^Elle ouvre sur (Spiritualité|Amour|Santé|Argent)\.$/,'The opponent leads with {1}.','يبدأ الخصم بركيزة {1}.','El rival abre con {1}.','对手以{1}先出牌。'],
[/^Fantôme sur (Spiritualité|Amour|Santé|Argent)$/,'Ghost on {1}','الشبح على {1}','Fantasma en {1}','幽灵在{1}'],
[/^Contestation sur (Spiritualité|Amour|Santé|Argent)$/,'Challenge on {1}','تحدٍ على {1}','Desafío en {1}','挑战{1}'],
[/^Choisis (Spiritualité|Amour|Santé|Argent)\.$/,'Choose {1}.','اختر {1}.','Elige {1}.','选择{1}。'],
[/^Tu as choisi (Spiritualité|Amour|Santé|Argent) : joue une carte de (Spiritualité|Amour|Santé|Argent)\.$/,'You chose {1}: play a {2} card.','اخترت {1}: العب بطاقة من {2}.','Elegiste {1}: juega una carta de {2}.','你选择{1}：出一张{2}牌。'],
[/^Tu as déjà choisi (Spiritualité|Amour|Santé|Argent)\.$/,'You already chose {1}.','لقد اخترت {1} بالفعل.','Ya elegiste {1}.','你已选择{1}。'],
[/^Tu n'as pas de carte de (Spiritualité|Amour|Santé|Argent)\.$/,'You have no {1} card.','ليس لديك بطاقة من {1}.','No tienes cartas de {1}.','你没有{1}牌。'],
[/^(Spiritualité|Amour|Santé|Argent) est déjà pris\.$/,'{1} is already taken.','{1} محجوزة بالفعل.','{1} ya está ocupado.','{1}已被占用。'],
[/^(Spiritualité|Amour|Santé|Argent) est à elle : prends un autre pilier\.$/,'{1} belongs to the opponent; choose another.','{1} للخصم؛ اختر ركيزة أخرى.','{1} pertenece al rival; elige otro pilar.','{1}属于对手，请选择其他支柱。'],
[/^(Spiritualité|Amour|Santé|Argent) a déjà été contesté\.$/,'{1} has already been challenged.','{1} تم تحديها بالفعل.','{1} ya ha sido desafiado.','{1}已被挑战。'],
[/^(Spiritualité|Amour|Santé|Argent) n'est pas possible\.$/,'{1} is not available.','{1} غير متاحة.','{1} no está disponible.','{1}不可用。'],
[/^Partie nulle, (\d+) partout\.$/,'Draw, $1 each.','تعادل، $1 لكل طرف.','Empate, $1 para cada uno.','平局，双方各 $1 分。'],
[/^Tu as gagné la partie, (\d+) à (\d+)\.$/,'You won the game, $1 to $2.','فزت بالمباراة $1 مقابل $2.','Ganaste la partida, $1 a $2.','你以 $1 比 $2 获胜。'],
[/^Elle a gagné la partie, (\d+) à (\d+)\.$/,'Your opponent won the game, $1 to $2.','فاز خصمك بالمباراة $1 مقابل $2.','Tu rival ganó la partida, $1 a $2.','对手以 $1 比 $2 获胜。'],
[/^Votre équipe a gagné la partie, (\d+) à (\d+)\.$/,'Your team won, $1 to $2.','فاز فريقك $1 مقابل $2.','Tu equipo ganó $1 a $2.','我方以 $1 比 $2 获胜。'],
[/^Leur équipe a gagné la partie, (\d+) à (\d+)\.$/,'The opposing team won, $1 to $2.','فاز الفريق الآخر $1 مقابل $2.','El equipo rival ganó $1 a $2.','对方以 $1 比 $2 获胜。']
];
function lookup(s,lang){const n=norm(s),r=dictionary.get(n)||lower.get(n.toLowerCase());return r?.[cols[lang]]}
function translate(s,lang,depth=0){
 if(lang==='fr'||!cols[lang]||typeof s!=='string'||!s.trim()||depth>4)return s;
 const t=norm(s),l=lookup(t,lang);if(l!==undefined)return s.replace(s.trim(),l);
 for(const [re,...values] of templates){const m=t.match(re);if(m){const v=values[cols[lang]-1].replace(/\{(\d+)\}/g,(_,i)=>translate(m[+i],lang,depth+1)).replace(/\$(\d+)/g,(_,i)=>m[+i]??'');return s.replace(s.trim(),v)}}
 const quote=t.match(/^«\s*(.*?)\s*»$/);if(quote){const v=translate(quote[1],lang,depth+1);if(v!==quote[1])return s.replace(s.trim(),'« '+v+' »')}
 const suffix=t.match(/^(.*?)([.!?:])$/);if(suffix){const v=lookup(suffix[1],lang);if(v!==undefined)return s.replace(s.trim(),v+suffix[2])}
 const prefix=t.match(/^([·—⚡🎴🎯⚖🃏🛡️☀️✓▶⏸]+\s*)(.+)$/u);if(prefix){const v=translate(prefix[2],lang,depth+1);if(v!==prefix[2])return s.replace(s.trim(),prefix[1]+v)}
 // Structured score/combination labels. Avoid translating arbitrary player names or free text.
 if(/\d| · | — | : |\(|«/.test(t)&&/^(Partie|Manche|Pli|Balance|Dernier pli|Couleur|Convergence|Équilibre|Carré de Vie|Quatre à la suite|Alliance|Trilogie|Ascension|Razzia|Duels cumulés|Toi|Elle|\+?\d|Équipe|🃏|Tes piliers|Piliers adverses)/i.test(t)){
   let result=t;
   const terms=['Quatre à la suite — Désordre','Quatre à la suite — Ordre','Carré de Vie','Dernier pli','Duels cumulés :','sur chaque pilier','Piliers adverses','Tes piliers','Spiritualité','Convergence','Manche décisive','Multiplicateur','Générosité','Équilibre','Ascension','Trilogie','Alliance','Couleur','Balance','Partie','Manche','Pli','Amour','Santé','Argent','Équipe','points','pts','cartes','sur','pour','contre','Toi','Elle','nous','eux','Razzia'];
   const placeholders=[];for(const term of terms){const val=lookup(term,lang);if(!val)continue;const safe=term.replace(/[.*+?^$${}()|[\]\\]/g,'\\$&');const reg=new RegExp('(^|[^\\p{L}\\p{N}_])('+safe+')(?=$|[^\\p{L}\\p{N}_])','giu');result=result.replace(reg,(_,p)=>{const i=placeholders.push(val)-1;return p+'\u0001'+i+'\u0002'})}
   result=result.replace(/\u0001(\d+)\u0002/g,(_,i)=>placeholders[+i]);if(result!==t)return s.replace(s.trim(),result);
 }
 return s;
}
window.AVLocalePack={languages,translate,lookup,count:rows.length};
})();
