var e=class{images=new Map;run;status=``;get loading(){return!!this.run}get(e){return this.images.get(e.trim())}async prepare(e,n){if(this.run)return!1;let r=[...new Set(e.filter(e=>e.type===`image`).map(e=>e.media?.url?.trim()||``))];for(let e of this.images.keys())r.includes(e)||this.images.delete(e);let i=r.filter(e=>!this.images.has(e));if(!i.length)return!0;let a=this.run=new AbortController,o=``,s=()=>{this.status=`Загрузка изображений · ${this.images.size} / ${r.length}`,n()},c=async()=>{for(;i.length&&!a.signal.aborted;){let e=i.shift();try{let n=await t(e,a.signal);a.signal.aborted||(this.images.set(e,n),s())}catch{a.signal.aborted||(o=e,a.abort())}}};s();try{if(await Promise.all(Array.from({length:Math.min(4,i.length)},c)),this.run!==a)return!1;let t=e.findIndex(e=>e.type===`image`&&(e.media?.url?.trim()||``)===o);return this.status=a.signal.aborted?`Изображение вопроса №${t+1} недоступно · Повторить`:``,!a.signal.aborted}finally{this.run===a&&(this.run=void 0,n())}}clear(){this.run?.abort(),this.run=void 0,this.images.clear(),this.status=``}};function t(e,t){return new Promise((n,r)=>{if(!e){r(Error(`Missing image URL`));return}let i=new Image,a=()=>{clearTimeout(s),t.removeEventListener(`abort`,o),i.onload=i.onerror=null},o=()=>{a(),i.removeAttribute(`src`),r(Error(`Image unavailable`))},s=window.setTimeout(o,3e4);t.addEventListener(`abort`,o,{once:!0}),i.onerror=o,i.onload=async()=>{try{i.decode&&await i.decode(),a(),n(i)}catch{o()}},i.src=e})}function n(e){if(!e||typeof e!=`string`)throw Error(`Входные данные пусты или не являются строкой`);let t=e.trim(),n=t.match(/```(?:json)?\s*([\s\S]*?)(?:```|$)/i);if(n&&n[1]&&n[1].trim().includes(`{`))try{return JSON.parse(n[1].trim())}catch{let e=n[1],t=e.indexOf(`{`),r=e.lastIndexOf(`}`);if(t!==-1&&r!==-1&&r>t)try{return JSON.parse(e.slice(t,r+1))}catch{}}try{return JSON.parse(t)}catch{let e=t.indexOf(`{`),n=t.lastIndexOf(`}`);if(e!==-1&&n!==-1&&n>e){let r=t.slice(e,n+1);return JSON.parse(r)}}throw Error(`Не удалось обнаружить валидный JSON в ответе нейросети`)}function r(e){let t=[],n=[`A`,`B`,`C`,`D`],r=e.rounds.length;return e.rounds.forEach((e,i)=>{let a=e.questions.length;e.questions.forEach((o,s)=>{let c=`q_r${i+1}_${s+1}`,l=t.length===0,u,d;o.answer.mode===`choice`&&(u=o.answer.options.map((e,t)=>({id:n[t]||String(t+1),text:e})),d=n[o.answer.correct_index]||`A`);let f={id:c,difficulty:o.difficulty,isWarmup:l,category:o.category||e.title,roundIndex:i,totalRounds:r,roundTitle:e.title,roundIntro:e.intro,questionIndexInRound:s,totalQuestionsInRound:a,isFirstInRound:s===0,text:o.prompt,mode:o.answer.mode,type:o.type,options:u,correctOptionId:d,answer:o.answer.mode===`text`?{mode:`text`,correct:o.answer.correct,aliases:o.answer.aliases,kind:o.answer.answer_kind||`text`,answer_kind:o.answer.answer_kind||`text`}:void 0,explanation:o.explanation,media:o.media,fallbackPrompt:o.fallback_prompt};t.push(f)})}),t}var i={version:1,meta:{title:`Экспедиция по архиву`},rounds:[{title:`Звёздный атлас`,questions:[{difficulty:`C`,type:`text`,prompt:`Какая планета знаменита Большим Красным Пятном?`,answer:{mode:`choice`,options:[`Марс`,`Юпитер`,`Уран`,`Венера`],correct_index:1},explanation:`Большое Красное Пятно — гигантский вихрь в атмосфере Юпитера.`},{difficulty:`C`,type:`text`,prompt:`Как называется наша галактика?`,answer:{mode:`text`,correct:`Млечный Путь`},explanation:`Солнце находится в диске спиральной галактики Млечный Путь.`},{difficulty:`B`,type:`text`,prompt:`На какой планете находится вулкан Олимп?`,answer:{mode:`choice`,options:[`Меркурий`,`Земля`,`Венера`,`Марс`],correct_index:3},explanation:`Олимп возвышается над вулканической областью Фарсида на Марсе.`},{difficulty:`B`,type:`text`,prompt:`Как называют точку орбиты, в которой планета ближе всего к Солнцу?`,answer:{mode:`text`,correct:`Перигелий`},explanation:`В перигелии расстояние до Солнца минимально, а в афелии максимально.`},{difficulty:`A`,type:`text`,prompt:`Какой спутник скрывает поверхность под плотной азотной атмосферой?`,answer:{mode:`choice`,options:[`Титан`,`Ио`,`Европа`,`Фобос`],correct_index:0},explanation:`Атмосфера Титана в основном состоит из азота, а метан участвует в образовании облаков и осадков.`},{difficulty:`S`,type:`text`,prompt:`Как называется граница чёрной дыры, из-за которой свет уже не может уйти к далёкому наблюдателю?`,answer:{mode:`text`,correct:`Горизонт событий`,aliases:[`Горизонтом событий`]},explanation:`Горизонт событий ограничивает область, из которой световой сигнал не достигнет далёкого наблюдателя.`}]},{title:`Зал древностей`,questions:[{difficulty:`C`,type:`text`,prompt:`Какой народ построил Мачу-Пикчу?`,answer:{mode:`choice`,options:[`Майя`,`Ацтеки`,`Инки`,`Финикийцы`],correct_index:2},explanation:`Мачу-Пикчу построили инки высоко в перуанских Андах.`},{difficulty:`C`,type:`text`,prompt:`На каком материале писали клинописью жители древнего Двуречья, вдавливая знаки тростниковой палочкой?`,answer:{mode:`text`,correct:`Глина`,aliases:[`Глине`,`Глиняные таблички`,`Глиняных табличках`,`На глине`]},explanation:`Пока глина была мягкой, срез тростника оставлял в ней клиновидный след.`},{difficulty:`B`,type:`text`,prompt:`В каком городе находилась библиотека, связанная с династией Птолемеев?`,answer:{mode:`choice`,options:[`Афины`,`Александрия`,`Пергам`,`Карфаген`],correct_index:1},explanation:`Птолемеи покровительствовали учёным Александрии в Египте.`},{difficulty:`B`,type:`text`,prompt:`Как назывался корабль Ясона и его спутников?`,answer:{mode:`text`,correct:`Арго`},explanation:`Герои отправились на «Арго» за золотым руном, отсюда их название — аргонавты.`},{difficulty:`A`,type:`text`,prompt:`Какой язык, помимо египетского, представлен на Розеттском камне?`,answer:{mode:`choice`,options:[`Латынь`,`Арамейский`,`Персидский`,`Древнегреческий`],correct_index:3},explanation:`Греческая версия указа помогла сопоставить её с египетскими надписями.`},{difficulty:`S`,type:`text`,prompt:`Какой народ создал город Петру и сделал её столицей своего царства?`,answer:{mode:`text`,correct:`Набатеи`,aliases:[`Набатейцы`]},explanation:`Набатеи контролировали торговые пути и высекали монументальные фасады в скалах Петры.`}]},{title:`Кабинет натуралиста`,questions:[{difficulty:`C`,type:`text`,prompt:`Какое из этих животных относится к млекопитающим?`,answer:{mode:`choice`,options:[`Акула`,`Дельфин`,`Скат`,`Тунец`],correct_index:1},explanation:`Дельфины дышат лёгкими и вскармливают детёнышей молоком.`},{difficulty:`C`,type:`text`,prompt:`Как называется зелёный пигмент, поглощающий свет в листьях?`,answer:{mode:`text`,correct:`Хлорофилл`},explanation:`Хлорофилл поглощает преимущественно красный и синий свет.`},{difficulty:`B`,type:`text`,prompt:`Из чего главным образом состоит наружный слой раковины моллюска под органической плёнкой?`,answer:{mode:`choice`,options:[`Кварц`,`Поваренная соль`,`Карбонат кальция`,`Хитин`],correct_index:2},explanation:`Минеральную часть раковины образуют кристаллы карбоната кальция.`},{difficulty:`B`,type:`text`,prompt:`Как называется сообщество гриба и водоросли или цианобактерии, которое часто растёт на камнях?`,answer:{mode:`text`,correct:`Лишайник`},explanation:`В лишайнике гриб образует тело, а фотосинтезирующий партнёр производит органические вещества.`},{difficulty:`A`,type:`text`,prompt:`Какое дерево сбрасывает хвою на зиму?`,answer:{mode:`choice`,options:[`Кедровая сосна`,`Пихта`,`Ель`,`Лиственница`],correct_index:3},explanation:`У лиственницы хвоя осенью желтеет и опадает.`},{difficulty:`S`,type:`text`,prompt:`Как называют взаимовыгодную связь грибницы с корнями растения?`,answer:{mode:`text`,correct:`Микориза`,aliases:[`Грибокорень`,`Микоризой`]},explanation:`При микоризе гриб получает органические вещества и помогает корням поглощать воду и минеральные соли.`}]},{title:`Мастерская изобретателя`,questions:[{difficulty:`C`,type:`text`,prompt:`Какой прибор показывает атмосферное давление?`,answer:{mode:`choice`,options:[`Барометр`,`Анемометр`,`Амперметр`,`Гигрометр`],correct_index:0},explanation:`В ртутном барометре давление воздуха уравновешивает вес столба ртути.`},{difficulty:`C`,type:`text`,prompt:`Как называется простейший механизм, в котором жёсткий стержень поворачивается вокруг точки опоры?`,answer:{mode:`text`,correct:`Рычаг`},explanation:`Чем длиннее плечо рычага, тем меньшей силой можно создать тот же момент.`},{difficulty:`B`,type:`text`,prompt:`Какое превращение энергии происходит в обычном электрогенераторе с вращающимся ротором?`,answer:{mode:`choice`,options:[`Световая в тепловую`,`Механическая в электрическую`,`Химическая в световую`,`Тепловая в химическую`],correct_index:1},explanation:`Вращение меняет магнитный поток через обмотку и вызывает электродвижущую силу.`},{difficulty:`B`,type:`text`,prompt:`Как называется оптический элемент, который разлагает белый свет в спектр за счёт преломления на непараллельных гранях?`,answer:{mode:`text`,correct:`Призма`,aliases:[`Стеклянная призма`,`Оптическая призма`]},explanation:`В призме лучи разных цветов преломляются под разными углами.`},{difficulty:`A`,type:`text`,prompt:`Какой механизм в часах с маятником выпускает зубья колеса по одному?`,answer:{mode:`choice`,options:[`Дифференциал`,`Редуктор`,`Спуск`,`Маховик`],correct_index:2},explanation:`Часовой спуск связывает вращение колёс с колебаниями маятника.`},{difficulty:`S`,type:`text`,prompt:`Как называется эффект возникновения напряжения на некоторых кристаллах при их сжатии?`,answer:{mode:`text`,correct:`Пьезоэлектрический эффект`,aliases:[`Пьезоэффект`,`Прямой пьезоэффект`,`Прямой пьезоэлектрический эффект`]},explanation:`При деформации пьезоэлектрика на противоположных гранях возникают электрические заряды.`}]}]},a={title:i.meta.title,questions:r(i),label:`Расширенный`,description:`Четыре раунда об астрономии, древних цивилизациях, природе и изобретениях.`},o={ANNOUNCING:2e3,LOCKED:1500,ADJUDICATING:8e3,REVEAL:15e3,SCOREBOARD:3e3},s={C:15e3,B:15e3,A:2e4,S:3e4},c=3e3,l={ноль:0,нуль:0,один:1,одна:1,одно:1,первый:1,первая:1,первое:1,два:2,две:2,второй:2,вторая:2,второе:2,три:3,третий:3,третья:3,третье:3,четыре:4,четвертый:4,четвертая:4,четвертое:4,пять:5,пятый:5,пятая:5,шесть:6,шестой:6,шестая:6,семь:7,седьмой:7,седьмая:7,восемь:8,восьмой:8,восьмая:8,девять:9,девятый:9,девятая:9,десять:10,десятый:10,десятая:10,одиннадцать:11,одиннадцатый:11,двенадцать:12,двенадцатый:12,тринадцать:13,тринадцатый:13,четырнадцать:14,четырнадцатый:14,пятнадцать:15,пятнадцатый:15,шестнадцать:16,шестнадцатый:16,семнадцать:17,семнадцатый:17,восемнадцать:18,восемнадцатый:18,девятнадцать:19,девятнадцатый:19,двадцать:20,двадцатый:20,тридцать:30,тридцатый:30,сорок:40,сороковой:40,пятьдесят:50,пятидесятый:50,шестьдесят:60,шестидесятый:60,семьдесят:70,семидесятый:70,восемьдесят:80,восьмидесятый:80,девяносто:90,девяностый:90,сто:100,сотый:100,двести:200,двухсотый:200,триста:300,трехсотый:300,четыреста:400,четырехсотый:400,пятьсот:500,пятисотый:500,шестьсот:600,шестисотый:600,семьсот:700,семисотый:700,восемьсот:800,восьмисотый:800,девятьсот:900,девятисотый:900,тысяча:1e3,тысячи:1e3,тысяч:1e3,тысячный:1e3};function u(e){let t=e.toLowerCase().replace(/ё/g,`е`).trim().split(/\s+/);if(t.length===0||t[0]===``)return null;let n=0,r=0,i=!1;for(let e of t){let t=l[e];if(t===void 0)return null;i=!0,t===1e3?(r===0&&(r=1),n+=r*1e3,r=0):r+=t}return i?n+r:null}function d(e,t){if(!e)return``;let n=e.toLowerCase();n=n.replace(/ё/g,`е`),n=n.replace(/[«»""''`„“”]/g,``),n=n.replace(/[-—–]/g,` `),n=n.replace(/[.,\/#!$%\^&\*;:{}=_`~()?[\]<>@|\\]/g,``),n=n.replace(/\s+/g,` `).trim();let r=t?.answerKind;if(r===`year`||r===`number`){r===`year`&&(n=n.replace(/(?:^|\s+)(годах|годам|году|года|годе|годом|год|г)(?:\s+|$)/g,` `).trim(),n=n.replace(/\s+/g,` `).trim());let e=n.replace(/\s+/g,``);if(/^\d+$/.test(e))return e;let t=u(n);if(t!==null)return String(t)}return n}function f(e,t){if(e===t)return 0;if(!e.length)return t.length;if(!t.length)return e.length;let n=Array(t.length+1),r=Array(t.length+1);for(let e=0;e<=t.length;e++)n[e]=e;for(let i=1;i<=e.length;i++){r[0]=i;for(let a=1;a<=t.length;a++){let o=e[i-1]===t[a-1]?0:1;r[a]=Math.min(r[a-1]+1,n[a]+1,n[a-1]+o)}for(let e=0;e<=t.length;e++)n[e]=r[e]}return n[t.length]}function p(e,t){let n=t.kind||t.answer_kind||`text`,r=d(e,{answerKind:n});if(!r)return{status:`incorrect`,reason:`empty_answer`};let i=[d(t.correct,{answerKind:n}),...(t.aliases||[]).map(e=>d(e,{answerKind:n}))].filter(e=>e.length>0);for(let e of i)if(r===e)return{status:`correct`,matchedTarget:e};let a,o;for(let e of i){let t=r.length,n=e.length,i=Math.max(t,n),s=f(r,e);if(t<3){if(n<=3&&s===1){a=e,o=s;break}continue}if(s<=(i<=4?1:i<=8?2:Math.max(2,Math.floor(i*.35)))){a=e,o=s;break}let c=e.split(` `),l=r.split(` `);if(r.includes(e)&&e.length>=3||e.includes(r)&&r.length>=3&&(r.length/e.length>=.35||c.includes(r))||l.some(e=>e.length>=3&&c.some(t=>t===e||f(e,t)<=1))){a=e,o=s;break}}return a===void 0?{status:`incorrect`,reason:`no_match`}:{status:`disputed`,matchedTarget:a,levenshteinDist:o}}function m(e,t,n,r,i){let a=e.answer||{correct:``,aliases:[],kind:`text`},o=[],s=Object.values(t).filter(e=>!e.isLateJoiner);for(let t of s){let s=n[t.id],c=s&&(s.textAnswer||s.rawAnswer)||``,l=p(c,a);s?s.status=l.status:n[t.id]={questionId:e.id,playerId:t.id,textAnswer:``,rawAnswer:``,status:`incorrect`,submittedAt:r,responseMs:i},l.status===`disputed`&&t.isConnected&&o.push({caseIndex:0,totalCases:0,targetPlayerId:t.id,answerText:c,questionText:e.text,correctAnswer:a.correct,votes:{},eligibleVoterIds:[],questionId:e.id,isAppeal:!1})}for(let e=0;e<o.length;e++)o[e].caseIndex=e,o[e].totalCases=o.length;return o}function h(e,t,n,r){let i=e.answer||{correct:``,aliases:[],kind:`text`},a=n.filter(e=>t.includes(e)),o=[];for(let t of a){let n=r[t],a=n&&(n.textAnswer||n.rawAnswer)||``;o.push({caseIndex:0,totalCases:0,targetPlayerId:t,answerText:a,questionText:e.text,correctAnswer:i.correct,votes:{},eligibleVoterIds:[],questionId:e.id,isAppeal:!0})}for(let e=0;e<o.length;e++)o[e].caseIndex=e,o[e].totalCases=o.length;return o}function g(e,t){return Object.values(e).filter(e=>e.isConnected&&!e.isLateJoiner&&e.id!==t).map(e=>e.id)}function _(e,t,n,r=`party`){for(;e.length>0;){let i=e.shift(),a=g(t,i.targetPlayerId);if(i.eligibleVoterIds=a,a.length===0){if(r===`solo`)return i;let e=n[i.targetPlayerId];e&&(e.status=`correct`,e.judgedByCourt=!0)}else return i}return null}function v(e){let t=Object.values(e);return t.length===0||t.filter(e=>e===!0).length/t.length>=.5}function y(e,t,n,r,i){return r!==void 0&&r!==e.caseIndex||i!==void 0&&e.questionId&&i!==e.questionId||!e.eligibleVoterIds.includes(t)?{success:!1,allVoted:!1}:(e.votes[t]=n,{success:!0,allVoted:e.eligibleVoterIds.every(t=>e.votes[t]!==void 0)})}function ee(e,t){let n=v(e.votes),r=t[e.targetPlayerId];r&&(n?(r.status=`correct`,r.judgedByCourt=!0):(r.status=`incorrect`,r.judgedByCourt=!1))}var b={C:100,B:150,A:200,S:300},te=.3;function x(e){return Math.round(e/5)*5}function S(e,t,n,r,i){let a=e.mode===`text`,o=a?i?.isCorrect??!1:!!t&&t===e.correctOptionId,s=i?.judgedByCourt??!1;if(e.isWarmup)return{isCorrect:o,basePoints:0,speedBonus:0,totalPoints:0,judgedByCourt:s};if(!o)return{isCorrect:!1,basePoints:0,speedBonus:0,totalPoints:0,judgedByCourt:!1};let c=b[e.difficulty];if(a)return{isCorrect:!0,basePoints:c,speedBonus:0,totalPoints:c,judgedByCourt:s};let l=r>0?1-Math.max(0,Math.min(n,r))/r:0,u=x(c*te*l);return{isCorrect:!0,basePoints:c,speedBonus:u,totalPoints:c+u,judgedByCourt:s}}function C(e,t,n=!1){if(t&&!n){let t=e+1;return{streakCount:t,hasStreak:t>=3}}return{streakCount:0,hasStreak:!1}}function w(e,t,n,r,i,a){let o=i||15e3,s=a?.now??Date.now(),c=a?.launchId??`default`;for(let i of Object.values(t)){if(i.isLateJoiner)continue;let t=`${e.id}:${i.id}`,l=`${c}:${e.id}:${i.id}`;if(r.has(t))continue;r.add(t);let u=n[i.id],d=u!==void 0,f=u?.selectedOptionId,p=u?.responseMs??o,m;m=e.mode===`text`?S(e,void 0,p,o,{isCorrect:u?.status===`correct`,judgedByCourt:u?.judgedByCourt??!1}):S(e,f,p,o),i.lastEarnedPoints=m.totalPoints,i.lastSpeedBonus=m.speedBonus,i.isCorrectLastAnswer=m.isCorrect,i.judgedByCourt=m.judgedByCourt,i.score+=m.totalPoints;let h=i.streakCount,g=h;if(e.isWarmup)i.bestStreak=Math.max(i.bestStreak??0,i.streakCount);else{let e=C(i.streakCount,m.isCorrect,m.judgedByCourt);i.streakCount=e.streakCount,i.hasStreak=e.hasStreak,i.bestStreak=Math.max(i.bestStreak??0,i.streakCount),g=i.streakCount}if(a?.questionResults){let t=e.mode===`text`&&d&&!m.isCorrect&&!m.judgedByCourt,n={launchId:a.launchId,questionId:e.id,playerId:i.id,questionMode:e.mode,isWarmup:!!e.isWarmup,isVoided:!1,hasAnswer:d,rawAnswer:u?.rawAnswer,initialEvaluation:{status:m.isCorrect?`correct`:d?u?.status===`disputed`?`disputed`:`incorrect`:`unanswered`,isExactHit:m.isCorrect&&!m.judgedByCourt,basePoints:m.basePoints,speedBonus:m.speedBonus,totalPoints:m.totalPoints},finalResolution:{source:m.judgedByCourt?`court`:`automatic`,status:m.isCorrect?`correct`:`incorrect`,basePoints:m.basePoints,speedBonus:m.speedBonus,totalPoints:m.totalPoints,judgedByCourt:m.judgedByCourt??!1,isExactHit:m.isCorrect&&!m.judgedByCourt,resolvedAt:s},isPreliminary:t,appliedScoreDelta:m.totalPoints,streakBefore:h,streakAfter:g};a.questionResults[l]=n}}}function ne(e,t,n){for(let r of Object.values(t)){if(r.isLateJoiner)continue;let t=n[r.id];t&&(t.status=t.selectedOptionId===e.correctOptionId?`correct`:`incorrect`)}}function T(e){let{question:t,player:n,questionResult:r,source:i,isAccepted:a,now:o}=e,s=a?`correct`:`incorrect`;if(!r.isPreliminary&&r.finalResolution.source===i&&r.finalResolution.status===s)return{scoreDiff:0,newTotalPoints:r.finalResolution.totalPoints};let c=0,l=0,u=0,d=a;a?t.isWarmup?(c=0,l=0,u=0):(c=b[t.difficulty],l=0,u=c):(c=0,l=0,u=0);let f=u-r.appliedScoreDelta;return n.score+=f,r.appliedScoreDelta=u,n.lastEarnedPoints=u,n.lastSpeedBonus=l,n.isCorrectLastAnswer=a,n.judgedByCourt=d,t.isWarmup?(n.streakCount=r.streakBefore,n.hasStreak=n.streakCount>=3,r.streakAfter=n.streakCount):(n.streakCount=0,n.hasStreak=!1,r.streakAfter=0),n.bestStreak=Math.max(n.bestStreak??0,n.streakCount),r.isPreliminary=!1,r.finalResolution={source:i,status:s,basePoints:c,speedBonus:l,totalPoints:u,judgedByCourt:d,isExactHit:!1,resolvedAt:o},{scoreDiff:f,newTotalPoints:u}}function re(e,t,n){let r=-t.appliedScoreDelta;return e.score+=r,t.appliedScoreDelta=0,e.streakCount=t.streakBefore,e.hasStreak=e.streakCount>=3,e.bestStreak=Math.max(e.bestStreak??0,e.streakCount),e.lastEarnedPoints=0,e.lastSpeedBonus=0,e.isCorrectLastAnswer=!1,e.judgedByCourt=!1,t.isVoided=!0,t.isPreliminary=!1,t.finalResolution={source:`technical_void`,status:`voided`,basePoints:0,speedBonus:0,totalPoints:0,judgedByCourt:!1,isExactHit:!1,resolvedAt:n},{scoreDiff:r}}function E(e,t=!1,n){let r=!!(e?.type&&e.type!==`text`&&!t&&e.media?.url),i=s[e?.difficulty||`C`]||15e3;return r?{durationMs:i,isMediaBuffering:!0,phaseEndTime:n+18e4}:{durationMs:i,isMediaBuffering:!1,phaseEndTime:n+i}}function ie(e,t,n){if(e.phase!==`ANSWERING`||n&&e.currentQuestion?.id!==n||!e.isMediaBuffering)return!1;e.isMediaBuffering=!1,e.isMediaError=!1;let r=e.questionDurationMs||15e3;return e.phaseDurationMs=r,e.isPaused?(e.pausedRemainingMs=r,e.phaseStartTime=t,e.phaseEndTime=t,!0):(e.phaseStartTime=t,e.phaseEndTime=t+r,!0)}function D(e,t,n){if(e.phase!==`ANSWERING`||n&&e.currentQuestion?.id!==n)return!1;let r=!!e.currentQuestion?.media?.url;return!e.isMediaBuffering&&!e.isMediaError&&!r?!1:(e.isMediaBuffering=!1,e.isMediaError=!0,e.phaseEndTime=0,e.phaseStartTime=t,e.pausedRemainingMs=0,!0)}function ae(e,t){return e.phase!==`ANSWERING`||!e.isMediaError&&!e.isMediaBuffering?!1:(e.isMediaError=!1,e.isMediaBuffering=!0,e.phaseStartTime=t,e.phaseEndTime=t+18e4,e.pausedRemainingMs=0,!0)}function oe(e,t){if(!e.currentQuestion?.fallbackPrompt)return!1;if(e.isFallbackActive=!e.isFallbackActive,e.isMediaError||e.isMediaBuffering){e.isMediaError=!1,e.isMediaBuffering=!1;let n=e.questionDurationMs||15e3;e.phaseDurationMs=n,e.isPaused?(e.pausedRemainingMs=n,e.phaseStartTime=t,e.phaseEndTime=t):(e.phaseStartTime=t,e.phaseEndTime=t+n)}return!0}function se(e,t,n){let r=e.currentQuestionIndex+1;if(r>=t.length){if(e.questionResults)for(let t of Object.values(e.questionResults))t.isPreliminary&&=!1;return e.currentAdjudication=null,e.phase=`FINAL_SCOREBOARD`,e.phaseStartTime=n,e.phaseDurationMs=0,e.phaseEndTime=0,e.isPaused=!1,e.pausedRemainingMs=0,!1}if(e.questionResults)for(let t of Object.values(e.questionResults))t.isPreliminary&&=!1;e.currentQuestionIndex=r;let i=t[r];r===0&&i&&i.isWarmup&&i.difficulty!==`C`&&console.warn(`[Quiz Engine Warning] Первый вопрос квиза имеет сложность "${i.difficulty}" вместо "C". Он используется как разминка (награда 0 очков).`),e.currentQuestion=i,e.answers={},e.currentAdjudication=null,e.isFallbackActive=!1,e.isMediaError=!1;let a=[];for(let t of Object.values(e.players))t.isLateJoiner=!1,t.lastEarnedPoints=0,t.lastSpeedBonus=0,t.isCorrectLastAnswer=void 0,t.judgedByCourt=void 0,t.isConnected&&a.push(t.id);e.activePlayerIds=a;let s=e.mode===`solo`?0:o.ANNOUNCING;return e.phase=`ANNOUNCING`,e.phaseStartTime=n,e.phaseDurationMs=s,e.phaseEndTime=s>0?n+s:0,e.isPaused=!1,e.pausedRemainingMs=0,!0}function ce(e,t){if(e.phase!==`ANSWERING`)return!1;let n=Object.values(e.players).filter(e=>e.isConnected&&!e.isLateJoiner);if(n.length===0||!n.every(t=>e.answers[t.id]!==void 0))return!1;if(n.every(n=>{let r=e.answers[n.id];return!r||r.revisionDeadline===void 0?!1:t>=r.revisionDeadline||e.phaseEndTime>0&&t>=e.phaseEndTime})){let n=e.mode===`solo`?0:o.LOCKED;return e.phase=`LOCKED`,e.phaseStartTime=t,e.phaseDurationMs=n,e.phaseEndTime=n>0?t+n:0,e.isPaused=!1,e.pausedRemainingMs=0,!0}return!1}function O(e,t,n=`party`,r){let{playersRecord:i,activePlayerIds:a}=k(t);return{mode:n,launchId:r,phase:`LOBBY`,currentQuestionIndex:-1,currentQuestion:null,questions:e,answers:{},players:i,activePlayerIds:a,currentAdjudication:null,phaseStartTime:0,phaseEndTime:0,phaseDurationMs:0,questionDurationMs:0,isPaused:!1,pausedRemainingMs:0,isFallbackActive:!1,isMediaBuffering:!1,isMediaError:!1,questionResults:{}}}function k(e){let t={},n=[];for(let r of e)t[r.id]={id:r.id,name:r.name,avatar:r.avatar,score:0,streakCount:0,bestStreak:0,hasStreak:!1,lastEarnedPoints:0,lastSpeedBonus:0,isConnected:!0},n.push(r.id);return{playersRecord:t,activePlayerIds:n}}function A(e,t){if(e.players[t.id])e.players[t.id].isConnected=!0,e.players[t.id].name=t.name,e.players[t.id].avatar=t.avatar;else{let n=e.phase!==`LOBBY`;e.players[t.id]={id:t.id,name:t.name,avatar:t.avatar,score:0,streakCount:0,bestStreak:0,hasStreak:!1,lastEarnedPoints:0,lastSpeedBonus:0,isLateJoiner:n,isConnected:!0},!n&&!e.activePlayerIds.includes(t.id)&&e.activePlayerIds.push(t.id)}}function j(e,t,n){if(!e.players[t])return{shouldResolveAdjudication:!1,shouldCheckAllAnswered:!1};e.players[t].isConnected=n;let r=!n&&e.phase===`ANSWERING`,i=!1;if(!n&&e.phase===`ADJUDICATING`&&e.currentAdjudication){let n=e.currentAdjudication;n.eligibleVoterIds=n.eligibleVoterIds.filter(e=>e!==t),(n.eligibleVoterIds.length===0||n.eligibleVoterIds.every(e=>n.votes[e]!==void 0))&&(i=!0)}return{shouldResolveAdjudication:i,shouldCheckAllAnswered:r}}function M(e,t,n,r){e.phase=t,e.phaseStartTime=r,e.phaseDurationMs=n,e.phaseEndTime=n>0?r+n:0,e.isPaused=!1,e.pausedRemainingMs=0}function N(e,t){if(e.isPaused||e.phase===`FINAL_SCOREBOARD`||e.phase===`LOBBY`)return!1;e.isPaused=!0,e.pausedRemainingMs=e.phaseEndTime>0?Math.max(0,e.phaseEndTime-t):0;for(let n of Object.values(e.answers))n.pausedRemainingWindowMs=n.revisionDeadline&&n.revisionDeadline>t?n.revisionDeadline-t:0;return!0}function P(e,t){if(!e.isPaused)return!1;e.isPaused=!1,(e.phaseEndTime>0||e.pausedRemainingMs>0)&&(e.phaseEndTime=t+e.pausedRemainingMs,e.phaseStartTime=e.phaseEndTime-e.phaseDurationMs),e.pausedRemainingMs=0;for(let n of Object.values(e.answers))n.pausedRemainingWindowMs&&n.pausedRemainingWindowMs>0&&(n.revisionDeadline=t+n.pausedRemainingWindowMs,n.pausedRemainingWindowMs=void 0);return!0}var F=class{_state;listeners=new Set;scoredQuestions=new Set;pendingAdjudications=[];constructor(e,t=[],n){this._state=O(e,t,n?.mode??`party`,n?.launchId)}get state(){return this._state}subscribe(e){return this.listeners.add(e),e(this._state),()=>this.listeners.delete(e)}notify(){for(let e of this.listeners)e(this._state)}addPlayer(e,t){A(this._state,e),this.notify()}setPlayerConnection(e,t,n){let{shouldResolveAdjudication:r,shouldCheckAllAnswered:i}=j(this._state,e,t);i&&this.checkAllActiveAnswered(n)?this._state.mode===`solo`?this.processAnswersAfterLock(n):this.notify():r?this.resolveCurrentAdjudication(n):this.notify()}start(e){this._state.phase===`LOBBY`&&this.goToNextQuestion(e)}setPhase(e,t,n){M(this._state,e,t,n)}goToNextQuestion(e){this.pendingAdjudications=[],this._state.registeredAppeals=[],this._state.isPostRevealCourt=!1,se(this._state,this._state.questions,e),this.notify()}submitPlayerAnswer(e,t,n,r){let i=r??1;if(this._state.phase!==`ANSWERING`)return{accepted:!1,isDuplicate:!1,allAnswered:!1,revision:i,reason:`PHASE_NOT_ANSWERING`};if(this._state.isPaused)return{accepted:!1,isDuplicate:!1,allAnswered:!1,revision:i,reason:`GAME_PAUSED`};if(this._state.isMediaBuffering||this._state.isMediaError)return{accepted:!1,isDuplicate:!1,allAnswered:!1,revision:i,reason:`MEDIA_BUFFERING`};if(this._state.phaseEndTime>0&&n>=this._state.phaseEndTime)return{accepted:!1,isDuplicate:!1,allAnswered:!1,revision:i,reason:`DEADLINE_EXCEEDED`};let a=this._state.players[e];if(!a||a.isLateJoiner)return{accepted:!1,isDuplicate:!1,allAnswered:!1,revision:i,reason:`PLAYER_NOT_ELIGIBLE`};let o=this._state.currentQuestion;if(!o)return{accepted:!1,isDuplicate:!1,allAnswered:!1,revision:i,reason:`PHASE_NOT_ANSWERING`};let s=t.trim();if(o.mode===`choice`){if(!o.options?.some(e=>e.id===s))return{accepted:!1,isDuplicate:!1,allAnswered:!1,revision:i,reason:`INVALID_OPTION`}}else if(!s)return{accepted:!1,isDuplicate:!1,allAnswered:!1,revision:i,reason:`EMPTY_ANSWER`};let l=this._state.answers[e],u=r;if(u===void 0&&(u=l&&l.revision!==void 0?l.rawAnswer===s?l.revision:l.revision+1:1),l){if(l.revisionDeadline!==void 0&&n>=l.revisionDeadline)return{accepted:!1,isDuplicate:!1,allAnswered:!1,revision:i,answer:l.rawAnswer,firstSubmittedAt:l.firstSubmittedAt,revisionDeadline:l.revisionDeadline,reason:`DEADLINE_EXCEEDED`};if(l.revision!==void 0){if(u===l.revision)return{accepted:!0,isDuplicate:!0,allAnswered:!1,revision:l.revision,answer:l.rawAnswer,firstSubmittedAt:l.firstSubmittedAt,revisionDeadline:l.revisionDeadline};if(u<l.revision)return{accepted:!1,isDuplicate:!1,allAnswered:!1,revision:u,firstSubmittedAt:l.firstSubmittedAt,revisionDeadline:l.revisionDeadline,reason:`STALE_REVISION`}}}let d=this._state.questionDurationMs||this._state.phaseDurationMs||15e3,f=Math.max(0,this._state.phaseEndTime-n),p=Math.max(0,Math.min(d,d-f)),m=l?.firstSubmittedAt??n,h=l?.revisionDeadline;if(h===void 0){let e=n+c;h=this._state.phaseEndTime>0?Math.min(this._state.phaseEndTime,e):e}let g={questionId:o.id,playerId:e,selectedOptionId:o.mode===`choice`?s:void 0,textAnswer:o.mode===`text`?s:void 0,rawAnswer:s,submittedAt:n,responseMs:p,revision:u,firstSubmittedAt:m,revisionDeadline:h};this._state.answers[e]=g;let _=this.checkAllActiveAnswered(n);return _&&this._state.mode===`solo`?this.processAnswersAfterLock(n):this.notify(),{accepted:!0,isDuplicate:!1,allAnswered:_,revision:u,answer:s,firstSubmittedAt:m,revisionDeadline:h}}submitAnswer(e,t,n,r){return this.submitPlayerAnswer(e,t,n,r).allAnswered}checkAllActiveAnswered(e){return ce(this._state,e)}tick(e){this._state.isPaused||(this._state.phase===`ANSWERING`&&this.checkAllActiveAnswered(e)?this._state.mode===`solo`?this.processAnswersAfterLock(e):this.notify():this._state.phaseEndTime>0&&e>=this._state.phaseEndTime&&this.handlePhaseTimeout(e))}handlePhaseTimeout(e){switch(this._state.phase){case`ANNOUNCING`:{if(this._state.mode===`solo`)break;let t=E(this._state.currentQuestion,this._state.isFallbackActive,e);this._state.questionDurationMs=t.durationMs,this._state.isMediaBuffering=t.isMediaBuffering,this._state.phase=`ANSWERING`,this._state.phaseStartTime=e,this._state.phaseDurationMs=t.durationMs,this._state.phaseEndTime=t.phaseEndTime,this.notify();break}case`ANSWERING`:if(this._state.isMediaBuffering){D(this._state,e),this.notify();break}if(this._state.mode===`solo`){this.setPhase(`LOCKED`,0,e),this.processAnswersAfterLock(e);break}this.setPhase(`LOCKED`,o.LOCKED,e),this.notify();break;case`LOCKED`:this.processAnswersAfterLock(e);break;case`ADJUDICATING`:if(this._state.mode===`solo`)break;this.resolveCurrentAdjudication(e);break;case`REVEAL`:if(this._state.mode===`solo`)break;if(this._state.registeredAppeals&&this._state.registeredAppeals.length>0){this.closeAppealsAndStartCourt(e);break}this.setPhase(`SCOREBOARD`,o.SCOREBOARD,e),this.notify();break;case`SCOREBOARD`:if(this._state.mode===`solo`)break;this.goToNextQuestion(e)}}processAnswersAfterLock(e){let t=this._state.currentQuestion;if(!t)return;let n=this._state.mode===`solo`?0:o.REVEAL;if(t.mode===`choice`){ne(t,this._state.players,this._state.answers),this.evaluateScores(e),this.setPhase(`REVEAL`,n,e),this.notify();return}let r=m(t,this._state.players,this._state.answers,e,this._state.questionDurationMs||15e3);r.length>0?(this.pendingAdjudications=r,this.startNextAdjudication(e)):(this.evaluateScores(e),this.setPhase(`REVEAL`,n,e),this.notify())}startNextAdjudication(e){let t=_(this.pendingAdjudications,this._state.players,this._state.answers,this._state.mode);if(!t){if(this._state.currentAdjudication=null,this._state.isPostRevealCourt){this._state.isPostRevealCourt=!1,this.setPhase(`SCOREBOARD`,o.SCOREBOARD,e),this.notify();return}this.evaluateScores(e);let t=this._state.mode===`solo`?0:o.REVEAL;this.setPhase(`REVEAL`,t,e),this.notify();return}this._state.currentAdjudication=t;let n=this._state.mode===`solo`?0:o.ADJUDICATING||8e3;this.setPhase(`ADJUDICATING`,n,e),this.notify()}submitCourtVote(e,t,n,r,i){if(this._state.phase!==`ADJUDICATING`||this._state.isPaused||!this._state.currentAdjudication||this._state.phaseEndTime>0&&n>=this._state.phaseEndTime)return!1;let{success:a,allVoted:o}=y(this._state.currentAdjudication,e,t,r,i);return a?o?(this.resolveCurrentAdjudication(n),!0):(this.notify(),!1):!1}resolveCurrentAdjudication(e){let t=this._state.currentAdjudication;if(!t)return;ee(t,this._state.answers);let n=this._state.currentQuestion;if(n&&this._state.isPostRevealCourt){let r=v(t.votes);this.applyQuestionResolution(n.id,t.targetPlayerId,{source:`court`,isAccepted:r,now:e})}this.startNextAdjudication(e)}evaluateScores(e){let t=this._state.currentQuestion;t&&(this._state.questionResults||(this._state.questionResults={}),w(t,this._state.players,this._state.answers,this.scoredQuestions,this._state.questionDurationMs||15e3,{questionResults:this._state.questionResults,launchId:this._state.launchId,now:e,mode:this._state.mode}))}getQuestionResult(e,t){let n=`${this._state.launchId??`default`}:${e}:${t}`;return this._state.questionResults?.[n]}getAllQuestionResults(e){let t=e??this._state.launchId??`default`;return this._state.questionResults?Object.values(this._state.questionResults).filter(e=>(e.launchId??`default`)===t):[]}resolveSelfReview(e,t){if(this._state.phase!==`ADJUDICATING`||this._state.mode!==`solo`)return!1;let n=this._state.currentAdjudication,r=this._state.currentQuestion;if(!n||!r)return!1;let i=n.targetPlayerId,a=this._state.answers[i];return a&&(a.judgedByCourt=!0,a.status=e?`correct`:`incorrect`),this._state.isPostRevealCourt||this.evaluateScores(t),this.applyQuestionResolution(r.id,i,{source:`self_review`,isAccepted:e,now:t}),this.pendingAdjudications=[],this._state.currentAdjudication=null,this._state.isPostRevealCourt=!1,this.setPhase(`REVEAL`,0,t),this.notify(),!0}applyQuestionResolution(e,t,n){let r=this._state.players[t],i=this._state.questions.find(t=>t.id===e);if(!r||!i)return!1;let a=this.getQuestionResult(e,t);return a?(T({question:i,player:r,questionResult:a,source:n.source,isAccepted:n.isAccepted,now:n.now}),this.notify(),!0):!1}voidQuestion(e,t){let n=this._state.questions.find(t=>t.id===e);if(!n)return!1;this._state.questionResults||(this._state.questionResults={});let r=!1;for(let i of Object.values(this._state.players)){let a=this.getQuestionResult(e,i.id);if(a)re(i,a,t),r=!0;else{let a=this._state.launchId??`default`,o=`${a}:${e}:${i.id}`,s={launchId:a,questionId:e,playerId:i.id,questionMode:n.mode,isWarmup:!!n.isWarmup,isVoided:!0,hasAnswer:!1,initialEvaluation:{status:`unanswered`,isExactHit:!1,basePoints:0,speedBonus:0,totalPoints:0},finalResolution:{source:`technical_void`,status:`voided`,basePoints:0,speedBonus:0,totalPoints:0,judgedByCourt:!1,isExactHit:!1,resolvedAt:t},isPreliminary:!1,appliedScoreDelta:0,streakBefore:i.streakCount||0,streakAfter:i.streakCount||0};this._state.questionResults[o]=s,r=!0}}return r&&this.notify(),r}startQuestion(e,t){if(this._state.phase!==`ANNOUNCING`||t?.questionId&&this._state.currentQuestion?.id!==t.questionId||t?.launchId&&this._state.launchId&&this._state.launchId!==t.launchId)return!1;let n=E(this._state.currentQuestion,this._state.isFallbackActive,e);return this._state.questionDurationMs=n.durationMs,this._state.isMediaBuffering=n.isMediaBuffering,this._state.phase=`ANSWERING`,this._state.phaseStartTime=e,this._state.phaseDurationMs=n.durationMs,this._state.isPaused?(this._state.pausedRemainingMs=n.durationMs,this._state.phaseEndTime=e):this._state.phaseEndTime=n.phaseEndTime,this.notify(),!0}submitAppeal(e,t){if(this._state.phase!==`REVEAL`)return{success:!1,reason:`INVALID_PHASE`};if(this._state.isPaused)return{success:!1,reason:`GAME_PAUSED`};if(this._state.currentQuestion?.mode!==`text`)return{success:!1,reason:`NOT_TEXT_MODE`};let n=this._state.players[e];if(!n||n.isLateJoiner)return{success:!1,reason:`PLAYER_NOT_ELIGIBLE`};let r=this._state.answers[e];return!r||!r.rawAnswer||!r.rawAnswer.trim()?{success:!1,reason:`EMPTY_ANSWER`}:r.judgedByCourt?{success:!1,reason:`ALREADY_ADJUDICATED`}:r.status===`correct`?{success:!1,reason:`ALREADY_CORRECT`}:(this._state.registeredAppeals||(this._state.registeredAppeals=[]),this._state.registeredAppeals.includes(e)?{success:!0,isDuplicate:!0}:(this._state.registeredAppeals.push(e),this.notify(),{success:!0,isDuplicate:!1}))}closeAppealsAndStartCourt(e){if(!this._state.registeredAppeals||this._state.registeredAppeals.length===0)return!1;let t=this._state.currentQuestion;if(!t)return!1;let n=h(t,this._state.registeredAppeals,this._state.activePlayerIds,this._state.answers);return this._state.registeredAppeals=[],this._state.isPostRevealCourt=!0,this.pendingAdjudications=n,this.startNextAdjudication(e),!0}nextQuestion(e,t){return this._state.phase===`ADJUDICATING`||this._state.phase!==`REVEAL`&&this._state.phase!==`SCOREBOARD`||t?.questionId&&this._state.currentQuestion?.id!==t.questionId||t?.launchId&&this._state.launchId&&this._state.launchId!==t.launchId?!1:this._state.phase===`REVEAL`&&this._state.registeredAppeals&&this._state.registeredAppeals.length>0?(this.closeAppealsAndStartCourt(e),!0):(this.goToNextQuestion(e),!0)}pause(e){N(this._state,e)&&this.notify()}resume(e){P(this._state,e)&&this.notify()}skipQuestion(e,t){this._state.phase!==`LOBBY`&&this._state.phase!==`FINAL_SCOREBOARD`&&this._state.phase!==`ADJUDICATING`&&(t?.questionId&&this._state.currentQuestion?.id!==t.questionId||t?.launchId&&this._state.launchId&&this._state.launchId!==t.launchId||(this._state.phase===`REVEAL`&&this._state.registeredAppeals&&this._state.registeredAppeals.length>0?this.closeAppealsAndStartCourt(e):this.goToNextQuestion(e)))}revealEarly(e){this._state.phase===`ANSWERING`||this._state.phase===`LOCKED`?this.processAnswersAfterLock(e):this._state.phase===`ADJUDICATING`&&this.resolveCurrentAdjudication(e)}confirmMediaReady(e=Date.now(),t){ie(this._state,e,t)&&this.notify()}reportMediaError(e=Date.now(),t){D(this._state,e,t)&&this.notify()}retryMedia(e=Date.now()){ae(this._state,e)&&this.notify()}toggleFallbackPrompt(e=Date.now()){oe(this._state,e)&&this.notify()}},I={id:`solo_hero`,name:`Искатель приключений`,avatar:`🧙`},L=class{engine=null;questions;profile;tickInterval=null;listeners=new Set;isDestroyed=!1;currentLaunchId=``;constructor(e,t){this.questions=[...e],this.profile={id:t?.id||I.id,name:t?.name||I.name,avatar:t?.avatar||I.avatar}}get launchId(){return this.currentLaunchId}get engineState(){return this.engine?this.engine.state:null}start(e=Date.now()){if(this.isDestroyed)return;this.cleanupEngine(),this.currentLaunchId=`solo_${e}_${Math.random().toString(36).slice(2,6)}`;let t={id:this.profile.id,name:this.profile.name,avatar:this.profile.avatar,isReady:!0,status:`connected`};this.engine=new F(this.questions,[t],{mode:`solo`,launchId:this.currentLaunchId}),this.engine.subscribe(()=>{this.notify()}),this.engine.start(e),this.tickInterval=setInterval(()=>{this.tick()},50),this.notify()}tick(e=Date.now()){if(this.isDestroyed||!this.engine)return;let t=this.engine.state.phase;this.engine.tick(e),(this.engine.state.phase===`ANSWERING`||this.engine.state.phase===`LOCKED`||this.engine.state.phase!==t)&&this.notify()}startQuestion(e,t){if(this.isDestroyed||!this.engine)return!1;let n=typeof e==`number`?e:Date.now(),r=typeof e==`object`?e:t;return this.engine.startQuestion(n,r)}nextQuestion(e,t){if(this.isDestroyed||!this.engine)return!1;let n=typeof e==`number`?e:Date.now(),r=typeof e==`object`?e:t;return this.engine.nextQuestion(n,r)}submitAnswer(e,t,n=Date.now()){return this.isDestroyed||!this.engine?{accepted:!1,isDuplicate:!1,allAnswered:!1,revision:t??1,reason:`PHASE_NOT_ANSWERING`}:this.engine.submitPlayerAnswer(this.profile.id,e,n,t)}submitAppeal(e=Date.now()){if(this.isDestroyed||!this.engine)return{success:!1,reason:`SESSION_DESTROYED`};let t=this.engine.submitAppeal(this.profile.id,e);return t.success&&!t.isDuplicate&&this.engine.closeAppealsAndStartCourt(e),t}resolveSelfReview(e,t=Date.now()){return this.isDestroyed||!this.engine?!1:this.engine.resolveSelfReview(e,t)}pause(e=Date.now()){!this.isDestroyed&&this.engine&&this.engine.pause(e)}resume(e=Date.now()){!this.isDestroyed&&this.engine&&this.engine.resume(e)}skipQuestion(e,t){if(this.isDestroyed||!this.engine)return;let n=typeof e==`number`?e:Date.now(),r=typeof e==`object`?e:t;this.engine.skipQuestion(n,r)}confirmMediaReady(e,t=Date.now()){!this.isDestroyed&&this.engine&&this.engine.confirmMediaReady(t,e)}retryMedia(e=Date.now()){!this.isDestroyed&&this.engine&&this.engine.retryMedia(e)}toggleFallbackPrompt(e=Date.now()){!this.isDestroyed&&this.engine&&this.engine.toggleFallbackPrompt(e)}voidQuestion(e,t){if(this.isDestroyed||!this.engine)return;let n=typeof e==`string`?e:this.engine.state.currentQuestion?.id||``,r=typeof e==`number`?e:t??Date.now();n&&this.engine.voidQuestion(n,r)}restartGame(e,t=Date.now()){this.isDestroyed||(e&&(this.questions=[...e]),this.start(t))}getAllQuestionResults(){return this.engine?this.engine.getAllQuestionResults(this.currentLaunchId):[]}getFinalStats(){if(!this.engine)return{score:0,theoreticalMaxScore:0,evaluatedQuestionsCount:0,automaticHits:0,selfReviewHits:0,errorsAndSkips:0,automaticAccuracyPercent:null,bestStreak:0};let e=this.engine.state.players[this.profile.id],t=e?.score||0,n=e?.bestStreak||0,r=this.getAllQuestionResults(),i=0,a=0,o=0,s=0,c=0;for(let e of this.questions){let t=r.find(t=>t.questionId===e.id),n=!!(e.isWarmup||t?.isWarmup),l=!!t?.isVoided;if(n||l)continue;a++;let u=b[e.difficulty]||100,d=e.mode===`choice`?u+x(u*.3):u;i+=d,t&&t.finalResolution.status===`correct`?t.finalResolution.judgedByCourt||t.finalResolution.source===`self_review`||t.finalResolution.source===`court`?s++:o++:c++}let l=a>0?Math.round(o/a*100):null;return{score:t,theoreticalMaxScore:i,evaluatedQuestionsCount:a,automaticHits:o,selfReviewHits:s,errorsAndSkips:c,automaticAccuracyPercent:l,bestStreak:n}}subscribe(e){return this.listeners.add(e),!this.isDestroyed&&this.engine&&e(this.getState()),()=>this.listeners.delete(e)}getState(){if(!this.engine)return{launchId:this.currentLaunchId,phase:`LOBBY`,currentQuestionIndex:0,totalQuestions:this.questions.length,question:null,score:0,streakCount:0,bestStreak:0,hasStreak:!1,lastEarnedPoints:0,lastSpeedBonus:0,canAppeal:!1,isSelfReview:!1,phaseStartTime:0,phaseEndTime:0,phaseDurationMs:0,isPaused:!1,pausedRemainingMs:0};let e=this.engine.state,t=e.players[this.profile.id],n=e.answers[this.profile.id],r=e.currentQuestion,i=e.phase===`REVEAL`||e.phase===`SCOREBOARD`||e.phase===`FINAL_SCOREBOARD`,a=e.phase===`ADJUDICATING`&&!!e.currentAdjudication,o=r?{id:r.id,difficulty:r.difficulty,category:r.category,text:e.isFallbackActive&&r.fallbackPrompt?`(Запасной вопрос): ${r.fallbackPrompt}`:r.text,mode:r.mode,type:r.type,media:r.media,fallbackPrompt:r.fallbackPrompt,isFallbackActive:e.isFallbackActive,isMediaBuffering:e.isMediaBuffering,isMediaError:e.isMediaError,isWarmup:r.isWarmup,roundIndex:r.roundIndex,totalRounds:r.totalRounds,roundTitle:r.roundTitle,roundIntro:r.roundIntro,questionIndexInRound:r.questionIndexInRound,totalQuestionsInRound:r.totalQuestionsInRound,isFirstInRound:r.isFirstInRound,options:r.options?r.options.map(e=>({id:e.id,text:e.text})):void 0,explanation:i?r.explanation:void 0,correctOptionId:i?r.correctOptionId:void 0,correctTextAnswer:i?r.answer?.correct:void 0}:null,s=a&&e.currentAdjudication?{questionText:e.currentAdjudication.questionText,answerText:e.currentAdjudication.answerText,correctAnswer:e.currentAdjudication.correctAnswer}:void 0,c=!!(e.phase===`REVEAL`&&!e.isPaused&&r?.mode===`text`&&n&&n.rawAnswer&&n.rawAnswer.trim().length>0&&!n.judgedByCourt&&t&&!t.isCorrectLastAnswer&&!t.judgedByCourt);return{launchId:this.currentLaunchId,phase:e.phase,currentQuestionIndex:e.currentQuestionIndex,totalQuestions:e.questions.length,question:o,score:t?.score||0,streakCount:t?.streakCount||0,bestStreak:t?.bestStreak||0,hasStreak:t?.hasStreak||!1,lastEarnedPoints:t?.lastEarnedPoints||0,lastSpeedBonus:t?.lastSpeedBonus||0,isCorrectLastAnswer:t?.isCorrectLastAnswer,judgedByCourt:t?.judgedByCourt,myAnswer:n,canAppeal:c,isSelfReview:a,selfReviewCase:s,phaseStartTime:e.phaseStartTime,phaseEndTime:e.phaseEndTime,phaseDurationMs:e.phaseDurationMs,isPaused:e.isPaused,pausedRemainingMs:e.pausedRemainingMs,isMediaBuffering:e.isMediaBuffering,isMediaError:e.isMediaError,isFallbackActive:e.isFallbackActive,finalStats:e.phase===`FINAL_SCOREBOARD`?this.getFinalStats():void 0}}notify(){if(this.isDestroyed)return;let e=this.getState();for(let t of this.listeners)try{t(e)}catch(e){console.error(`[SoloSession notify error]`,e)}}cleanupEngine(){this.tickInterval&&=(clearInterval(this.tickInterval),null),this.engine=null}destroy(){this.isDestroyed||(this.isDestroyed=!0,this.cleanupEngine(),this.listeners.clear())}};function R(e){return typeof e==`string`?e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#039;`):``}function z(e){if(typeof e!=`string`)return!1;let t=e.trim().toLowerCase();return t?t.startsWith(`javascript:`)||t.startsWith(`vbscript:`)||t.startsWith(`file:`)||t.startsWith(`data:text/html`)||t.startsWith(`data:application/javascript`)||t.startsWith(`data:text/javascript`)?!1:!!(t.startsWith(`http://`)||t.startsWith(`https://`)||t.startsWith(`//`)||t.startsWith(`/`)||t.startsWith(`./`)||t.startsWith(`data:image/`)||t.startsWith(`data:audio/`)||t.startsWith(`data:video/`)):!0}var B=new Set([`C`,`B`,`A`,`S`]),V=new Set([`text`,`image`,`audio`,`video`]),H=new Set([`choice`,`text`]),U=new Set([`text`,`number`,`year`]),W={TITLE:150,PROMPT:500,OPTION:150,EXPLANATION:500,DESCRIPTION:500,CATEGORY:100,CORRECT_TEXT:150};function G(e){let t=[],n=[],r=e;if(typeof r==`string`)try{r=JSON.parse(r)}catch(e){return{valid:!1,errors:[`Невалидный синтаксис JSON: ${e instanceof Error?e.message:String(e)}`],warnings:[]}}if(!r||typeof r!=`object`||Array.isArray(r))return{valid:!1,errors:[`Корень документа должен быть JSON-объектом`],warnings:[]};if(r.version!==1&&t.push(`Поле version должно быть числом 1`),!r.meta||typeof r.meta!=`object`?t.push(`Отсутствует обязательный блок meta`):(!r.meta.title||typeof r.meta.title!=`string`||!r.meta.title.trim()?t.push(`Блок meta: поле title обязательно и не должно быть пустым`):r.meta.title.length>W.TITLE&&t.push(`Блок meta: title превышает лимит ${W.TITLE} символов (текущая длина: ${r.meta.title.length})`),r.meta.description&&typeof r.meta.description==`string`&&r.meta.description.length>W.DESCRIPTION&&t.push(`Блок meta: description превышает лимит ${W.DESCRIPTION} символов`)),!Array.isArray(r.rounds)||r.rounds.length===0)return t.push(`Поле rounds должно быть непустым массивом раундов`),{valid:!1,errors:t,warnings:n};let i=0,a={C:0,B:0,A:0,S:0};r.rounds.forEach((e,r)=>{let o=`Раунд ${r+1}`;!e||typeof e!=`object`?t.push(`${o}: должен быть объектом`):(!e.title||typeof e.title!=`string`||!e.title.trim()?t.push(`${o}: поле title обязательно и не должно быть пустым`):e.title.length>W.TITLE&&t.push(`${o}: название превышает лимит ${W.TITLE} символов`),e.intro!==void 0&&(typeof e.intro==`string`?e.intro.length>W.DESCRIPTION&&t.push(`${o}: вступительный текст (intro) превышает лимит ${W.DESCRIPTION} символов`):t.push(`${o}: поле intro должно быть строкой`)),!Array.isArray(e.questions)||e.questions.length===0?t.push(`${o}: поле questions должно быть непустым массивом вопросов`):e.questions.forEach((e,r)=>{i++;let s=`${o}, вопрос ${r+1}`;if(!e||typeof e!=`object`)t.push(`${s}: вопрос должен быть объектом`);else if(!e.prompt||typeof e.prompt!=`string`||!e.prompt.trim()?t.push(`${s}: поле prompt обязательно и не должно быть пустым`):e.prompt.length>W.PROMPT&&t.push(`${s}: текст вопроса (prompt) превышает лимит ${W.PROMPT} символов`),!e.difficulty||!B.has(e.difficulty)?t.push(`${s}: неизвестная сложность difficulty «${e.difficulty}» (разрешены: C, B, A, S)`):a[e.difficulty]=(a[e.difficulty]||0)+1,e.type&&V.has(e.type)||t.push(`${s}: неизвестный тип вопроса type «${e.type}» (разрешены: text, image, audio, video)`),!e.type||e.type===`text`||e.fallback_prompt&&typeof e.fallback_prompt==`string`&&e.fallback_prompt.trim()||n.push(`${s}: для медиа-вопроса (${e.type}) не указан fallback_prompt на случай сбоя медиа`),e.media!==void 0&&(!e.media||typeof e.media!=`object`?t.push(`${s}: блок media должен быть объектом`):(e.media.type&&!V.has(e.media.type)&&t.push(`${s}: блок media.type имеет недопустимое значение «${e.media.type}»`),e.media.url!==void 0&&(typeof e.media.url==`string`?z(e.media.url)||t.push(`${s}: media.url содержит опасную или неподдерживаемую схему URL`):t.push(`${s}: блок media.url должен быть строкой`)))),!e.explanation||typeof e.explanation!=`string`||!e.explanation.trim()?n.push(`${s}: отсутствует explanation (пояснение правильного ответа рекомендуется)`):e.explanation.length>W.EXPLANATION&&t.push(`${s}: explanation превышает лимит ${W.EXPLANATION} символов`),!e.answer||typeof e.answer!=`object`)t.push(`${s}: отсутствует блок answer`);else if(!e.answer.mode||!H.has(e.answer.mode))t.push(`${s}: answer.mode должен быть 'choice' или 'text'`);else if(e.answer.mode===`choice`){if(!Array.isArray(e.answer.options))t.push(`${s}: в режиме choice поле options должно быть массивом строк`);else if(e.answer.options.length!==4)t.push(`${s}: в режиме choice должно быть ровно 4 варианта ответа (получено: ${e.answer.options.length})`);else{let n=e.answer.options.map(e=>typeof e==`string`?e.trim().toLowerCase():``);e.answer.options.forEach((e,n)=>{typeof e!=`string`||!e.trim()?t.push(`${s}: вариант ответа #${n+1} пуст или не является строкой`):e.length>W.OPTION&&t.push(`${s}: вариант ответа #${n+1} превышает ${W.OPTION} символов`)}),new Set(n).size!==e.answer.options.length&&t.push(`${s}: в options найдены повторяющиеся варианты ответа`)}(typeof e.answer.correct_index!=`number`||!Number.isInteger(e.answer.correct_index)||e.answer.correct_index<0||e.answer.correct_index>3)&&t.push(`${s}: correct_index должен быть от 0 до 3`)}else e.answer.mode===`text`&&(!e.answer.correct||typeof e.answer.correct!=`string`||!e.answer.correct.trim()?t.push(`${s}: в режиме text поле correct обязательно и не должно быть пустым`):e.answer.correct.length>W.CORRECT_TEXT&&t.push(`${s}: correct превышает ${W.CORRECT_TEXT} символов`),e.answer.aliases!==void 0&&(Array.isArray(e.answer.aliases)?e.answer.aliases.forEach((e,n)=>{typeof e!=`string`&&t.push(`${s}: алиас #${n+1} должен быть строкой`)}):t.push(`${s}: поле aliases должно быть массивом строк`)),e.answer.answer_kind&&!U.has(e.answer.answer_kind)&&t.push(`${s}: неизвестный answer_kind «${e.answer.answer_kind}» (разрешены: text, number, year)`))}))});let o=r.rounds[0]?.questions?.[0];if(o&&typeof o==`object`&&o.difficulty&&o.difficulty!==`C`&&n.push(`Первый вопрос пакета имеет сложность, отличную от C — он будет использован как разминка без начисления очков`),a.C===0&&t.push(`Квиз в целом: отсутствует хотя бы один разминочный вопрос сложности C`),i>=3){if(Object.values(a).filter(e=>e>0).length===1)n.push(`Квиз в целом: все вопросы имеют одинаковую сложность — рекомендуется разнообразить уровни`);else for(let[e,t]of Object.entries(a)){let r=t/i;r>.7&&n.push(`Квиз в целом: дисбаланс сложности — ${Math.round(r*100)}% вопросов имеют уровень ${e}`)}}let s=t.length===0;return{valid:s,errors:t,warnings:n,quiz:s?r:void 0}}var K=`nw_saved_quizzes`,q={};function J(){return[{id:`pack_artifacts_demo`,title:`Артефакты забытой эпохи`,description:`Испытание на знание легенд рока, кинематографа и тайн древних подземелий с медиа-вопросами.`,createdAt:`2026-10-26T00:00:00.000Z`,roundsCount:1,questionsCount:3,difficulties:{C:1,B:1,A:1,S:0},data:{version:1,meta:{title:`Артефакты забытой эпохи`,description:`Медиа-испытание подземелья`,created_at:`2026-10-26T00:00:00.000Z`},rounds:[{title:`Свитки и реликвии`,questions:[{difficulty:`C`,type:`image`,category:`Геральдика рок-королевств`,prompt:`Перед вами логотип легендарной рок-группы. Как называется этот коллектив?`,answer:{mode:`choice`,options:[`The Doors`,`The Who`,`The Kinks`,`The Animals`],correct_index:0},explanation:`The Doors — знаменитая рок-группа из Калифорнии, основанная в 1965 году.`,fallback_prompt:`Как называется американская рок-группа, вокалистом которой был Джим Моррисон?`,media:{type:`image`,url:`https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/The_Doors_logo.svg/800px-The_Doors_logo.svg.png`}},{difficulty:`B`,type:`text`,category:`Бестиарий глубин`,prompt:`Какое легендарное существо подземелий притворяется сундуком с сокровищами?`,answer:{mode:`choice`,options:[`Василиск`,`Мимик`,`Горгулья`,`Кобольд`],correct_index:1},explanation:`Мимик — коварный монстр-хищник, принимающий форму предметов обстановки.`},{difficulty:`A`,type:`video`,category:`Киносвитки открытого мира`,prompt:`Посмотрите на фрагмент анимации. Как называется короткометражный фильм, из которого взят этот ролик?`,answer:{mode:`choice`,options:[`Big Buck Bunny`,`Sintel`,`Elephants Dream`,`Caminandes`],correct_index:0},explanation:`Big Buck Bunny — анимационный короткометражный фильм Blender Foundation (2008).`,fallback_prompt:`Назовите культовый опенсорс-мультфильм Blender Foundation про гигантского белого кролика.`,media:{type:`video`,url:`https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4`}}]}]}}]}function Y(){let e=null;try{let t=typeof window<`u`&&window.localStorage?window.localStorage:typeof localStorage<`u`?localStorage:null;t&&(e=t.getItem(K))}catch(e){console.warn(`[QuizStorage] localStorage getItem failed, using memoryStorage:`,e)}if(e===null&&q[K]&&(e=q[K]),e===null){let e=J();return X(e),e}try{let t=JSON.parse(e);return Array.isArray(t)?t.filter(e=>e&&typeof e==`object`&&typeof e.id==`string`&&typeof e.title==`string`&&e.data&&typeof e.data==`object`):J()}catch{return q[K]?JSON.parse(q[K]):J()}}function X(e){let t=JSON.stringify(e);q[K]=t;let n=!1;try{let e=typeof window<`u`&&window.localStorage?window.localStorage:typeof localStorage<`u`?localStorage:null;e&&(e.setItem(K,t),n=!0)}catch(e){console.warn(`[QuizStorage] localStorage setItem failed, state preserved in memory:`,e),n=!1}return n}var Z=class e{static getAll(){return Y()}static getById(e){return Y().find(t=>t.id===e)||null}static save(e){let t=Y(),n=`quiz_${Date.now()}_${Math.random().toString(36).substring(2,7)}`,r=0,i={C:0,B:0,A:0,S:0};e.rounds.forEach(e=>{e.questions.forEach(e=>{r++,i[e.difficulty]=(i[e.difficulty]||0)+1})});let a={id:n,title:e.meta.title.trim()||`Безымянный квиз`,description:e.meta.description?.trim()||``,createdAt:e.meta.created_at||new Date().toISOString(),roundsCount:e.rounds.length,questionsCount:r,difficulties:i,data:e};return t.unshift(a),a.persisted=X(t),a}static exportPack(t){let n=e.getById(t);return n?JSON.stringify(n.data,null,2):null}static importPack(t){let r=G(n(t));if(!r.valid||!r.quiz)throw Error(`Ошибка валидации пакета: ${r.errors.join(`; `)}`);return e.save(r.quiz)}static delete(e){let t=Y(),n=t.filter(t=>t.id!==e);return n.length!==t.length&&(X(n),!0)}static clear(){try{typeof window<`u`&&window.localStorage&&localStorage.setItem(K,JSON.stringify([]))}catch{}q[K]=JSON.stringify([])}},le=class{container;callbacks;constructor(e,t){this.container=e,this.callbacks=t}render(){let e=Z.getAll();this.container.innerHTML=`
      <div class="card" style="max-width: 680px; width: 100%; max-height: 90vh; overflow-y: auto;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.25rem;">
          <div>
            <h2 class="title" style="font-size: 1.5rem; margin: 0;">Библиотека квизов</h2>
            <p class="subtitle" style="font-size: 0.85rem; margin: 0.2rem 0 0 0;">Выберите квиз для комнаты или создайте свой</p>
          </div>
          <button id="lib-close-btn" class="btn btn-secondary" style="width: auto; padding: 0.35rem 0.75rem; font-size: 0.85rem;">
            ✕
          </button>
        </div>

        <div style="margin-bottom: 1.5rem; display: flex; gap: 0.75rem; flex-wrap: wrap;">
          <button id="lib-open-wizard-btn" class="btn btn-primary" style="flex: 1; padding: 0.85rem; font-size: 1rem; font-weight: 700;">
            ✨ Создать новый квиз (Мастер с нейросетью)
          </button>
          <button id="lib-import-json-btn" class="btn btn-secondary" style="width: auto; padding: 0.85rem 1.2rem; font-size: 0.95rem; font-weight: 600;">
            📥 Импорт JSON
          </button>
          <input type="file" id="lib-file-input" accept=".json,application/json" style="display: none;" />
        </div>

        <div style="border-top: 1px solid var(--border-color); padding-top: 1rem;">
          <div style="font-size: 0.85rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase; margin-bottom: 0.75rem;">
            Доступные наборы испытаний:
          </div>

          <div style="display: flex; flex-direction: column; gap: 0.75rem;">
            <!-- Встроенный квиз -->
            <div style="background: rgba(30, 41, 59, 0.9); border: 2px solid var(--accent-gold); border-radius: 12px; padding: 1rem; display: flex; justify-content: space-between; align-items: center; gap: 1rem;">
              <div>
                <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.3rem;">
                  <span style="font-size: 1.3rem;">🏰</span>
                  <span style="font-weight: 800; font-size: 1.05rem; color: #ffffff;">${a.title} (Встроенный квиз)</span>
                  <span style="font-size: 0.75rem; background: var(--accent-gold); color: #000; font-weight: 800; padding: 0.15rem 0.4rem; border-radius: 4px;">${a.label}</span>
                </div>
                <p style="font-size: 0.85rem; color: #94a3b8; margin: 0;">
                  ${a.description}
                </p>
              </div>
              <button id="lib-select-sample-btn" class="btn btn-success" style="width: auto; padding: 0.6rem 1.2rem; font-size: 0.9rem; flex-shrink: 0;">
                Выбрать
              </button>
            </div>

            <!-- Пользовательские сохраненные квизы -->
            ${e.length===0?`
                <div style="text-align: center; padding: 2rem 1rem; color: var(--text-muted); font-size: 0.9rem; background: rgba(15, 23, 42, 0.6); border-radius: 8px; border: 1px dashed var(--border-color);">
                  У вас пока нет созданных квизов. Нажмите кнопку выше, чтобы сгенерировать уникальный квиз под вашу компанию!
                </div>
              `:e.map(e=>`
                <div style="background: var(--bg-card); border: 1px solid var(--border-color); border-radius: 12px; padding: 1rem; display: flex; justify-content: space-between; align-items: center; gap: 1rem;">
                  <div style="flex: 1;">
                    <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.3rem;">
                      <span style="font-weight: 800; font-size: 1.05rem; color: #ffffff;">${R(e.title)}</span>
                      <span style="font-size: 0.75rem; color: var(--text-muted); background: rgba(255,255,255,0.08); padding: 0.15rem 0.4rem; border-radius: 4px;">
                        ${e.roundsCount} раунд(ов) • ${e.questionsCount} вопр.
                      </span>
                    </div>
                    <p style="font-size: 0.85rem; color: #94a3b8; margin: 0 0 0.3rem 0;">
                      ${R(e.description||`Пользовательский квиз`)}
                    </p>
                    <div style="font-size: 0.75rem; color: #64748b;">
                      Создан: ${new Date(e.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                  <div style="display: flex; gap: 0.5rem; flex-shrink: 0;">
                    <button class="lib-select-custom-btn btn btn-primary" data-id="${e.id}" style="width: auto; padding: 0.5rem 1rem; font-size: 0.85rem;">
                      Выбрать
                    </button>
                    <button class="lib-export-custom-btn btn btn-secondary" data-id="${e.id}" style="width: auto; padding: 0.5rem 0.8rem; font-size: 0.85rem;" title="Экспортировать JSON">
                      💾 Экспорт
                    </button>
                    <button class="lib-delete-custom-btn btn btn-danger" data-id="${e.id}" style="width: auto; padding: 0.5rem 0.7rem; font-size: 0.85rem;" title="Удалить квиз">
                      🗑️
                    </button>
                  </div>
                </div>
              `).join(``)}
          </div>
        </div>
      </div>
    `,this.container.querySelector(`#lib-close-btn`)?.addEventListener(`click`,()=>this.callbacks.onClose()),this.container.querySelector(`#lib-open-wizard-btn`)?.addEventListener(`click`,()=>this.callbacks.onOpenWizard());let t=this.container.querySelector(`#lib-file-input`);this.container.querySelector(`#lib-import-json-btn`)?.addEventListener(`click`,()=>{t?.click()}),t?.addEventListener(`change`,()=>{let e=t.files?.[0];if(!e)return;let n=new FileReader;n.onload=e=>{try{let t=String(e.target?.result||``),n=Z.importPack(t);alert(`Пакет «${n.title}» успешно импортирован в библиотеку!`),this.render()}catch(e){alert(`Ошибка импорта квиза: ${e instanceof Error?e.message:String(e)}`)}},n.readAsText(e)}),this.container.querySelector(`#lib-select-sample-btn`)?.addEventListener(`click`,()=>{this.callbacks.onSelectQuiz(a.questions,a.title)}),this.container.querySelectorAll(`.lib-export-custom-btn`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.getAttribute(`data-id`);if(t){let e=Z.exportPack(t);if(e){let n=new Blob([e],{type:`application/json`}),r=URL.createObjectURL(n),i=document.createElement(`a`);i.href=r,i.download=`quiz_${t}.json`,i.click(),URL.revokeObjectURL(r)}}})}),this.container.querySelectorAll(`.lib-select-custom-btn`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.getAttribute(`data-id`);if(t){let e=Z.getById(t);if(e){let t=r(e.data);this.callbacks.onSelectQuiz(t,e.title)}}})}),this.container.querySelectorAll(`.lib-delete-custom-btn`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.getAttribute(`data-id`);t&&confirm(`Удалить этот квиз из библиотеки?`)&&(Z.delete(t),this.render())})})}};function ue(e){let t=e.roundsCount*e.questionsPerRound,n=`Смешанное распределение: большинство вопросов с выбором из 4 вариантов (choice), 1-2 вопроса в раунде — с открытым текстовым ответом (text).`;e.questionDistribution===`all_choice`?n=`Все вопросы должны быть строго с выбором из 4 вариантов ответа (answer.mode: "choice").`:(e.questionDistribution===`mixed_with_media`||e.allowMediaQuestions)&&(n=`Разнообразное распределение: вопросы с 4 вариантами (choice), текстовые вопросы (text), а также медиа-вопросы (type: "image", "audio" или "video"). Для каждого медиа-вопроса обязательно укажи прямой рабочий URL и текстовый fallback_prompt!`);let r=e.playerNames?.trim()?`- Имена участников компании: ${e.playerNames.trim()} (используй исключительно для колорита и приветствия ведущего в intro, НО НЕ для вопросов о них!)`:``;return`Ты — Главный Архимаг и составитель интеллектуальных испытаний для браузерной party-игры «Подземелья вопросов».
Твоя задача — составить первоклассный, увлекательный, сбалансированный квиз на ${e.roundsCount} раунд(ов) по ${e.questionsPerRound} вопрос(ов) в каждом (всего ${t} вопросов).

==================================================
ВХОДНЫЕ ДАННЫЕ О КОМПАНИИ И НАСТРОЙКИ:
==================================================
${r?r+`
`:``}- Интересы участников: ${e.playerInterests.trim()||`Общая эрудиция, поп-культура, приключения, кино, игры, музыка, наука, история`}
- Темы-табу (СТРОГО И КАТЕГОРИЧЕСКИ ИЗБЕГАТЬ!): ${e.tabooTopics?.trim()||`Политика, реальные трагедии, насилие, религия, чернуха`}
- Предпочтительная сложность: ${e.difficultyPreference||`balanced (сбалансированная: C — разминка, B — средний, A — сложный, S — босс)`}
- Распределение типов вопросов: ${n}
${e.customNotes?`- Дополнительные пожелания ведущего: ${e.customNotes}`:``}

==================================================
КРИТИЧЕСКИ ВАЖНЫЕ ПРАВИЛА И СТАНДАРТЫ КАЧЕСТВА:
==================================================
1. ВАЖНОЕ ПРАВИЛО: Используй инструмент поиска для составления медиа-вопросов.
   - Если вопрос содержит медиа (type: 'image', 'audio', 'video'), найди РЕАЛЬНЫЕ, ПРЯМЫЕ, РАБОТАЮЩИЕ ссылки через веб-поиск (например, Wikimedia Commons [upload.wikimedia.org], открытые архивы, прямые ссылки на CDN картинок [.jpg, .png, .webp], аудио [.mp3, .ogg] или видео [.mp4, .webm]).
   - Ссылка в поле url должна быть прямой ссылкой на медиа-файл, а не на страницу поисковика или страницу с капчей.
   - КАТЕГОРИЧЕСКИ ЗАПРЕЩЕНО выдумывать (галлюцинировать) несуществующие ссылки. Если не удалось найти проверенную прямую ссылку, оставь "url": "", но ОБЯЗАТЕЛЬНО заполни качественный fallback_prompt.
   - Для КАЖДОГО медиа-вопроса поле fallback_prompt ОБЯЗАТЕЛЬНО! Это самодостаточный текстовый вопрос, который ведущий сможет включить в один клик, если у кого-то из игроков не загрузится медиа.

2. СТРОГОЕ ТАБУ НА ВОПРОСЫ О ЛИЧНЫХ ПРЕДПОЧТЕНИЯХ:
   - Интересы игроков (${e.playerInterests.trim()||`темы`}) — это исключительно ориентир для ОБЪЕКТИВНЫХ тем (например, история рок-музыки, факты о фильмах Тарантино, астрономия, сюжеты культовых игр).
   - СТРОГО ЗАПРЕЩЕНО задавать вопросы о самих участниках (например: «Кто из игроков любит кофе?», «Какой любимый фильм у Марии?» — такие вопросы абсолютно недопустимы!). Квиз — это интеллектуальная викторина на факты, эрудицию и логику.

3. ДРАМАТУРГИЯ И СЛОЖНОСТЬ:
   - Раунд 1, Вопрос 1 ОБЯЗАТЕЛЬНО должен иметь сложность 'C' (разминочный, бодрый, доступный).
   - Во всем квизе обязательно должен присутствовать хотя бы один вопрос сложности 'C'.
   - Сложность распределяется гармонично: C (разминка, 100 очков) -> B (средний, 150 очков) -> A (сложный, 200 очков) -> S (вопрос-босс Архимага, 300 очков).
   - Атмосфера: для каждого раунда придумай колоритный intro — реплику ведущего перед началом раунда с фэнтезийным юмором.

4. СТРОГИЕ ПРАВИЛА ДЛЯ ВАРИАНТОВ ОТВЕТА (answer.mode: 'choice'):
   - Ровно 4 уникальных варианта ответа в массиве options (без повторов!).
   - Все 4 варианта должны быть правдоподобными (дистракторы не должны быть очевидной бессмыслицей).
   - Поле correct_index — целое число от 0 до 3.

5. СТРОГИЕ ПРАВИЛА ДЛЯ ТЕКСТОВЫХ ОТВЕТОВ (answer.mode: 'text'):
   - correct: канонический правильный ответ.
   - aliases: массив из 3-6 допустимых альтернативных написаний (синонимы, фамилия без имени, транслитерация на латинице/кириллице, частые опечатки), чтобы движок игры и Мини-суд справедливо засчитали ответ игрока.
   - answer_kind: обязательно укажи тип — 'text', 'number' (для чисел) или 'year' (для годов).

6. ОБЯЗАТЕЛЬНЫЕ ПОЯСНЕНИЯ (explanation):
   - К каждому вопросу без исключения напиши интересное, познавательное пояснение или необычный факт («Знаете ли вы, что...»). Ведущий зачитывает его в фазе раскрытия ответа для вау-эффекта.

7. ФОРМАТ ВЫВОДА:
   - Верни ТОЛЬКО валидный JSON по спецификации v1 без вступительного и заключительного текста, без markdown-тегов вне блока JSON.

==================================================
СТРОГАЯ СХЕМА JSON (ВЕРСИЯ 1):
==================================================
{
  "version": 1,
  "meta": {
    "title": "Название квиза (до 150 символов)",
    "description": "Краткое атмосферное описание приключения (до 500 символов)",
    "created_at": "${new Date().toISOString()}"
  },
  "rounds": [
    {
      "title": "Название раунда 1",
      "intro": "Вводная речь ведущего перед раундом (атмосферная подводка для отряда)",
      "questions": [
        {
          "difficulty": "C",
          "category": "Разминка у костра",
          "type": "text",
          "prompt": "Какой монстр в настольных ролевых играх чаще всего притворяется безобидным сундуком с сокровищами?",
          "answer": {
            "mode": "choice",
            "options": ["Мимик", "Гоблин-воришка", "Василиск", "Каменный горгулья"],
            "correct_index": 0
          },
          "explanation": "Мимики способны менять плотность и текстуру тела, идеально маскируясь под мебель, двери и сундуки."
        },
        {
          "difficulty": "B",
          "category": "Галерея древностей",
          "type": "image",
          "prompt": "Взгляните на эту картину. В каком европейском городе находится музей, где хранится оригинал этого шедевра?",
          "media": {
            "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg/405px-Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg"
          },
          "fallback_prompt": "В каком европейском городе находится знаменитый музей Лувр, где хранится шедевр Леонардо да Винчи «Мона Лиза»?",
          "answer": {
            "mode": "choice",
            "options": ["Париж", "Рим", "Флоренция", "Мадрид"],
            "correct_index": 0
          },
          "explanation": "Шедевр Леонардо да Винчи выставлен в парижском Лувре с конца XVIII века."
        },
        {
          "difficulty": "A",
          "category": "Летописи Средиземья",
          "type": "text",
          "prompt": "Назовите имя преданного спутника Фродо Бэггинса, который нес с собой эльфийскую соль и сковороду до самой Роковой Горы.",
          "answer": {
            "mode": "text",
            "correct": "Сэмвайз Гэмджи",
            "aliases": ["Сэм", "Сэмуайз Гэмджи", "Сэм Гэмджи", "Samwise Gamgee", "Sam"],
            "answer_kind": "text"
          },
          "explanation": "Сэмвайз Гэмджи был не только садовником, но и единственным хранителем кольца, отдавшим его добровольно."
        }
      ]
    }
  ]
}

Составь великолепный квиз прямо сейчас!`}function de(e,t){return`В сгенерированном JSON квиза обнаружены следующие ошибки валидации:
${t.map((e,t)=>`${t+1}. ${e}`).join(`
`)}

ПОЖАЛУЙСТА, ИСПРАВЬ ТОЛЬКО ЭТИ ОШИБКИ, сохранив остальное содержание, вопросы и структуру квиза.
Верни ПОЛНЫЙ валидный JSON по спецификации v1 (с полем "version": 1) без постороннего текста.

Исходный текст с ошибками:
${e}`}async function Q(e){if(typeof navigator<`u`&&navigator.clipboard&&typeof navigator.clipboard.writeText==`function`)try{return await navigator.clipboard.writeText(e),!0}catch{}if(typeof document<`u`)try{let t=document.createElement(`textarea`);t.value=e,t.style.position=`fixed`,t.style.left=`-9999px`,t.style.top=`-9999px`,t.setAttribute(`readonly`,``),document.body.appendChild(t),t.focus(),t.select();let n=document.execCommand(`copy`);return document.body.removeChild(t),n}catch{return!1}return!1}function fe(e){return`
    <div class="card" style="max-width: 680px; width: 100%; max-height: 90vh; overflow-y: auto;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.25rem;">
        <div>
          <span style="font-size: 0.8rem; font-weight: 800; color: var(--accent-gold); text-transform: uppercase;">
            Шаг 1 из 4
          </span>
          <h2 class="title" style="font-size: 1.4rem; margin: 0.2rem 0 0 0;">Параметры викторины (для компании или соло)</h2>
        </div>
        <button id="wiz-close-btn" class="btn btn-secondary" style="width: auto; padding: 0.35rem 0.75rem; font-size: 0.85rem;">
          ✕ Закрыть
        </button>
      </div>

      <div style="display: flex; flex-direction: column; gap: 1rem;">
        <div>
          <label style="display: block; font-weight: 700; font-size: 0.9rem; margin-bottom: 0.35rem;">
            👥 Имя игрока или участников (опционально, для атмосферы ведущего):
          </label>
          <input id="param-names" class="input" type="text" value="${e.playerNames||``}" placeholder="Например: Артур, Алиса, Дмитрий, Екатерина" />
          <p style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.25rem;">
            Нейросеть НЕ будет задавать личных вопросов о них, а использует имена лишь для приветствия.
          </p>
        </div>

        <div>
          <label style="display: block; font-weight: 700; font-size: 0.9rem; margin-bottom: 0.35rem;">
            🎯 Интересы (строго ориентир для тем вопросов):
          </label>
          <textarea id="param-interests" class="input" style="height: 65px; resize: vertical; font-size: 0.9rem;">${e.playerInterests}</textarea>
          <p style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.25rem;">
            Укажите любимые темы: фильмы, игры, жанры музыки, эпохи, наука. Нейросеть составит вопросы ПО этим темам.
          </p>
        </div>

        <div>
          <label style="display: block; font-weight: 700; font-size: 0.9rem; margin-bottom: 0.35rem;">
            ⛔ Темы-табу (строго избегать):
          </label>
          <input id="param-taboo" class="input" type="text" value="${e.tabooTopics||``}" placeholder="Политика, болезни, чернуха" />
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
          <div>
            <label style="display: block; font-weight: 700; font-size: 0.9rem; margin-bottom: 0.35rem;">
              🏰 Количество раундов:
            </label>
            <select id="param-rounds" class="input" style="font-size: 0.95rem;">
              <option value="1" ${e.roundsCount===1?`selected`:``}>1 раунд (экспресс)</option>
              <option value="2" ${e.roundsCount===2?`selected`:``}>2 раунда (стандарт)</option>
              <option value="3" ${e.roundsCount===3?`selected`:``}>3 раунда (большой поход)</option>
              <option value="4" ${e.roundsCount===4?`selected`:``}>4 раунда</option>
            </select>
          </div>

          <div>
            <label style="display: block; font-weight: 700; font-size: 0.9rem; margin-bottom: 0.35rem;">
              ⚔️ Вопросов в раунде:
            </label>
            <select id="param-questions" class="input" style="font-size: 0.95rem;">
              <option value="3" ${e.questionsPerRound===3?`selected`:``}>3 вопроса</option>
              <option value="4" ${e.questionsPerRound===4?`selected`:``}>4 вопроса</option>
              <option value="5" ${e.questionsPerRound===5?`selected`:``}>5 вопросов</option>
              <option value="6" ${e.questionsPerRound===6?`selected`:``}>6 вопросов</option>
            </select>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
          <div>
            <label style="display: block; font-weight: 700; font-size: 0.9rem; margin-bottom: 0.35rem;">
              ⚖️ Предпочтение по сложности:
            </label>
            <select id="param-diff" class="input" style="font-size: 0.95rem;">
              <option value="balanced" ${e.difficultyPreference===`balanced`?`selected`:``}>Сбалансированная (C - разминка, B, A, S)</option>
              <option value="easy" ${e.difficultyPreference===`easy`?`selected`:``}>Для новичков (больше C и B)</option>
              <option value="hard" ${e.difficultyPreference===`hard`?`selected`:``}>Хардкор (больше A и S)</option>
            </select>
          </div>

          <div>
            <label style="display: block; font-weight: 700; font-size: 0.9rem; margin-bottom: 0.35rem;">
              🎲 Распределение типов вопросов:
            </label>
            <select id="param-distribution" class="input" style="font-size: 0.95rem;">
              <option value="mixed" ${e.questionDistribution===`mixed`?`selected`:``}>Смешанный (выбор + открытый текст)</option>
              <option value="all_choice" ${e.questionDistribution===`all_choice`?`selected`:``}>Только с выбором (4 варианта)</option>
              <option value="mixed_with_media" ${e.questionDistribution===`mixed_with_media`?`selected`:``}>Смешанный + медиа (image/audio/video)</option>
            </select>
          </div>
        </div>

        <div>
          <label style="display: block; font-weight: 700; font-size: 0.9rem; margin-bottom: 0.35rem;">
            📝 Дополнительные пожелания (опционально):
          </label>
          <input id="param-notes" class="input" type="text" value="${e.customNotes||``}" placeholder="Например: юмористический стиль, вопросы с подвохом" />
        </div>
      </div>

      <div style="display: flex; justify-content: flex-end; gap: 0.75rem; margin-top: 1.5rem; border-top: 1px solid var(--border-color); padding-top: 1rem;">
        <button id="wiz-step1-next" class="btn btn-primary" style="width: auto; padding: 0.65rem 1.5rem; font-size: 1rem;">
          Сгенерировать промпт ➔
        </button>
      </div>
    </div>
  `}function pe(e){let t=e.querySelector(`#param-names`),n=e.querySelector(`#param-interests`),r=e.querySelector(`#param-taboo`),i=e.querySelector(`#param-rounds`),a=e.querySelector(`#param-questions`),o=e.querySelector(`#param-diff`),s=e.querySelector(`#param-distribution`),c=e.querySelector(`#param-notes`);return{playerNames:t?.value.trim()||``,playerInterests:n?.value||``,tabooTopics:r?.value||``,roundsCount:parseInt(i?.value||`2`,10),questionsPerRound:parseInt(a?.value||`3`,10),difficultyPreference:o?.value||`balanced`,questionDistribution:s?.value||`mixed`,customNotes:c?.value||``}}function $(e){return`
    <div class="card" style="max-width: 720px; width: 100%; max-height: 90vh; overflow-y: auto;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.25rem;">
        <div>
          <span style="font-size: 0.8rem; font-weight: 800; color: var(--accent-gold); text-transform: uppercase;">
            Шаг 2 из 4
          </span>
          <h2 class="title" style="font-size: 1.4rem; margin: 0.2rem 0 0 0;">Промпт для нейросети</h2>
        </div>
        <button id="wiz-close-btn" class="btn btn-secondary" style="width: auto; padding: 0.35rem 0.75rem; font-size: 0.85rem;">
          ✕
        </button>
      </div>

      <p style="font-size: 0.9rem; color: #cbd5e1; margin-bottom: 0.75rem;">
        Скопируйте промпт ниже, отправьте его в <strong>ChatGPT</strong> или <strong>DeepSeek</strong>, затем скопируйте ответ нейросети и перейдите к Шагу 3.
      </p>

      <div style="display: flex; gap: 0.75rem; margin-bottom: 0.75rem;">
        <button id="wiz-copy-prompt-btn" class="btn btn-primary" style="flex: 1; padding: 0.7rem;">
          📋 Скопировать промпт
        </button>
        <a href="https://chatgpt.com" target="_blank" rel="noopener noreferrer" class="btn btn-secondary" style="flex: 1; text-align: center; text-decoration: none; padding: 0.7rem; font-size: 0.9rem;">
          🤖 Открыть ChatGPT ↗
        </a>
        <a href="https://chat.deepseek.com" target="_blank" rel="noopener noreferrer" class="btn btn-secondary" style="flex: 1; text-align: center; text-decoration: none; padding: 0.7rem; font-size: 0.9rem;">
          ⚡ Открыть DeepSeek ↗
        </a>
      </div>

      <textarea id="wiz-prompt-text" class="input" style="height: 240px; font-family: monospace; font-size: 0.85rem; line-height: 1.4; resize: vertical;" readonly>${e}</textarea>

      <div style="display: flex; justify-content: space-between; margin-top: 1.5rem; border-top: 1px solid var(--border-color); padding-top: 1rem;">
        <button id="wiz-step2-back" class="btn btn-secondary" style="width: auto; padding: 0.65rem 1.25rem;">
          ⬅ Назад
        </button>
        <button id="wiz-step2-next" class="btn btn-success" style="width: auto; padding: 0.65rem 1.5rem;">
          Далее: Вставить ответ LLM ➔
        </button>
      </div>
    </div>
  `}function me(e,t,n,r){let i=t.length>0,a=n.length>0,o=r!==null&&!i;return`
    <div class="card" style="max-width: 720px; width: 100%; max-height: 90vh; overflow-y: auto;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.25rem;">
        <div>
          <span style="font-size: 0.8rem; font-weight: 800; color: var(--accent-gold); text-transform: uppercase;">
            Шаг 3 из 4
          </span>
          <h2 class="title" style="font-size: 1.4rem; margin: 0.2rem 0 0 0;">Импорт и валидация JSON</h2>
        </div>
        <button id="wiz-close-btn" class="btn btn-secondary" style="width: auto; padding: 0.35rem 0.75rem; font-size: 0.85rem;">
          ✕
        </button>
      </div>

      <p style="font-size: 0.9rem; color: #cbd5e1; margin-bottom: 0.75rem;">
        Вставьте сюда весь ответ нейросети (парсер сам извлечет JSON, даже если вокруг есть пояснительный текст):
      </p>

      <textarea id="wiz-import-input" class="input" style="height: 180px; font-family: monospace; font-size: 0.85rem; line-height: 1.4; resize: vertical;" placeholder="Вставьте ответ нейросети с JSON...">${e}</textarea>

      <div style="margin: 0.75rem 0;">
        <button id="wiz-validate-btn" class="btn btn-primary" style="padding: 0.7rem 1.5rem; font-size: 1rem;">
          🔍 Проверить и распознать квиз
        </button>
      </div>

      ${i?`
          <div class="alert-box" style="background: rgba(239, 68, 68, 0.15); border: 2px solid var(--danger); color: #f8fafc; margin-top: 1rem;">
            <div style="font-weight: 800; color: var(--danger); font-size: 1rem; margin-bottom: 0.5rem;">
              ❌ Обнаружены блокирующие ошибки (${t.length}):
            </div>
            <ul style="padding-left: 1.25rem; font-size: 0.85rem; line-height: 1.5; color: #fca5a5;">
              ${t.map(e=>`<li>${e}</li>`).join(``)}
            </ul>
            <div style="margin-top: 0.75rem;">
              <button id="wiz-copy-errors-btn" class="btn btn-secondary" style="font-size: 0.85rem; padding: 0.5rem 1rem;">
                📋 Скопировать ошибки для чата
              </button>
            </div>
          </div>
        `:``}

      ${a?`
          <div class="alert-box" style="background: rgba(245, 158, 11, 0.15); border: 1px solid var(--accent-gold); color: #f8fafc; margin-top: 1rem;">
            <div style="font-weight: 800; color: var(--accent-gold); font-size: 0.95rem; margin-bottom: 0.35rem;">
              ⚠️ Предупреждения (${n.length}):
            </div>
            <ul style="padding-left: 1.25rem; font-size: 0.85rem; line-height: 1.4; color: #fde68a;">
              ${n.map(e=>`<li>${e}</li>`).join(``)}
            </ul>
          </div>
        `:``}

      ${o?`
          <div class="alert-box" style="background: rgba(16, 185, 129, 0.15); border: 2px solid var(--success); color: #f8fafc; margin-top: 1rem; text-align: center;">
            <div style="font-weight: 800; color: var(--success); font-size: 1.1rem; margin-bottom: 0.25rem;">
              ✓ Квиз успешно проверен и готов!
            </div>
            <p style="font-size: 0.9rem; color: #cbd5e1;">
              «${R(r?.meta.title)}» (${r?.rounds.length} раунд(ов))
            </p>
          </div>
        `:``}

      <div style="display: flex; justify-content: space-between; margin-top: 1.5rem; border-top: 1px solid var(--border-color); padding-top: 1rem;">
        <button id="wiz-step3-back" class="btn btn-secondary" style="width: auto; padding: 0.65rem 1.25rem;">
          ⬅ Назад
        </button>
        <button id="wiz-step3-next" class="btn btn-success" ${o?``:`disabled`} style="width: auto; padding: 0.65rem 1.5rem;">
          Запечатать и сохранить ➔
        </button>
      </div>
    </div>
  `}function he(e,t,n){return`
    <div class="card" style="max-width: 650px; width: 100%; text-align: center; border: 2px solid var(--accent-gold);">
      <div style="font-size: 3.5rem; margin-bottom: 0.5rem;">🔒</div>
      <div style="font-weight: 800; font-size: 0.85rem; color: var(--accent-gold); text-transform: uppercase; margin-bottom: 0.35rem;">
        Квиз успешно запечатан!
      </div>
      <h1 class="title" style="font-size: 1.6rem; color: var(--text-main); margin-bottom: 0.5rem;">
        «${R(e.meta.title)}»
      </h1>
      <p class="subtitle" style="font-size: 0.95rem; margin-bottom: 1.25rem;">
        ${R(e.meta.description||`Приключение ждет отважных героев подземелья.`)}
      </p>

      <div class="alert-box" style="background: rgba(30, 41, 59, 0.8); border: 1px solid var(--border-color); text-align: left; margin-bottom: 1.5rem;">
        <div style="font-weight: 700; color: #cbd5e1; font-size: 0.9rem; margin-bottom: 0.5rem;">
          📊 Сводка квиза:
        </div>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; font-size: 0.85rem; color: #94a3b8;">
          <div>Раундов: <strong style="color: #ffffff;">${e.rounds.length}</strong></div>
          <div>Всего вопросов: <strong style="color: #ffffff;">${t}</strong></div>
          <div>Разминка (C): <strong style="color: #10b981;">${n.C||0}</strong></div>
          <div>Сложность B: <strong style="color: #3b82f6;">${n.B||0}</strong></div>
          <div>Сложность A: <strong style="color: #a855f7;">${n.A||0}</strong></div>
          <div>Архимаг (S): <strong style="color: #f59e0b;">${n.S||0}</strong></div>
        </div>
      </div>

      <div style="background: rgba(16, 185, 129, 0.15); border: 1px solid var(--success); border-radius: 8px; padding: 0.75rem; margin-bottom: 1.5rem; font-size: 0.85rem; color: #d1fae5; line-height: 1.4;">
        🛡️ <strong>Защита от спойлеров:</strong> Тексты вопросов и правильные ответы скрыты от ваших глаз, чтобы ведущий мог играть и удивляться вместе со всеми!
      </div>

      <div style="display: flex; flex-direction: column; gap: 0.75rem;">
        <button id="wiz-play-now-btn" class="btn btn-primary" style="padding: 1rem; font-size: 1.15rem; font-weight: 800;">
          🚀 Начать игру с этим квизом
        </button>
        <button id="wiz-save-library-btn" class="btn btn-secondary" style="padding: 0.75rem; font-size: 0.95rem;">
          💾 Сохранить в библиотеку квизов
        </button>
      </div>
    </div>
  `}var ge=class{container;callbacks;currentStep=1;params={playerNames:``,playerInterests:`Рок-музыка, видеоигры, история древнего мира, кино и сериалы`,tabooTopics:`Политика, религия, насилие`,roundsCount:2,questionsPerRound:3,difficultyPreference:`balanced`,questionDistribution:`mixed`,allowMediaQuestions:!1,customNotes:``};generatedPrompt=``;rawImportText=``;validatedQuiz=null;validationErrors=[];validationWarnings=[];savedQuizId=null;constructor(e,t){this.container=e,this.callbacks=t}render(){switch(this.currentStep){case 1:this.renderStep1();break;case 2:this.renderStep2();break;case 3:this.renderStep3();break;case 4:this.renderStep4()}}renderStep1(){this.container.innerHTML=fe(this.params),this.container.querySelector(`#wiz-close-btn`)?.addEventListener(`click`,()=>this.callbacks.onClose()),this.container.querySelector(`#wiz-step1-next`)?.addEventListener(`click`,()=>{this.params=pe(this.container),this.generatedPrompt=ue(this.params),this.currentStep=2,this.render()})}renderStep2(){this.container.innerHTML=$(this.generatedPrompt),this.container.querySelector(`#wiz-close-btn`)?.addEventListener(`click`,()=>this.callbacks.onClose()),this.container.querySelector(`#wiz-step2-back`)?.addEventListener(`click`,()=>{this.currentStep=1,this.render()}),this.container.querySelector(`#wiz-step2-next`)?.addEventListener(`click`,()=>{this.currentStep=3,this.render()});let e=this.container.querySelector(`#wiz-copy-prompt-btn`);e?.addEventListener(`click`,async()=>{let t=await Q(this.generatedPrompt);e&&t&&(e.innerText=`✓ Промпт скопирован!`,setTimeout(()=>{e&&(e.innerText=`📋 Скопировать промпт`)},2e3))})}renderStep3(){this.container.innerHTML=me(this.rawImportText,this.validationErrors,this.validationWarnings,this.validatedQuiz),this.container.querySelector(`#wiz-close-btn`)?.addEventListener(`click`,()=>this.callbacks.onClose()),this.container.querySelector(`#wiz-step3-back`)?.addEventListener(`click`,()=>{this.currentStep=2,this.render()});let e=this.container.querySelector(`#wiz-import-input`);e?.addEventListener(`input`,()=>{this.rawImportText=e.value}),this.container.querySelector(`#wiz-validate-btn`)?.addEventListener(`click`,()=>{let t=e?.value.trim()||``;this.rawImportText=t,this.runValidation(t)}),this.container.querySelector(`#wiz-copy-errors-btn`)?.addEventListener(`click`,async()=>{let e=await Q(de(this.rawImportText,this.validationErrors)),t=this.container.querySelector(`#wiz-copy-errors-btn`);t&&e&&(t.innerText=`✓ Промпт исправления скопирован!`,setTimeout(()=>{t&&(t.innerText=`📋 Скопировать ошибки для чата`)},2500))}),this.container.querySelector(`#wiz-step3-next`)?.addEventListener(`click`,()=>{this.validatedQuiz&&(this.currentStep=4,this.render())})}runValidation(e){this.validationErrors=[],this.validationWarnings=[],this.validatedQuiz=null;try{let t=G(n(e));this.validationErrors=t.errors,this.validationWarnings=t.warnings,t.valid&&t.quiz&&(this.validatedQuiz=t.quiz)}catch(e){this.validationErrors=[`Ошибка распознавания: ${e instanceof Error?e.message:String(e)}`]}this.render()}renderStep4(){if(!this.validatedQuiz){this.currentStep=3,this.render();return}let e=this.validatedQuiz,t=0,n={C:0,B:0,A:0,S:0};e.rounds.forEach(e=>{e.questions.forEach(e=>{t++,n[e.difficulty]=(n[e.difficulty]||0)+1})}),this.container.innerHTML=he(e,t,n),this.container.querySelector(`#wiz-play-now-btn`)?.addEventListener(`click`,()=>{let t=this.savedQuizId?Z.getById(this.savedQuizId):null;t||(t=Z.save(e),this.savedQuizId=t.id);let n=r(e);this.callbacks.onQuizSelected(n,t.title)}),this.container.querySelector(`#wiz-save-library-btn`)?.addEventListener(`click`,()=>{let t=this.savedQuizId?Z.getById(this.savedQuizId):null;t||(t=Z.save(e),this.savedQuizId=t.id),t.persisted===!1?typeof window<`u`&&window.alert&&window.alert(`Внимание: квиз «${e.meta.title}» сохранен только в текущей сессии (хранилище браузера недоступно или переполнено). Для надежности экспортируйте его в JSON!`):typeof window<`u`&&window.alert&&window.alert(`Квиз «${e.meta.title}» успешно сохранен в библиотеку!`),this.callbacks.onClose()})}};function _e(e){if(!e.duration||isNaN(e.duration)||!e.buffered||!e.buffered.length)return{bufferAheadSec:0,fraction:0,isBufferSufficient:!1};let t=e.currentTime||0,n=0;for(let r=0;r<e.buffered.length;r++){let i=e.buffered.start(r),a=e.buffered.end(r);t>=i-.3&&t<=a&&(n=Math.max(n,a-t))}let r=Math.max(.1,e.duration-t),i=Math.min(1,n/r),a=n>=8||i>=.5||n>=r-.5;return{bufferAheadSec:n,fraction:i,isBufferSufficient:a}}var ve=class{images;mountContainer=null;rootElement;currentQuestionId=null;currentMediaType=null;currentUrl=null;activeElement=null;abortController=null;_isDataReady=!1;_isPlaying=!1;_isAutoplayBlocked=!1;_hasError=!1;_readyConfirmed=!1;onReadyCallback;onErrorCallback;constructor(e){this.images=e,this.rootElement=document.createElement(`div`),this.rootElement.className=`host-media-viewport`}get isDataReady(){return this._isDataReady}get isPlaying(){return this._isPlaying}get isAutoplayBlocked(){return this._isAutoplayBlocked}get hasError(){return this._hasError}get questionId(){return this.currentQuestionId}get mediaType(){return this.currentMediaType}get container(){return this.mountContainer}get mediaElement(){return this.activeElement}mount(e){this.mountContainer=e,e.appendChild(this.rootElement)}loadMedia(e){let{questionId:t,mediaType:n,url:r,fallbackPrompt:i,onReady:a,onError:o,onOpenZoom:s}=e;this.cleanupActiveMedia(),this.currentQuestionId=t,this.currentMediaType=n,this.currentUrl=r,this.onReadyCallback=a,this.onErrorCallback=o,this.abortController=new AbortController;let c=this.abortController.signal;this.rootElement.innerHTML=``,r?n===`image`?this.setupImage(t,r,c,s):n===`audio`?this.setupAudio(t,r,c):n===`video`&&this.setupVideo(t,r,c):(this.renderNoUrlStub(n,i),this.triggerError(t))}setupImage(e,t,n,r){let i=document.createElement(`div`);i.className=`media-image-wrapper`,i.style.position=`relative`,i.style.width=`100%`,i.style.height=`100%`,i.style.display=`flex`,i.style.alignItems=`center`,i.style.justifyContent=`center`;let a=this.images?.get(t),o=a||document.createElement(`img`);o.id=`media-img-element`,a||(o.src=t),o.style.maxWidth=`100%`,o.style.maxHeight=`100%`,o.style.objectFit=`contain`,o.style.borderRadius=`8px`,o.style.cursor=`zoom-in`,this.activeElement=o;let s=document.createElement(`button`);s.className=`media-zoom-overlay-btn`,s.innerHTML=`🔍 Увеличить`,s.style.position=`absolute`,s.style.top=`12px`,s.style.right=`12px`,s.style.padding=`6px 12px`,s.style.background=`rgba(0, 0, 0, 0.7)`,s.style.color=`#fff`,s.style.border=`1px solid rgba(255, 255, 255, 0.4)`,s.style.borderRadius=`6px`,s.style.cursor=`pointer`;let c=e=>{e?.stopPropagation?.(),r&&this.currentUrl&&r(this.currentUrl)};o.addEventListener(`click`,c,{signal:n}),s.addEventListener(`click`,c,{signal:n}),o.addEventListener(`load`,()=>{this.currentQuestionId===e&&(this._isDataReady=!0,this.triggerReady(e))},{signal:n}),o.addEventListener(`error`,()=>{this.currentQuestionId===e&&(this.renderErrorStub(`image`,`Не удалось загрузить изображение`),this.triggerError(e))},{signal:n}),i.appendChild(o),i.appendChild(s),this.rootElement.appendChild(i),o.complete&&o.naturalWidth>0&&(this._isDataReady=!0,this.triggerReady(e))}setupAudio(e,t,n){let r=document.createElement(`div`);r.className=`media-audio-wrapper`,r.style.display=`flex`,r.style.flexDirection=`column`,r.style.alignItems=`center`,r.style.justifyContent=`center`,r.style.height=`100%`,r.style.gap=`16px`;let i=document.createElement(`div`);i.style.fontSize=`4.5rem`,i.textContent=`🎵`;let a=document.createElement(`audio`);a.id=`media-audio-element`,a.src=t,a.controls=!0,a.style.width=`80%`,a.style.maxWidth=`460px`,this.activeElement=a,a.addEventListener(`ratechange`,()=>{a.playbackRate!==1&&(a.playbackRate=1)},{signal:n});let o=()=>{if(this.currentQuestionId!==e||this._readyConfirmed)return;this._isDataReady=!0;let t=a.play();t===void 0?this.triggerReady(e):t.then(()=>{this.currentQuestionId===e&&(this._isPlaying=!0,this._isAutoplayBlocked=!1,this.triggerReady(e))}).catch(()=>{this.currentQuestionId===e&&(this._isAutoplayBlocked=!0,this._isPlaying=!1,this.renderAutoplayRecoveryPrompt(`audio`,()=>{a.play().then(()=>{this._isPlaying=!0,this._isAutoplayBlocked=!1,this.removeAutoplayPrompt(),this.triggerReady(e)}).catch(()=>{})}))})};a.addEventListener(`canplaythrough`,o,{signal:n}),a.addEventListener(`loadeddata`,o,{signal:n}),a.addEventListener(`error`,()=>{this.currentQuestionId===e&&(this.renderErrorStub(`audio`,`Не удалось загрузить аудиозапись`),this.triggerError(e))},{signal:n}),r.appendChild(i),r.appendChild(a),this.rootElement.appendChild(r)}setupVideo(e,t,n){let r=document.createElement(`div`);r.className=`media-video-wrapper`,r.style.position=`relative`,r.style.width=`100%`,r.style.height=`100%`,r.style.display=`flex`,r.style.alignItems=`center`,r.style.justifyContent=`center`;let i=document.createElement(`video`);i.id=`media-video-element`,i.src=t,i.controls=!0,i.playsInline=!0,i.style.maxWidth=`100%`,i.style.maxHeight=`100%`,i.style.borderRadius=`8px`,this.activeElement=i,i.addEventListener(`ratechange`,()=>{i.playbackRate!==1&&(i.playbackRate=1)},{signal:n});let a=()=>{if(this.currentQuestionId!==e||this._readyConfirmed)return;let t=_e(i),n=this.rootElement.querySelector(`.media-buffer-indicator`);if(n&&(n.textContent=`⏳ Буферизация: ${Math.round(t.fraction*100)}% / 50%`),t.isBufferSufficient||i.readyState>=3){this._isDataReady=!0;let t=i.play();t===void 0?this.triggerReady(e):t.then(()=>{this.currentQuestionId===e&&(this._isPlaying=!0,this._isAutoplayBlocked=!1,this.triggerReady(e))}).catch(()=>{this.currentQuestionId===e&&(this._isAutoplayBlocked=!0,this._isPlaying=!1,this.renderAutoplayRecoveryPrompt(`video`,()=>{i.play().then(()=>{this._isPlaying=!0,this._isAutoplayBlocked=!1,this.removeAutoplayPrompt(),this.triggerReady(e)}).catch(()=>{})}))})}};i.addEventListener(`progress`,a,{signal:n}),i.addEventListener(`canplaythrough`,a,{signal:n}),i.addEventListener(`error`,()=>{this.currentQuestionId===e&&(this.renderErrorStub(`video`,`Не удалось загрузить видеофрагмент`),this.triggerError(e))},{signal:n});let o=document.createElement(`div`);o.className=`media-buffer-indicator`,o.style.position=`absolute`,o.style.bottom=`12px`,o.style.left=`12px`,o.style.background=`rgba(0,0,0,0.7)`,o.style.color=`#38bdf8`,o.style.padding=`4px 8px`,o.style.borderRadius=`4px`,o.style.fontSize=`0.85rem`,o.style.display=`none`,r.appendChild(i),r.appendChild(o),this.rootElement.appendChild(r)}handlePause(e){if(!this.activeElement||typeof this.activeElement.play!=`function`)return;let t=this.activeElement;e?t.paused||(t.pause(),this._isPlaying=!1):this._isDataReady&&!this._isAutoplayBlocked&&t.paused&&t.play().then(()=>{this._isPlaying=!0}).catch(()=>{})}triggerReady(e){this._readyConfirmed||(this._readyConfirmed=!0,this.onReadyCallback?.(e))}triggerError(e){this._hasError||(this._hasError=!0,this.onErrorCallback?.(e))}renderAutoplayRecoveryPrompt(e,t){this.removeAutoplayPrompt();let n=document.createElement(`div`);n.className=`media-autoplay-recovery-overlay`,n.style.position=`absolute`,n.style.inset=`0`,n.style.background=`rgba(15, 23, 42, 0.85)`,n.style.display=`flex`,n.style.flexDirection=`column`,n.style.alignItems=`center`,n.style.justifyContent=`center`,n.style.zIndex=`20`,n.style.padding=`1.5rem`,n.style.textAlign=`center`;let r=document.createElement(`div`);r.style.fontSize=`1.1rem`,r.style.color=`#facc15`,r.style.fontWeight=`bold`,r.style.marginBottom=`0.75rem`,r.textContent=`▶ Браузер заблокировал автовоспроизведение ${e===`audio`?`звука`:`видео`}`;let i=document.createElement(`button`);i.className=`btn btn-primary`,i.style.padding=`0.75rem 1.5rem`,i.style.fontSize=`1.1rem`,i.style.cursor=`pointer`,i.textContent=`▶ Запустить воспроизведение`,i.addEventListener(`click`,()=>{t()}),n.appendChild(r),n.appendChild(i),this.rootElement.appendChild(n)}removeAutoplayPrompt(){this.rootElement.querySelector(`.media-autoplay-recovery-overlay`)?.remove()}renderErrorStub(e,t){this.rootElement.innerHTML=`
      <div class="media-error-stub" style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; padding: 1.5rem; text-align: center; background: rgba(239, 68, 68, 0.1); border: 2px dashed #ef4444; border-radius: 8px;">
        <div style="font-size: 3rem; margin-bottom: 0.5rem;">⚠️</div>
        <div style="font-weight: bold; color: #f87171; font-size: 1.1rem; margin-bottom: 0.25rem;">Сбой медиа (${e})</div>
        <div style="font-size: 0.9rem; color: #cbd5e1;">${t}</div>
      </div>
    `}renderNoUrlStub(e,t){this.rootElement.innerHTML=`
      <div class="media-no-url-stub" style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; padding: 1.5rem; text-align: center; background: rgba(30, 41, 59, 0.6); border: 2px dashed #475569; border-radius: 8px;">
        <div style="font-size: 3rem; margin-bottom: 0.5rem;">📭</div>
        <div style="font-weight: bold; color: #facc15; font-size: 1.1rem; margin-bottom: 0.25rem;">Медиафайл не указан (${e})</div>
        <div style="font-size: 0.9rem; color: #94a3b8;">${t?`Доступен запасной вопрос: «${t}»`:`Запасной вопрос отсутствует`}</div>
      </div>
    `}cleanupActiveMedia(){if(this.abortController?.abort(),this.abortController=null,this.activeElement){if(typeof this.activeElement.pause==`function`)try{this.activeElement.pause(),this.activeElement?.removeAttribute?.(`src`),this.activeElement.load()}catch{}else this.activeElement!==this.images?.get(this.currentUrl||``)&&this.activeElement?.removeAttribute?.(`src`);this.activeElement=null}this.currentQuestionId=null,this.currentMediaType=null,this.currentUrl=null,this._isDataReady=!1,this._isPlaying=!1,this._isAutoplayBlocked=!1,this._hasError=!1,this._readyConfirmed=!1,this.rootElement.innerHTML=``}destroy(){this.cleanupActiveMedia(),typeof this.rootElement?.remove==`function`&&this.rootElement.remove(),this.mountContainer=null}},ye=class{container;onExit;viewMode=`launch`;images=new e;selectedQuestions=a.questions;currentQuizTitle=a.title+` (Встроенный квиз)`;session=null;mediaComponent=null;beforeUnloadHandler=null;globalKeyDownHandler=null;isDestroyed=!1;textDraft=``;isDraftDirty=!1;chosenOptionId;currentMountedQuestionId=null;currentMountedMediaQuestionId=null;currentMountedPhase=null;constructor(e,t){this.container=e,this.onExit=t,this.globalKeyDownHandler=e=>{e.key===`Escape`&&this.closeZoom()},typeof window<`u`&&window.addEventListener(`keydown`,this.globalKeyDownHandler)}start(){this.renderLaunch()}renderLaunch(){if(this.isDestroyed)return;this.viewMode=`launch`,this.cleanupMedia();let e=new Set,t=new Set,n={C:0,B:0,A:0,S:0};this.selectedQuestions.forEach(r=>{r.roundIndex!==void 0&&e.add(r.roundIndex),r.category&&t.add(r.category),r.difficulty&&(n[r.difficulty]=(n[r.difficulty]||0)+1)});let r=e.size>0?e.size:1,i=Array.from(t).slice(0,4).join(`, `),a=Object.entries(n).filter(([e,t])=>t>0).map(([e,t])=>`[${e}]: ${t}`).join(` • `);this.container.innerHTML=`
      <div class="screen-container">
        <div class="solo-screen-card" style="text-align: center; max-width: 520px;">
          <div style="font-size: 3.5rem; margin-bottom: 0.5rem;">🧙</div>
          <h1 class="title" style="font-size: 1.7rem; margin-bottom: 0.25rem;">Одиночный поход</h1>
          <p class="subtitle" style="margin-bottom: 1.25rem;">Испытание знаний для одного искателя приключений</p>

          <!-- Сводка выбранного квиза (без спойлеров заданий и ответов!) -->
          <div style="background: rgba(15, 23, 42, 0.75); border: 2px solid var(--accent-gold); border-radius: 12px; padding: 1.1rem; text-align: left; margin-bottom: 1.5rem;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
              <span style="font-size: 0.8rem; font-weight: 800; color: var(--accent-gold); text-transform: uppercase;">
                Выбранный квиз
              </span>
              <span style="font-size: 0.75rem; background: rgba(245, 158, 11, 0.2); color: #fde68a; padding: 0.15rem 0.4rem; border-radius: 4px;">
                ${this.selectedQuestions.length} вопр.
              </span>
            </div>
            
            <h3 style="font-size: 1.15rem; font-weight: 800; color: #ffffff; margin: 0 0 0.5rem 0;">
              ${R(this.currentQuizTitle)}
            </h3>

            <div style="display: flex; flex-direction: column; gap: 0.35rem; font-size: 0.85rem; color: #cbd5e1;">
              <div>🏰 Раундов: <strong>${r}</strong> • <span>Вопросов: <strong>${this.selectedQuestions.length}</strong></span></div>
              ${i?`<div>📚 Темы: <em>${R(i)}</em></div>`:``}
              <div>⚖️ Сложность: <strong>${a||`C`}</strong></div>
            </div>

            <div style="margin-top: 0.75rem; padding-top: 0.6rem; border-top: 1px solid rgba(255,255,255,0.1); font-size: 0.75rem; color: #94a3b8; font-style: italic;">
              🔒 Тексты и ответы вопросов надежно запечатаны до начала похода.
            </div>
          </div>

          <!-- Кнопки действий -->
          <div style="display: flex; flex-direction: column; gap: 0.75rem;">
            <button id="solo-start-btn" class="btn btn-primary solo-interactive-btn" style="font-size: 1.15rem; font-weight: 800; box-shadow: 0 0 16px rgba(245, 158, 11, 0.4);">
              ⚔️ В поход!
            </button>

            <button id="solo-select-pack-btn" class="btn btn-secondary solo-interactive-btn" style="font-size: 0.95rem; font-weight: 700;">
              📚 Выбрать другой квиз / Создать свой
            </button>

            <button id="solo-exit-btn" class="btn btn-secondary" style="padding: 0.6rem; font-size: 0.85rem; color: var(--text-muted); border: none; background: transparent;">
              ✕ Вернуться в главное меню
            </button>
          </div>
        </div>

        <!-- Контейнер модальных окон библиотеки и мастера -->
        <div id="solo-modal-overlay" style="display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.85); backdrop-filter: blur(4px); z-index: 2000; align-items: center; justify-content: center; padding: 1rem;"></div>

        <!-- Модальное окно увеличения изображения (Zoom) -->
        <div id="solo-zoom-overlay" style="display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.92); z-index: 3000; align-items: center; justify-content: center; padding: 1.5rem; flex-direction: column;">
          <button id="solo-zoom-close-btn" class="btn btn-secondary" style="position: absolute; top: 1.5rem; right: 1.5rem; width: auto; padding: 0.6rem 1.2rem; font-size: 1rem; z-index: 3001;">
            ✕ Закрыть (Esc)
          </button>
          <img id="solo-zoom-img" src="" alt="Enlarged media" style="max-width: 95%; max-height: 85vh; object-fit: contain; border-radius: 8px; box-shadow: 0 0 24px rgba(0,0,0,0.8);" />
        </div>
      </div>
    `;let o=this.container.querySelector(`#solo-start-btn`);o?.addEventListener(`click`,async()=>{this.selectedQuestions.some(e=>e.type===`image`)?await this.images.prepare(this.selectedQuestions,()=>{o.disabled=this.images.loading,o.textContent=this.images.status||`Начать поход`})&&!this.isDestroyed&&this.startAdventure():this.startAdventure()}),this.container.querySelector(`#solo-select-pack-btn`)?.addEventListener(`click`,()=>{this.openQuizLibrary()}),this.container.querySelector(`#solo-exit-btn`)?.addEventListener(`click`,()=>{this.destroy(),this.onExit()}),this.container.querySelector(`#solo-zoom-close-btn`)?.addEventListener(`click`,()=>{this.closeZoom()}),this.container.querySelector(`#solo-zoom-overlay`)?.addEventListener(`click`,e=>{e.target?.id===`solo-zoom-overlay`&&this.closeZoom()})}openQuizLibrary(){let e=this.container.querySelector(`#solo-modal-overlay`);e&&(e.style.display=`flex`,new le(e,{onSelectQuiz:(t,n)=>{this.images.clear(),this.selectedQuestions=t,this.currentQuizTitle=n,e.style.display=`none`,this.renderLaunch()},onOpenWizard:()=>{this.openQuizWizard(e)},onClose:()=>{e.style.display=`none`}}).render())}openQuizWizard(e){new ge(e,{onQuizSelected:(t,n)=>{this.images.clear(),this.selectedQuestions=t,this.currentQuizTitle=n,e.style.display=`none`,this.renderLaunch()},onClose:()=>{this.openQuizLibrary()}}).render()}startAdventure(){this.viewMode=`active`,this.beforeUnloadHandler=e=>{this.viewMode===`active`&&(e.preventDefault(),e.returnValue=``)},typeof window<`u`&&window.addEventListener(`beforeunload`,this.beforeUnloadHandler),this.mediaComponent=new ve(this.images),this.session=new L(this.selectedQuestions),this.session.subscribe(e=>{this.renderActive(e)}),this.session.start()}stopAdventure(){this.cleanupMedia(),this.session&&=(this.session.destroy(),null),this.beforeUnloadHandler&&typeof window<`u`&&(window.removeEventListener(`beforeunload`,this.beforeUnloadHandler),this.beforeUnloadHandler=null),this.renderLaunch()}cleanupMedia(){this.mediaComponent&&=(this.mediaComponent.destroy(),null),this.currentMountedMediaQuestionId=null}renderActive(e){if(this.viewMode!==`active`||this.isDestroyed)return;let{phase:t,question:n}=e,r=this.currentMountedQuestionId!==n?.id;if(r&&(this.currentMountedQuestionId=n?.id||null,this.textDraft=``,this.isDraftDirty=!1,this.chosenOptionId=void 0),this.currentMountedPhase===t&&!r){if(t===`ANSWERING`||t===`LOCKED`)this.patchAnswering(e);else{let t=this.container.querySelector(`#solo-pause-btn`);t&&(t.textContent=e.isPaused?`▶`:`⏸`,t.title=e.isPaused?`Возобновить`:`Пауза`)}}else this.currentMountedPhase=t,t===`ANNOUNCING`?this.renderAnnouncing(e):t===`ANSWERING`||t===`LOCKED`?this.renderAnswering(e):t===`ADJUDICATING`?this.renderSelfReview(e):t===`REVEAL`?this.renderReveal(e):t===`FINAL_SCOREBOARD`&&this.renderFinalScoreboard(e)}renderAnnouncing(e){let t=e.question,n=(t?.difficulty||`C`).toLowerCase();this.container.innerHTML=`
      <div class="screen-container">
        <div class="solo-screen-card" style="text-align: center; max-width: 520px;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem;">
            <span style="font-size: 0.85rem; font-weight: 800; color: var(--accent-gold);">
              ВОПРОС ${e.currentQuestionIndex+1} ИЗ ${e.totalQuestions}
            </span>
            <div style="display: flex; gap: 0.5rem; align-items: center;">
              <button id="solo-pause-btn" class="btn btn-secondary" style="width: auto; padding: 0.25rem 0.6rem; font-size: 0.8rem;" title="${e.isPaused?`Возобновить`:`Пауза`}">
                ${e.isPaused?`▶`:`⏸`}
              </button>
              <button id="active-exit-btn" class="btn btn-secondary" style="width: auto; padding: 0.25rem 0.6rem; font-size: 0.8rem;">
                🚪 Выйти
              </button>
            </div>
          </div>

          <img src="./assets/badge_tier_${n}.png" alt="[${t?.difficulty}]" style="width: 76px; height: 76px; margin: 0.75rem auto; display: block; object-fit: contain;" />
          <h2 class="title" style="font-size: 1.5rem;">Приготовьтесь к испытанию!</h2>
          <p class="subtitle" style="margin-top: 0.5rem;">Сложность: [${t?.difficulty}] • «${R(t?.category||``)}»</p>

          ${t?.roundIntro?`
            <div class="alert-box" style="background: rgba(6, 182, 212, 0.15); border: 1px solid var(--accent-cyan); color: #e2e8f0; font-size: 0.95rem; margin: 1rem 0; line-height: 1.4; text-align: center;">
              📜 <em>${R(t.roundIntro)}</em>
            </div>
          `:``}

          <button id="solo-start-question-btn" class="btn btn-primary solo-interactive-btn" style="margin-top: 1.25rem; font-size: 1.15rem; font-weight: 800;">
            ⚔️ Начать вопрос
          </button>
        </div>
      </div>
    `,this.container.querySelector(`#active-exit-btn`)?.addEventListener(`click`,()=>{this.confirmExit()}),this.container.querySelector(`#solo-pause-btn`)?.addEventListener(`click`,()=>{this.session?.getState().isPaused?this.session?.resume():this.session?.pause()}),this.container.querySelector(`#solo-start-question-btn`)?.addEventListener(`click`,()=>{this.session?.startQuestion()})}renderAnswering(e){let t=e.question,n=e.phase===`LOCKED`,r=t?.mode===`text`,i=!!(t?.media?.url||t?.type&&t.type!==`text`),a=e.myAnswer?.rawAnswer,o=e.myAnswer?.revisionDeadline,s=Date.now(),c=o!==void 0&&s>=o,l=``;n||c?l=`<span style="color: var(--accent-gold); font-weight: 700;">🔒 Ответ зафиксирован</span>`:a&&(l=`<span style="color: var(--success); font-weight: 700;">✓ Ответ принят. Можно изменить (${o===void 0?3:Math.max(0,Math.ceil((o-s)/1e3))} с)</span>`);let u=e.isPaused?Math.ceil(e.pausedRemainingMs/1e3):Math.max(0,Math.ceil((e.phaseEndTime-s)/1e3)),d=this.isDraftDirty?this.textDraft:a||this.textDraft||``,f=[`#3b82f6`,`#10b981`,`#f59e0b`,`#ef4444`],p=[`A`,`B`,`C`,`D`];if(this.container.innerHTML=`
      <div class="screen-container">
        <div class="solo-screen-card archive-page ${i?`has-media`:``}">
          <!-- Верхняя панель управления и таймер -->
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem;">
            <span style="font-weight: 800; font-size: 0.85rem; color: var(--accent-gold);">
              ВОПРОС ${e.currentQuestionIndex+1} [${t?.difficulty}]
            </span>
            <div style="display: flex; gap: 0.6rem; align-items: center;">
              <span id="solo-timer" style="font-family: monospace; font-size: 1rem; font-weight: 800; color: ${e.isPaused?`var(--accent-gold)`:`#ffffff`};">
                ${e.isPaused?`⏸ ПАУЗА`:`${u} с`}
              </span>
              <button id="solo-pause-btn" class="btn btn-secondary" style="width: auto; padding: 0.25rem 0.6rem; font-size: 0.8rem;" title="${e.isPaused?`Возобновить`:`Пауза`}">
                ${e.isPaused?`▶`:`⏸`}
              </button>
              <button id="active-exit-btn" class="btn btn-secondary" style="width: auto; padding: 0.25rem 0.6rem; font-size: 0.8rem;">
                🚪 Выйти
              </button>
            </div>
          </div>

          <div class="solo-main-grid">
            <!-- Блок медиа (если есть) -->
            ${i?`
              <div style="display: flex; flex-direction: column; gap: 0.5rem; width: 100%;">
                <div id="solo-media-mount" class="solo-media-box">
                  <div id="solo-buffering-indicator" style="display: none; font-size: 0.85rem; color: var(--accent-gold);">
                    ⏳ Загрузка медиа...
                  </div>
                </div>

                <!-- Блок восстановления при ошибке медиа -->
                <div id="solo-media-error-box" class="alert-box" style="display: ${e.isMediaError?`block`:`none`}; padding: 0.75rem; margin-bottom: 0;">
                  <div style="font-weight: 700; margin-bottom: 0.4rem;">⚠️ Ошибка загрузки медиафайла</div>
                  <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                    <button id="solo-media-retry-btn" class="btn btn-secondary" style="flex: 1; min-height: 48px; font-size: 0.85rem;">
                      🔄 Повторить
                    </button>
                    ${t?.fallbackPrompt?`
                      <button id="solo-media-fallback-btn" class="btn btn-secondary" style="flex: 1; min-height: 48px; font-size: 0.85rem;">
                        📜 Текстовый фоллбэк
                      </button>
                    `:``}
                    <button id="solo-media-skip-btn" class="btn btn-secondary" style="flex: 1; min-height: 48px; font-size: 0.85rem;">
                      ⏭ Пропустить
                    </button>
                  </div>
                </div>
              </div>
            `:``}

            <!-- Блок вопроса и ввода -->
            <div style="display: flex; flex-direction: column; width: 100%;">
              <div id="solo-question-text" style="font-weight: 700; font-size: 1.15rem; margin-bottom: 1.25rem; line-height: 1.4; text-align: center;">
                ${R(t?.text||``)}
              </div>

              ${r?`
                <div style="display: flex; flex-direction: column; gap: 0.75rem; width: 100%;">
                  <input 
                    id="solo-text-input" 
                    type="text" 
                    class="input solo-interactive-input" 
                    placeholder="Напишите ваш ответ..." 
                    value="${R(d)}"
                    ${n?`disabled`:``}
                    style="width: 100%; text-align: center;"
                  />
                  <button 
                    id="solo-text-submit-btn" 
                    class="btn ${a?`btn-secondary`:`btn-primary`} solo-interactive-btn" 
                    ${n?`disabled`:``}
                    style="font-size: 1.05rem;"
                  >
                    ⚔️ ${a?`Изменить ответ`:`Отправить ответ`}
                  </button>
                </div>
              `:`
                <div style="display: flex; flex-direction: column; gap: 0.75rem; width: 100%;">
                  ${(t?.options||[]).map((e,t)=>{let r=(this.chosenOptionId||a)===e.id,i=r?`var(--accent-gold)`:f[t],o=r?`rgba(245, 158, 11, 0.25)`:`var(--bg-card)`;return`
                        <button 
                          class="choice-btn solo-interactive-btn" 
                          data-option-id="${e.id}"
                          ${n?`disabled`:``}
                          style="display: flex; align-items: center; width: 100%; padding: 0.85rem 1.25rem; border-radius: 12px; background: ${o}; border: 2px solid ${i}; color: #ffffff; font-size: 1.05rem; font-weight: 600; text-align: left;"
                        >
                          <span style="display: inline-flex; align-items: center; justify-content: center; width: 32px; height: 32px; border-radius: 8px; background: ${f[t]}; color: white; font-weight: 800; margin-right: 0.75rem;">
                            ${p[t]}
                          </span>
                          <span style="flex: 1;">${R(e.text)}</span>
                          ${r?`<span style="font-size: 1.2rem; margin-left: 0.5rem; color: var(--accent-gold);">✓</span>`:``}
                        </button>
                      `}).join(``)}
                </div>
              `}

              <div id="solo-answer-status" style="margin-top: 0.75rem; text-align: center; font-size: 0.95rem; font-weight: 600; min-height: 1.4rem;">
                ${l}
              </div>
            </div>
          </div>
        </div>

        <!-- Модальное окно увеличения изображения (Zoom) -->
        <div id="solo-zoom-overlay" style="display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.92); z-index: 3000; align-items: center; justify-content: center; padding: 1.5rem; flex-direction: column;">
          <button id="solo-zoom-close-btn" class="btn btn-secondary" style="position: absolute; top: 1.5rem; right: 1.5rem; width: auto; padding: 0.6rem 1.2rem; font-size: 1rem; z-index: 3001;">
            ✕ Закрыть (Esc)
          </button>
          <img id="solo-zoom-img" src="" alt="Enlarged media" style="max-width: 95%; max-height: 85vh; object-fit: contain; border-radius: 8px; box-shadow: 0 0 24px rgba(0,0,0,0.8);" />
        </div>
      </div>
    `,this.container.querySelector(`#active-exit-btn`)?.addEventListener(`click`,()=>{this.confirmExit()}),this.container.querySelector(`#solo-pause-btn`)?.addEventListener(`click`,()=>{this.session?.getState().isPaused?this.session?.resume():this.session?.pause()}),this.container.querySelector(`#solo-zoom-close-btn`)?.addEventListener(`click`,()=>{this.closeZoom()}),this.container.querySelector(`#solo-zoom-overlay`)?.addEventListener(`click`,e=>{e.target?.id===`solo-zoom-overlay`&&this.closeZoom()}),i&&t){let e=this.container.querySelector(`#solo-media-mount`);if(e&&this.mediaComponent&&(this.mediaComponent.mount(e),this.currentMountedMediaQuestionId!==t.id)){this.currentMountedMediaQuestionId=t.id;let e=t.type||`image`,n=t.media?.url||``;this.mediaComponent.loadMedia({questionId:t.id,mediaType:e,url:n,fallbackPrompt:t.fallbackPrompt,onReady:e=>{this.isDestroyed||this.viewMode!==`active`||this.session?.confirmMediaReady(e)},onError:e=>{if(this.isDestroyed||this.viewMode!==`active`)return;let t=this.container.querySelector(`#solo-media-error-box`);t&&(t.style.display=`block`)},onOpenZoom:e=>{this.openZoom(e)}})}this.container.querySelector(`#solo-media-retry-btn`)?.addEventListener(`click`,()=>{this.session?.retryMedia()}),this.container.querySelector(`#solo-media-fallback-btn`)?.addEventListener(`click`,()=>{this.session?.toggleFallbackPrompt()}),this.container.querySelector(`#solo-media-skip-btn`)?.addEventListener(`click`,()=>{this.session?.skipQuestion()})}if(r){let e=this.container.querySelector(`#solo-text-input`),t=this.container.querySelector(`#solo-text-submit-btn`);e?.addEventListener(`input`,()=>{this.textDraft=e.value,this.isDraftDirty=!0}),e?.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.preventDefault(),this.submitTextAnswer())}),t?.addEventListener(`click`,()=>{this.submitTextAnswer()})}else this.container.querySelectorAll(`.choice-btn`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.getAttribute(`data-option-id`);t&&(this.chosenOptionId=t,this.session?.submitAnswer(t))})})}patchAnswering(e){let t=e.phase===`LOCKED`,n=e.question?.mode===`text`,r=e.myAnswer?.rawAnswer,i=e.myAnswer?.revisionDeadline,a=Date.now(),o=i!==void 0&&a>=i,s=this.container.querySelector(`#solo-timer`);s&&(e.isPaused?(s.textContent=`⏸ ПАУЗА`,s.style.color=`var(--accent-gold)`):(s.textContent=`${Math.max(0,Math.ceil((e.phaseEndTime-a)/1e3))} с`,s.style.color=`#ffffff`));let c=this.container.querySelector(`#solo-pause-btn`);c&&(c.textContent=e.isPaused?`▶`:`⏸`,c.title=e.isPaused?`Возобновить`:`Пауза`);let l=this.container.querySelector(`#solo-answer-status`);if(l&&(l.innerHTML=t||o?`<span style="color: var(--accent-gold); font-weight: 700;">🔒 Ответ зафиксирован</span>`:r?`<span style="color: var(--success); font-weight: 700;">✓ Ответ принят. Можно изменить (${i===void 0?3:Math.max(0,Math.ceil((i-a)/1e3))} с)</span>`:``),n){let e=this.container.querySelector(`#solo-text-input`),n=this.container.querySelector(`#solo-text-submit-btn`);e&&(e.disabled=t,(typeof document>`u`||document.activeElement!==e)&&!this.isDraftDirty&&r&&(e.value=r,this.textDraft=r)),n&&(n.disabled=t,n.textContent=r?`⚔️ Изменить ответ`:`⚔️ Отправить ответ`,n.className=`btn ${r?`btn-secondary`:`btn-primary`} solo-interactive-btn`)}else this.container.querySelectorAll(`.choice-btn`).forEach(e=>{e.disabled=t;let n=e.getAttribute(`data-option-id`),i=(this.chosenOptionId||r)===n;e.style.background=i?`rgba(245, 158, 11, 0.25)`:`var(--bg-card)`,e.style.borderColor=i?`var(--accent-gold)`:``});let u=this.container.querySelector(`#solo-media-error-box`);u&&(u.style.display=e.isMediaError?`block`:`none`);let d=this.container.querySelector(`#solo-buffering-indicator`);d&&(d.style.display=e.isMediaBuffering?`block`:`none`);let f=this.container.querySelector(`#solo-question-text`);f&&e.question&&(f.textContent=e.question.text)}submitTextAnswer(){let e=this.textDraft.trim();e&&(this.isDraftDirty=!1,this.session?.submitAnswer(e))}renderSelfReview(e){let t=e.selfReviewCase;t&&(this.container.innerHTML=`
      <div class="screen-container">
        <div class="solo-screen-card archive-page archive-review" style="max-width: 500px;">
          <h2 class="title">Самопроверка</h2>
          <h3 class="review-question">${R(t.questionText)}</h3>
          <dl class="review-answers">
            <dt>Верный ответ</dt><dd>${R(t.correctAnswer)}</dd>
            <dt>Ваш ответ</dt><dd>${R(t.answerText)}</dd>
          </dl>
          <div class="review-actions">
            <button id="self-review-correct-btn" class="btn btn-success solo-interactive-btn" style="flex: 1; font-size: 1.05rem; font-weight: 800;">
              👍 Ответ верный
            </button>
            <button id="self-review-wrong-btn" class="btn btn-danger solo-interactive-btn" style="flex: 1; font-size: 1.05rem; font-weight: 800;">
              👎 Я ошибся
            </button>
          </div>
        </div>
      </div>
    `,this.container.querySelector(`#self-review-correct-btn`)?.addEventListener(`click`,()=>{this.session?.resolveSelfReview(!0)}),this.container.querySelector(`#self-review-wrong-btn`)?.addEventListener(`click`,()=>{this.session?.resolveSelfReview(!1)}))}renderReveal(e){let t=e.question,n=e.isCorrectLastAnswer,r=e.lastEarnedPoints,i=e.lastSpeedBonus,a=Math.max(0,r-i),o=e.judgedByCourt,s=n?o?`ЗАСЧИТАНО САМОПРОВЕРКОЙ!`:`ВЕРНО В ЦЕЛЬ!`:`МИМО ЦЕЛИ!`,c=n?`var(--success)`:`var(--danger)`,l=n?o?`⚖️`:`🎉`:`❌`,u=r>0?`+${r} очков ${i>0?`(база: ${a} + скорость: ${i})`:``} • Всего: ${e.score}`:`0 очков • Всего: ${e.score}`;this.container.innerHTML=`
      <div class="screen-container">
        <div class="solo-screen-card" style="text-align: center; max-width: 500px;">
          <div style="font-size: 3.5rem; margin-bottom: 0.25rem;">${l}</div>
          <h1 class="title" style="color: ${c}; font-size: 1.6rem; margin-bottom: 0.75rem;">${s}</h1>

          <div class="alert-box" style="background: ${n?`rgba(16, 185, 129, 0.15)`:`rgba(239, 68, 68, 0.15)`}; border-color: ${c}; font-weight: 800; font-size: 1.15rem; margin-bottom: 1rem;">
            ${u}
            ${e.hasStreak&&e.streakCount>1?`<div style="font-size: 0.85rem; margin-top: 0.35rem; color: var(--accent-gold);">🔥 Серия побед: ${e.streakCount}</div>`:``}
          </div>

          <div style="background: var(--bg-card); border: 1px solid var(--border-color); border-radius: 8px; padding: 0.6rem 0.8rem; margin-bottom: 0.75rem; text-align: left; font-size: 0.95rem;">
            <span style="color: var(--text-muted); font-size: 0.85rem; display: block;">Ваш ответ:</span>
            <strong>«${R(e.myAnswer?.rawAnswer||`Ответ не был дан`)}»</strong>
          </div>

          <div style="background: rgba(245, 158, 11, 0.1); border: 1px solid var(--accent-gold); border-radius: 8px; padding: 0.6rem 0.8rem; margin-bottom: 0.75rem; text-align: left; font-size: 0.95rem;">
            <span style="color: var(--accent-gold); font-size: 0.85rem; display: block; font-weight: 700;">🎯 Верный ответ:</span>
            <strong style="color: #ffffff;">«${R(t?.correctTextAnswer||t?.correctOptionId||``)}»</strong>
          </div>

          ${t?.explanation?`
            <div style="font-size: 0.9rem; color: #cbd5e1; margin: 0.75rem 0; line-height: 1.4; text-align: left; background: rgba(30, 41, 59, 0.5); padding: 0.5rem 0.75rem; border-radius: 6px;">
              💡 <em>${R(t.explanation)}</em>
            </div>
          `:``}

          ${e.canAppeal?`
            <button id="solo-appeal-btn" class="btn btn-warning solo-interactive-btn" style="width: 100%; font-weight: 800; margin: 0.75rem 0; background: #eab308; color: #000;">
              ⚖️ Я не согласен (Открыть самопроверку)
            </button>
          `:``}

          <button id="solo-next-btn" class="btn btn-primary solo-interactive-btn" style="width: 100%; margin-top: 1rem; font-size: 1.05rem; font-weight: 800;">
            ${e.currentQuestionIndex+1>=e.totalQuestions?`🏆 К итогам похода`:`Далее ⏭`}
          </button>
        </div>
      </div>
    `,this.container.querySelector(`#solo-appeal-btn`)?.addEventListener(`click`,()=>{this.session?.submitAppeal()}),this.container.querySelector(`#solo-next-btn`)?.addEventListener(`click`,()=>{this.session?.nextQuestion()})}renderFinalScoreboard(e){let t=e.finalStats||this.session?.getFinalStats()||{score:e.score,theoreticalMaxScore:0,evaluatedQuestionsCount:0,automaticHits:0,selfReviewHits:0,errorsAndSkips:0,automaticAccuracyPercent:null,bestStreak:e.bestStreak},n=t.automaticAccuracyPercent===null?`Нет оцениваемых вопросов`:`${t.automaticAccuracyPercent}%`;this.container.innerHTML=`
      <div class="screen-container">
        <div class="solo-screen-card" style="text-align: center; max-width: 520px;">
          <div style="font-size: 3.5rem; margin-bottom: 0.5rem;">🏆</div>
          <h1 class="title" style="font-size: 1.7rem; margin-bottom: 0.25rem;">Поход завершен!</h1>
          <p class="subtitle" style="margin-bottom: 1.25rem;">Итоговый результат одиночного прохождения</p>

          <!-- Счет и теоретический максимум -->
          <div style="background: rgba(245, 158, 11, 0.15); border: 2px solid var(--accent-gold); border-radius: 12px; padding: 1.1rem; margin-bottom: 1.25rem;">
            <div style="font-size: 0.85rem; font-weight: 800; color: var(--accent-gold); text-transform: uppercase; margin-bottom: 0.25rem;">
              Набранные очки
            </div>
            <div id="solo-final-score" style="font-size: 2rem; font-weight: 900; color: #fef08a;">
              ${t.score} / ${t.theoreticalMaxScore} макс
            </div>
          </div>

          <!-- Метрики прохождения -->
          <div style="background: rgba(15, 23, 42, 0.7); border: 1px solid var(--border-color); border-radius: 12px; padding: 1rem; margin-bottom: 1.5rem; text-align: left; display: flex; flex-direction: column; gap: 0.6rem; font-size: 0.95rem;">
            <div style="display: flex; justify-content: space-between;">
              <span style="color: #cbd5e1;">🎯 Автоматические попадания:</span>
              <strong id="stat-auto-hits" style="color: var(--success);">${t.automaticHits}</strong>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span style="color: #cbd5e1;">⚖️ Самозачёты (Самопроверка):</span>
              <strong id="stat-self-review" style="color: #c084fc;">${t.selfReviewHits}</strong>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span style="color: #cbd5e1;">❌ Ошибки и пропуски:</span>
              <strong id="stat-errors-skips" style="color: var(--danger);">${t.errorsAndSkips}</strong>
            </div>
            <div style="display: flex; justify-content: space-between; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 0.5rem;">
              <span style="color: #cbd5e1;">📊 Автоматическая точность:</span>
              <strong id="stat-accuracy" style="color: var(--accent-gold);">
                ${n}
              </strong>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span style="color: #cbd5e1;">🔥 Лучшая серия побед:</span>
              <strong id="stat-best-streak" style="color: #fb923c;">${t.bestStreak}</strong>
            </div>
          </div>

          <!-- Кнопки действий -->
          <div style="display: flex; flex-direction: column; gap: 0.75rem;">
            <button id="solo-replay-btn" class="btn btn-primary solo-interactive-btn" style="font-weight: 800; font-size: 1.1rem;">
              🔄 Пройти заново
            </button>
            <button id="solo-change-pack-btn" class="btn btn-secondary solo-interactive-btn" style="font-weight: 700;">
              📚 Выбрать другой квиз
            </button>
            <button id="solo-final-exit-btn" class="btn btn-secondary" style="padding: 0.6rem; color: var(--text-muted); background: transparent; border: none;">
              🚪 В главное меню
            </button>
          </div>
        </div>
      </div>
    `,this.container.querySelector(`#solo-replay-btn`)?.addEventListener(`click`,()=>{this.session?.restartGame()}),this.container.querySelector(`#solo-change-pack-btn`)?.addEventListener(`click`,()=>{this.stopAdventure(),this.openQuizLibrary()}),this.container.querySelector(`#solo-final-exit-btn`)?.addEventListener(`click`,()=>{this.destroy(),this.onExit()})}openZoom(e){let t=this.container.querySelector(`#solo-zoom-overlay`),n=this.container.querySelector(`#solo-zoom-img`);t&&n&&(n.src=e,t.style.display=`flex`)}closeZoom(){let e=this.container.querySelector(`#solo-zoom-overlay`),t=this.container.querySelector(`#solo-zoom-img`);e&&(e.style.display=`none`),t&&(t.src=``)}confirmExit(){(!(typeof window<`u`&&window.confirm)||window.confirm(`Покинуть одиночный поход? Текущий прогресс будет потерян.`))&&this.stopAdventure()}destroy(){this.images.clear(),!this.isDestroyed&&(this.isDestroyed=!0,this.cleanupMedia(),this.beforeUnloadHandler&&typeof window<`u`&&(window.removeEventListener(`beforeunload`,this.beforeUnloadHandler),this.beforeUnloadHandler=null),this.globalKeyDownHandler&&typeof window<`u`&&(window.removeEventListener(`keydown`,this.globalKeyDownHandler),this.globalKeyDownHandler=null),this.session&&=(this.session.destroy(),null))}};function be(e){let t,n=e=>{history.pushState({},``,location.pathname+e),r()},r=()=>{t?.destroy(),t=void 0;let r=new URLSearchParams(location.search);r.get(`mode`)===`solo`&&!r.has(`room`)?(t=new ye(e,()=>n(``)),t.start()):(e.innerHTML=`
      <main class="screen-container">
        <div class="card" style="text-align: center; max-width: 440px;">
          <h1 class="title">Архив искателей</h1>
          <p class="subtitle">Викторина о мирах, знаниях и открытиях</p>
          <button id="btn-start-solo" class="btn btn-primary">Одиночный поход</button>
          <p style="margin-top: 1rem;">Мультиплеер в разработке</p>
        </div>
      </main>`,e.querySelector(`#btn-start-solo`)?.addEventListener(`click`,()=>n(`?mode=solo`)))};window.addEventListener(`popstate`,r),r()}export{be as startPagesApp};