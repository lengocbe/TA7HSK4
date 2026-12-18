import PINYIN from './pinyin.json';

'use strict';
const $ = s => document.querySelector(s);
const ICONS = {
 book:'<path d="M12 7c-3-3-7-3-10-2v14c3-1 7-1 10 2 3-3 7-3 10-2V5c-3-1-7-1-10 2zm0 0v14"/>',
 home:'<path d="m3 10 9-7 9 7v11h-6v-7H9v7H3z"/>',
 layers:'<path d="m12 3 10 6-10 6L2 9zM2 14l10 6 10-6M2 19l10 6 10-6"/>',
 chart:'<path d="M4 20V10m8 10V4m8 16v-7M2 22h20"/>',
 settings:'<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="8" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="10" cy="18" r="2"/>',
 sound:'<path d="m3 9 4 0 5-4v14l-5-4H3zM16 8c3 2 3 6 0 8M19 5c5 4 5 10 0 14"/>',
 arrow:'<path d="M5 12h14m-5-5 5 5-5 5"/>',
 back:'<path d="m15 5-7 7 7 7"/>',
 chevron:'<path d="m9 5 7 7-7 7"/>',
 check:'<path d="m5 12 4 4L19 6"/>',
 offline:'<path d="m3 4 18 17M2 9a17 17 0 0 1 5-3m3-1a17 17 0 0 1 12 4M5 13a12 12 0 0 1 5-2m4 0a12 12 0 0 1 5 2M8 17a6 6 0 0 1 8 0"/><circle cx="12" cy="21" r="1"/>',
 search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
 star:'<path d="m12 3 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/>',
 close:'<path d="m5 5 14 14M5 19 19 5"/>',
 trophy:'<path d="M7 3h10v7a5 5 0 0 1-10 0zM7 5H3v3c0 3 2 4 5 4m9-7h4v3c0 3-2 4-5 4M12 15v5M7 21h10"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
 download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',
 upload:'<path d="M12 16V4m-5 5 5-5 5 5M4 16v5h16v-5"/>',
 moon:'<path d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11z"/>',
 flame:'<path d="M12 3c1 5 7 6 7 12a7 7 0 0 1-14 0c0-3 2-5 4-7 0 3 2 4 3 4 2-3 1-6 0-9z"/>'
};
function icon(name, cls=''){return `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]||ICONS.book}</svg>`;}
function esc(value){return String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
const LESSONS = DATA.lessons;
const ENGLISH_GRADES = [...new Set(DATA.lessons.filter(l=>l.lang==='en').map(l=>l.grade||7))].sort((a,b)=>a-b);
const WORDS = DATA.words;
const SPOKEN_BOOKS = [['spoken-upper','Nhập môn · Tập trên'],['spoken-lower','Nhập môn · Tập dưới'],['spoken-basic-upper','Cơ sở · Tập trên'],['spoken-basic-lower','Cơ sở · Tập dưới'],['spoken-intermediate','Trung cấp'],['spoken-advanced','Nâng cao · 提高篇']];
const HSK30_BOOKS = [['hsk30-1','Cấp 1'],['hsk30-2','Cấp 2'],['hsk30-3','Cấp 3'],['hsk30-4.1','Cấp 4 · Tập 1'],['hsk30-4.2','Cấp 4 · Tập 2']];
const HAN_BOOKS = Array.from({length:6},(_,i)=>['han-'+(i+1),'Quyển '+(i+1)]);
const OFFICE_BOOKS = [['office-standard','Tiếng Trung công sở']];
const INTENSIVE_BOOKS = [...new Map(LESSONS.filter(l=>l.level==='intensive5').map(l=>[l.course,l.courseTitle||l.course])).entries()];
const BOYA_BOOKS = [['boya-1','Sơ cấp · Tập 1'],['boya-2','Sơ cấp · Tập 2'],['boya-3','Trước trung cấp · Tập 1'],['boya-4','Trước trung cấp · Tập 2'],['boya-5','Cao cấp · Tập 1'],['boya-6','Cao cấp · Tập 2']];
const BYID = WORDS.reduce((map,w)=>{map[w.id]=w;return map;},Object.create(null));
const PINYIN_SAMPLES = PINYIN.syllables.map(([initial, final, sound, hanzi]) => ({
 initial, final, sound, hanzi, id: 'py-'+hanzi.charCodeAt(0).toString(16)
}));
const PINYIN_AUDIO = new Set(PINYIN_SAMPLES.map(sample => sample.id));
const PINYIN_BY_CHAR = new Map(PINYIN_SAMPLES.map(sample => [sample.hanzi, sample]));
const PINYIN_PAIRS = [...PINYIN.pairs, PINYIN.tones].map(group =>
 group.map(character => PINYIN_BY_CHAR.get(character))
);
const PINYIN_TABS = [['initial','Thanh mẫu'],['final','Vận mẫu'],['blend','Ghép âm'],['listen','Luyện nghe']];
let pinyinTab = 'initial', pinyinInitial = 'm', pinyinRound = null;

function pinyinEntry(){
 return `<button class="secondary pinyin-entry" data-action="open-pinyin">${icon('sound')}<span><strong>Phát âm Pinyin</strong><small>Thanh mẫu · Vận mẫu · Ghép âm</small></span>${icon('chevron')}</button>`;
}
function pinyinSample(sample, label=sample.sound){
 return `<button class="secondary pinyin-sample" data-action="audio" data-id="${sample.id}" aria-label="Nghe ${sample.sound}">
 <strong>${label}</strong><span>${sample.sound} · ${sample.hanzi}</span>${icon('sound')}</button>`;
}
function pinyinGroups(kind){
 const groups = kind==='initial' ? PINYIN.initialGroups : PINYIN.finalGroups;
 return groups.map(([title, note, sounds]) => `<section class="card pinyin-group"><h2>${title}</h2><p>${note}</p>
 <div class="pinyin-grid">${sounds.split(' ').map(sound => pinyinSample(PINYIN_SAMPLES.find(sample => sample[kind]===sound),sound)).join('')}</div></section>`).join('');
}
function pinyinBlend(){
 const initials = [...new Set(PINYIN_SAMPLES.map(sample => sample.initial))];
 const samples = PINYIN_SAMPLES.filter(sample => sample.initial===pinyinInitial);
 return `<section class="card pinyin-group"><h2>Chọn thanh mẫu</h2>
 <select id="pinyin-initial" aria-label="Thanh mẫu để ghép">${initials.map(initial =>
 `<option value="${initial}" ${initial===pinyinInitial?'selected':''}>${initial||'Không có thanh mẫu'}</option>`).join('')}</select>
 <p>Bấm tổ hợp mẫu để nghe. Khi đứng riêng, i, u, ü được viết là yi, wu, yu. Với j, q, x, chữ u trong ju, qu, xu biểu thị vận mẫu ü. Với n và l, giữ dấu hai chấm, như trong lǜ.</p>
 <div class="pinyin-grid">${samples.map(sample => pinyinSample(sample,pinyinInitial?`${pinyinInitial} + ${sample.final}`:sample.final)).join('')}</div></section>`;
}
function pinyinPage(){
 const tabs = PINYIN_TABS.map(([id,label]) => `<button class="pill ${pinyinTab===id?'active':''}" data-action="pinyin-tab" data-tab="${id}" aria-pressed="${pinyinTab===id}">${label}</button>`).join('');
 let body;
 if(pinyinTab==='blend')body=pinyinBlend();
 else if(pinyinTab==='listen'){
  body=`<button class="primary" data-action="pinyin-start">${icon('sound')}Bắt đầu luyện nghe</button>
  <section class="card pinyin-group"><h2>Nghe và so sánh</h2><p>Bấm hai âm cạnh nhau để nghe điểm khác biệt. Với mā, má, mǎ, mà, hãy chú ý giọng ngang cao, đi lên, hạ thấp rồi nhấc lên khi đọc riêng, và đi xuống.</p>
  ${PINYIN_PAIRS.map(group => `<div class="pinyin-grid pinyin-compare">${group.map(sample => pinyinSample(sample)).join('')}</div>`).join('')}</section>`;
 }else body=pinyinGroups(pinyinTab);
 return `<div class="page-head">${backButton('Tiếng Hoa')}<h1>Phát âm Pinyin</h1><p>Nghe âm tiết mẫu bằng tiếng Phổ thông, kể cả khi ngoại tuyến.</p></div>
 <div class="pillbar pinyin-tabs" aria-label="Bài phát âm">${tabs}</div><div class="stack">${body}</div>`;
}
function startPinyinRound(questions){
 pinyinRound={questions,index:0,choice:null,wrong:[]};
 page='pinyin-quiz';
 render();
}
function pinyinQuiz(){
 const {questions,index,choice,wrong}=pinyinRound;
 const question=questions[index];
 if(!question){
  return `<div class="done"><div class="big-symbol">${icon('trophy')}</div><h1>Kết quả luyện nghe</h1>
  <p>Đúng ${questions.length-wrong.length}/${questions.length} câu</p></div>
  <div class="stack">${wrong.length?`<h2>Âm vừa nghe sai</h2><div class="pinyin-grid">${wrong.map(({target})=>pinyinSample(target)).join('')}</div>
  <button class="primary" data-action="pinyin-retry">Luyện lại câu sai</button>`:''}
  ${backButton('Về bài phát âm')}</div>`;
 }
 const {target,options}=question;
 return `<div class="study-top">${backButton('Thoát')}<span>Luyện nghe Pinyin</span><b>${index+1}/${questions.length}</b></div>
 <div class="progress"><i style="width:${percentage(index+1,questions.length)}%"></i></div>
 <div class="card pinyin-group pinyin-quiz-card"><h1>Chọn âm bạn nghe được</h1><button class="secondary" data-action="audio" data-id="${target.id}">${icon('sound')}Nghe âm</button></div>
 <div class="stack">${options.map(sample => `<button class="choice ${choice?(sample===target?'correct':choice===sample.id?'wrong':''):''}" data-action="pinyin-answer" data-id="${sample.id}" ${choice?'disabled':''}>${sample.sound}</button>`).join('')}
 ${choice?`<div class="feedback"><b>${choice===target.id?'Chính xác!':`Đáp án đúng là ${target.sound}`}</b></div>
 <button class="primary" data-action="pinyin-next">${index+1===questions.length?'Xem kết quả':'Câu tiếp theo'}</button>`:''}</div>`;
}
const defaults = () => ({schema:1,progress:{},mistakes:{},favorites:[],last:{},lastCourses:{},daily:{},settings:{dark:false,slow:false,goal:15}});
let state = defaults(), page='home', lang='en', enGrade=7, hskLevel=4, hskBook='legacy', hsk5Book='5.1', hsk6Book='6.1', spokenBook='spoken-upper', hsk30Book='hsk30-1', boyaBook='boya-1', hanBook='han-1', intensiveBook=INTENSIVE_BOOKS[0]?.[0]||'', lastLegacyLevel=4, spokenSection='vocabulary', lessonId=null, currentWord=null, section='units', study=null, search='', wordFilter='all', lastDetail='lesson', saveError=false;
let browserAudio=null;
let mistakeScope='all', mistakeStatus='active', mistakeSelection=[], mistakeSearch='', mistakeMode='meaning';
const QUIZ_MODES=['meaning','reverse','listening','typing'];
function readState(){try{const raw=window.Android?Android.load():localStorage.getItem('lingo-state');if(raw) state=validateState(JSON.parse(raw));}catch(e){state=defaults();toast('Không đọc được tiến độ cũ. Hãy khôi phục bản sao lưu nếu có.');}}
function validateState(input){
 if(!input || input.schema!==1 || typeof input.progress!=='object'||Array.isArray(input.progress)||!input.progress) throw Error('Invalid backup');
 const out=defaults();
 for(const [id,p] of Object.entries(input.progress)){
  if(!BYID[id])continue;
  if(!p || !Number.isFinite(p.due)||!Number.isFinite(p.interval)||p.interval<0||p.interval>365||!Number.isInteger(p.reps)||p.reps<0||!Number.isInteger(p.lapses)||p.lapses<0) throw Error('Invalid progress');
  out.progress[id]={due:p.due,interval:p.interval,reps:p.reps,lapses:p.lapses,last:typeof p.last==='string'?p.last:''};
 }
 out.favorites=Array.isArray(input.favorites)?[...new Set(input.favorites.filter(id=>BYID[id]))]:[];
 if(input.mistakes!==undefined){
  if(!input.mistakes||typeof input.mistakes!=='object'||Array.isArray(input.mistakes))throw Error('Invalid mistakes');
  for(const [id,m] of Object.entries(input.mistakes)){
   if(!BYID[id])continue;
   if(!m||!Number.isSafeInteger(m.count)||m.count<1||!Number.isFinite(m.lastWrong)||m.lastWrong<0||m.lastWrong>8640000000000000||(m.mastered!==undefined&&typeof m.mastered!=='boolean')||(m.mode!==undefined&&!QUIZ_MODES.includes(m.mode)))throw Error('Invalid mistake record');
   out.mistakes[id]={count:m.count,lastWrong:m.lastWrong,mastered:m.mastered===true,mode:m.mode||'meaning'};
  }
 }
 for(const l of ['en','zh'])if(input.last?.[l] && LESSONS.some(x=>x.id===input.last[l]&&x.lang===l))out.last[l]=input.last[l];
 for(const level of [2,3,4,5]){const id=input.lastCourses?.[level]||(level===4?input.last?.zh:null);if(LESSONS.some(l=>l.id===id&&l.lang==='zh'&&(l.level||4)===level&&(level<4?itemBook(l)===String(level):level===5?itemBook(l)==='5.1':!l.course)))out.lastCourses[level]=id;}
 for(const grade of ENGLISH_GRADES){const id=input.lastCourses?.['en-'+grade]||(grade===7?input.last?.en:null);if(LESSONS.some(l=>l.id===id&&l.lang==='en'&&englishGrade(l)===grade))out.lastCourses['en-'+grade]=id;}
 for(const course of ['4.1','4.2','5.2','6.1','6.2',...SPOKEN_BOOKS.map(([id])=>id),...HSK30_BOOKS.map(([id])=>id),...BOYA_BOOKS.map(([id])=>id),...HAN_BOOKS.map(([id])=>id),...OFFICE_BOOKS.map(([id])=>id),...INTENSIVE_BOOKS.map(([id])=>id)]){const id=input.lastCourses?.[course];if(LESSONS.some(l=>l.id===id&&l.course===course))out.lastCourses[course]=id;}
 if(input.daily && typeof input.daily==='object')for(const [key,value]of Object.entries(input.daily))if(/^\d{4}-\d{2}-\d{2}$/.test(key)&&Number.isInteger(value)&&value>=0&&value<100000)out.daily[key]=value;
 out.settings={dark:!!input.settings?.dark,slow:!!input.settings?.slow,goal:[5,10,15,20,30].includes(input.settings?.goal)?input.settings.goal:15};
 return out;
}
function save(){try{if(window.Android){if(!Android.save(JSON.stringify(state)))throw Error('Save failed');}else localStorage.setItem('lingo-state',JSON.stringify(state));saveError=false;}catch(e){if(!saveError)toast('Không lưu được tiến độ. Hãy xuất bản sao lưu.');saveError=true;}}
function localDay(date=new Date()){return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;}
function todayCount(){return state.daily[localDay()]||0;}
function languageName(l){return l==='en'?'Tiếng Anh':'Tiếng Hoa';}
function englishGrade(item){return item.grade||7;}
function gradePills(){return `<div class="pillbar course-pills" aria-label="Lớp tiếng Anh">${ENGLISH_GRADES.map(n=>`<button class="pill ${enGrade===n?'active':''}" data-action="en-grade" data-grade="${n}" aria-pressed="${enGrade===n}">Lớp ${n}</button>`).join('')}</div>`;}
function itemBook(item){if(item.lang==='en')return 'en-'+englishGrade(item);return item.course||((item.level||4)===5?'5.1':'legacy');}
function selectedBook(){if(lang==='en')return 'en-'+enGrade;if(hskLevel==='intensive5')return intensiveBook;if(hskLevel==='han')return hanBook;if(hskLevel==='office')return 'office-standard';if(hskLevel==='boya')return boyaBook;if(hskLevel==='hsk30')return hsk30Book;if(hskLevel==='spoken')return spokenBook;return hskLevel<4?String(hskLevel):hskLevel===6?hsk6Book:hskLevel===5?hsk5Book:hskBook;}
function selectItemBook(item){if(item.lang==='en'){enGrade=englishGrade(item);return;}if(item.level==='intensive5'){intensiveBook=itemBook(item);return;}if(item.level==='han'){hanBook=itemBook(item);return;}if(item.level==='office')return;if(item.level==='boya'){boyaBook=itemBook(item);return;}if(item.level==='hsk30'){hsk30Book=itemBook(item);return;}if(typeof item.level==='number')lastLegacyLevel=item.level;if(item.level==='spoken'){spokenBook=itemBook(item);return;}if((item.level||4)<4)return;if(item.level===6)hsk6Book=itemBook(item);else if((item.level||4)===5)hsk5Book=itemBook(item);else hskBook=itemBook(item);}
function inCourse(item){return item.lang===lang&&(lang==='en'?englishGrade(item)===enGrade:((item.level||4)===hskLevel&&itemBook(item)===selectedBook()));}
function courseKey(){if(lang==='en')return 'en-'+enGrade;if(hskLevel==='intensive5')return intensiveBook;if(hskLevel==='han')return hanBook;if(hskLevel==='office')return 'office-standard';if(hskLevel==='boya')return boyaBook;if(hskLevel==='hsk30')return hsk30Book;if(hskLevel==='spoken')return spokenBook;return hskLevel<4?hskLevel:hskLevel===6?hsk6Book:hskLevel===5?(hsk5Book==='5.1'?5:hsk5Book):hskBook==='legacy'?4:hskBook;}
function bookPills(){if(lang!=='zh'||hskLevel<4)return '';const books=hskLevel==='intensive5'?INTENSIVE_BOOKS:hskLevel==='han'?HAN_BOOKS:hskLevel==='office'?OFFICE_BOOKS:hskLevel==='boya'?BOYA_BOOKS:hskLevel==='hsk30'?HSK30_BOOKS:hskLevel==='spoken'?SPOKEN_BOOKS:hskLevel===6?[['6.1','Giáo trình 6.1'],['6.2','Giáo trình 6.2']]:hskLevel===5?[['5.1','Giáo trình 5.1'],['5.2','Giáo trình 5.2']]:[['4.1','Giáo trình 4.1'],['4.2','Giáo trình 4.2'],['legacy','Luyện theo đề']];return `<div class="pillbar ${['spoken','hsk30','boya','han','office','intensive5'].includes(hskLevel)?'spoken-books':''}" aria-label="${hskLevel==='intensive5'?'HSK 5 · Luyện chuyên sâu':hskLevel==='han'?'Giáo trình Hán ngữ':hskLevel==='office'?'Giáo trình công sở':hskLevel==='boya'?'Giáo trình Boya':hskLevel==='spoken'?'Giáo trình Khẩu ngữ':hskLevel==='hsk30'?'Giáo trình HSK 3.0':'Giáo trình HSK '+hskLevel}">${books.map(([v,t])=>`<button class="pill ${selectedBook()===v?'active':''}" data-action="hsk-book" data-book="${v}" aria-pressed="${selectedBook()===v}">${t}</button>`).join('')}</div>`;}
function courseNotice(){const notice=lang==='zh'?LESSONS.find(inCourse)?.notice:null;return notice?`<div class="notice">${esc(notice)}</div>`:'';}
function coursePills(){if(lang==='en')return gradePills();const group=hskLevel==='intensive5'?'intensive5':hskLevel==='han'?'han':hskLevel==='office'?'office':hskLevel==='boya'?'boya':hskLevel==='hsk30'?'hsk30':hskLevel==='spoken'?'spoken':'legacy';return `<div class="pillbar course-groups" aria-label="Nhóm giáo trình">${[['legacy','HSK đang có'],['hsk30','HSK 3.0'],['spoken','Khẩu ngữ'],['boya','Boya'],['han','Hán ngữ'],['office','Công sở'],...(INTENSIVE_BOOKS.length?[['intensive5','HSK 5 · Chuyên sâu']]:[])].map(([v,t])=>`<button class="pill ${group===v?'active':''}" data-action="hsk-level" data-level="${v}" aria-pressed="${group===v}">${t}</button>`).join('')}</div>${group==='legacy'?`<div class="pillbar course-pills" aria-label="Cấp HSK hiện có">${[2,3,4,5,6].map(n=>`<button class="pill ${hskLevel===n?'active':''}" data-action="hsk-level" data-level="${n}" aria-pressed="${hskLevel===n}">HSK ${n}</button>`).join('')}</div>`:''}`;}
function lessonWords(id){const lesson=LESSONS.find(l=>l.id===id);return lesson?lesson.words.map(id=>BYID[id]).filter(Boolean):[];}
function learned(words){return words.filter(w=>(state.progress[w.id]?.reps||0)>0).length;}
function dueWords(l,level=null,course=null){return WORDS.filter(w=>(!l||w.lang===l)&&(!level||(w.level||4)===level)&&(!course||itemBook(w)===course)&&state.progress[w.id]&&state.progress[w.id].due<=Date.now());}
function streak(){let n=0,d=new Date();if(!state.daily[localDay(d)])d.setDate(d.getDate()-1);while(state.daily[localDay(d)]){n++;d.setDate(d.getDate()-1);}return n;}
function percentage(n,total){return total?Math.round(n*100/total):0;}
function mistakeWords(scope='all',mastered=false){return WORDS.filter(w=>{
 const m=state.mistakes[w.id];return m&&m.mastered===mastered&&(scope==='all'||(scope==='en'&&w.lang==='en'&&englishGrade(w)===enGrade)||(scope==='zh'&&w.lang==='zh'&&(w.level||4)===hskLevel&&itemBook(w)===selectedBook()));
}).sort((a,b)=>state.mistakes[b.id].count-state.mistakes[a.id].count||state.mistakes[b.id].lastWrong-state.mistakes[a.id].lastWrong);}
function visibleMistakes(){const q=normalizeSearch(mistakeSearch);return mistakeWords(mistakeScope,mistakeStatus==='mastered').filter(w=>!q||normalizeSearch([w.text,w.meaning,w.pron].join(' ')).includes(q));}
function normalizeSearch(value){return value.trim().toLocaleLowerCase('vi').normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function clearMistakeSelection(){mistakeSelection=[];}
function renderKeepScroll(){const position=window.scrollY;render();window.scrollTo(0,position);}
function recordWrong(id,mode){const m=state.mistakes[id];state.mistakes[id]={count:Math.min(Number.MAX_SAFE_INTEGER,(m?.count||0)+1),lastWrong:Date.now(),mastered:false,mode};}
function setMastered(id,mastered){if(!BYID[id]||!state.mistakes[id])return;state.mistakes[id].mastered=mastered;mistakeSelection=mistakeSelection.filter(x=>x!==id);save();renderKeepScroll();toast(mastered?'Đã nắm vững. Lịch sử sai vẫn được giữ.':'Đã đưa từ trở lại danh sách cần luyện.');}
function mistakesEntry(scope='all'){const count=mistakeWords(scope).length;return `<button class="lesson mistakes-entry" data-action="open-mistakes" data-scope="${scope}"><div class="lesson-icon">${icon('layers')}</div><div class="lesson-main"><h3>Từ hay sai</h3><p>${count?`${count} từ cần luyện · Ôn theo cách của bạn`:'Ghi nhớ những từ bạn từng trả lời sai'}</p></div>${icon('chevron','chevron')}</button>`;}
function mistakeRow(w){const m=state.mistakes[w.id],l=LESSONS.find(x=>x.id===w.lesson),date=new Date(m.lastWrong).toLocaleString('vi-VN',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'});return `<article class="card mistake-item" data-word-id="${w.id}"><div class="mistake-top">${m.mastered?'':`<label class="mistake-check"><input type="checkbox" data-action="select-mistake" data-id="${w.id}" aria-label="Chọn ${esc(w.text)}" ${mistakeSelection.includes(w.id)?'checked':''}></label>`}<button class="word-info" data-action="word" data-id="${w.id}"><b>${esc(w.text)}</b><span>${[w.pron,w.meaning].filter(Boolean).map(esc).join(' · ')}</span></button>${audioButton(w.id)}</div><p class="small muted">${esc(l?.short||languageName(w.lang))}</p><div class="mistake-meta"><span class="mistake-count">Sai ${m.count} lần</span><span class="small muted">Lần gần nhất: ${esc(date)}</span></div><div class="mistake-actions">${m.mastered?`<button class="secondary" data-action="restore-mistake" data-id="${w.id}">Đưa về cần luyện</button>`:`<button class="secondary" data-action="review-mistake" data-id="${w.id}">${icon('book')}Luyện từ này</button><button class="link-button" data-action="master-mistake" data-id="${w.id}">${icon('check')}Đã nắm vững</button>`}</div></article>`;}
function mistakesPage(){const words=visibleMistakes(),selected=words.filter(w=>mistakeSelection.includes(w.id)),active=mistakeStatus==='active';return `<div class="page-head">${backButton('Trang chủ')}<h1>Từ hay sai</h1><p>Ưu tiên từ sai nhiều nhất. Trả lời đúng vẫn giữ lịch sử để bạn theo dõi.</p></div><div class="pillbar" aria-label="Ngôn ngữ của từ hay sai">${[['all','Tất cả'],['en','Tiếng Anh'],['zh','Tiếng Hoa']].map(([v,t])=>`<button class="pill ${mistakeScope===v?'active':''}" data-action="mistake-scope" data-scope="${v}" aria-pressed="${mistakeScope===v}">${t}</button>`).join('')}</div>${mistakeScope==='zh'||mistakeScope==='en'?coursePills()+bookPills():''}<div class="pillbar">${[['active','Cần luyện'],['mastered','Đã nắm vững']].map(([v,t])=>`<button class="pill ${mistakeStatus===v?'active':''}" data-action="mistake-status" data-status="${v}">${t}</button>`).join('')}</div><label class="search">${icon('search')}<input id="mistake-search" value="${esc(mistakeSearch)}" placeholder="Tìm từ, nghĩa hoặc pinyin…" aria-label="Tìm từ hay sai" autocomplete="off"></label><p class="filter-count">${words.length} từ theo bộ lọc${active&&selected.length?` · Đã chọn ${selected.length}`:''}</p>${active&&words.length?`<div class="card mistake-toolbar"><label for="mistake-mode">Cách luyện</label><select id="mistake-mode" aria-label="Cách luyện từ hay sai">${[['meaning','Chọn nghĩa đúng'],['reverse','Nhớ từ qua nghĩa'],['listening','Nghe và nhận diện'],['typing','Nhập từ'],['cards','Học thẻ']].map(([v,t])=>`<option value="${v}" ${mistakeMode===v?'selected':''}>${t}</option>`).join('')}</select><button class="primary" data-action="review-mistakes" data-selection="all">Luyện tất cả (${words.length}) ${icon('arrow')}</button><button class="secondary" data-action="review-mistakes" data-selection="selected" ${selected.length?'':'disabled'}>Luyện ${selected.length} từ đã chọn</button><button class="link-button" data-action="select-visible-mistakes">${selected.length===words.length?'Bỏ chọn tất cả':'Chọn tất cả từ đang hiển thị'}</button></div>`:''}<div class="stack">${words.length?words.map(mistakeRow).join(''):`<div class="card empty">${mistakeSearch?'Không tìm thấy từ phù hợp.':active?'Chưa có từ cần luyện trong mục này. Những từ trả lời sai khi luyện tập sẽ được lưu ở đây.':'Chưa có từ được đánh dấu nắm vững trong mục này.'}</div>`}</div>${!active?'<p class="notice">Lịch sử sai vẫn được giữ. Chọn “Đưa về cần luyện” khi bạn muốn ôn lại một từ.</p>':''}`;}
function toast(message){const el=$('#toast');el.textContent=message;el.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove('show'),3500);}
function stopAudio(){if(window.Android)Android.stop();if(browserAudio){browserAudio.pause();browserAudio=null;}}
function playWord(id){
 if(!BYID[id]&&!PINYIN_AUDIO.has(id))return;
 if(window.Android){Android.play(id,state.settings.slow);return;}
 stopAudio();browserAudio=new Audio(`audio/${id}.mp3`);browserAudio.playbackRate=state.settings.slow?.78:1;
 browserAudio.play().catch(()=>toast('Chưa phát được âm thanh. Hãy thử lại.'));
}
window.audioFailed=()=>toast('Không phát được âm thanh. Hãy thử lại.');
function applyTheme(){document.body.classList.toggle('dark',state.settings.dark);if(window.Android)Android.theme(state.settings.dark);}
function nav(){return `<nav class="nav" aria-label="Điều hướng">${[['home','home','Trang chủ'],['library','book','Bài học'],['words','layers','Kho từ'],['stats','chart','Tiến độ'],['settings','settings','Cài đặt']].map(([p,i,t])=>`<button data-action="nav" data-page="${p}" class="${page===p||(p==='library'&&page==='lesson')?'selected':''}">${icon(i)}<span>${t}</span></button>`).join('')}</nav>`;}
function audioButton(id){return `<button class="iconbtn audio" data-action="audio" data-id="${id}" aria-label="Nghe phát âm">${icon('sound')}</button>`;}
function languagePills(){return `<div class="pillbar"><button class="pill ${lang==='en'?'active':''}" data-action="lang" data-lang="en">Tiếng Anh</button><button class="pill ${lang==='zh'?'active':''}" data-action="lang" data-lang="zh">Tiếng Hoa</button></div>`;}
function backButton(text='Quay lại'){return `<button class="back" data-action="back">${icon('back')}${text}</button>`;}
function home(){
 const count=todayCount(),goal=state.settings.goal;
 return `<div class="topbar"><div class="brand"><b>lingo</b><small>SỔ TỪ VỰNG CỦA BẠN</small></div><button class="iconbtn avatar" data-action="nav" data-page="stats" aria-label="Xem chuỗi ngày học">${icon('flame')}</button></div>
 <div class="welcome"><div class="eyebrow">Mỗi ngày một bước tiến</div><h1 style="margin-top:8px">Hôm nay, học gì nhỉ?</h1><p>Chọn ngôn ngữ và bắt đầu hành trình của bạn.</p></div>
 <div class="card goal-card"><div class="goal-ring" style="--pct:${Math.min(100,count/goal*100)}%"><span>${Math.min(count,goal)}/${goal}</span></div><div><h3>${count>=goal?'Bạn đã đạt mục tiêu hôm nay!':'Một chút mỗi ngày, nhớ lâu hơn'}</h3><p>${count} lượt ôn hôm nay · Mục tiêu ${goal} lượt</p><button class="link-button" data-action="nav" data-page="settings">Điều chỉnh mục tiêu ${icon('chevron','chevron')}</button></div></div>
 <div class="section-head"><h2>Chọn ngôn ngữ</h2><span>2 hành trình</span></div><div class="stack languages">${['en','zh'].map(l=>{
 const words=WORDS.filter(w=>w.lang===l),done=learned(words),lesson=LESSONS.find(x=>x.id===state.last[l]);
 return `<button class="language-card ${l}" data-action="open-language" data-lang="${l}"><div class="lang-top"><div class="language-symbol">${l==='en'?'Aa':'汉'}</div><div><h2>${languageName(l)}</h2><p>${l==='en'?'Global Success · Lớp 1–11':'HSK 2–6 · HSK 3.0 · Khẩu ngữ'}</p></div></div><span class="badge">${LESSONS.filter(x=>x.lang===l&&x.kind==='unit').length} ${l==='en'?'Unit':'bài'} · ${words.length} từ vựng</span><div class="progress"><i style="width:${percentage(done,words.length)}%"></i></div><div class="row between small muted"><span>${done} từ đã học</span><span>${percentage(done,words.length)}%</span></div><div class="continue"><span>${l==='zh'?'Chọn HSK hiện có · HSK 3.0 · Khẩu ngữ':lesson?'Học tiếp · '+esc(lesson.short):'Khám phá bài học'}</span>${icon('arrow')}</div></button>`;
 }).join('')}</div>${mistakesEntry()}${dueWords().length?`<div class="review-banner"><div><b>${dueWords().length} từ đến hạn ôn</b><span>Củng cố những từ bạn đã học</span></div><button data-action="review" data-lang="all">Ôn ngay</button></div>`:''}<div class="offline-note">${icon('offline')}Từ vựng và giọng đọc có sẵn · Học ngoại tuyến</div>`;
}
function lessonTile(l){const words=lessonWords(l.id),n=learned(words);return `<button class="lesson" data-action="lesson" data-id="${l.id}"><div class="lesson-icon">${esc(l.symbol||l.number||'↻')}</div><div class="lesson-main"><div class="eyebrow">${esc(l.short)}</div><h3>${esc(l.title)}</h3><p>${words.length} ${l.level==='spoken'?'mục':'từ'} · ${n} đã học${dueWords(l.lang).filter(w=>l.words.includes(w.id)).length?' · Có từ cần ôn':''}</p><div class="progress"><i style="width:${percentage(n,words.length)}%"></i></div></div>${icon('chevron','chevron')}</button>`;}
function library(){
 const filtered=LESSONS.filter(l=>inCourse(l)&&l.kind===({units:'unit',review:'review',tests:'test'}[section]||'unit'));
 return `<div class="page-head">${backButton('Trang chủ')}<h1>${languageName(lang)}</h1><p>${lang==='en'?`Từ vựng theo sách Global Success lớp ${enGrade}`:hskLevel==='intensive5'?'HSK 5 · Luyện chuyên sâu · Từ vựng theo sách':hskLevel==='han'?`Giáo trình Hán ngữ · ${HAN_BOOKS.find(([id])=>id===hanBook)[1]} · Từ vựng theo bài`:hskLevel==='office'?'Giáo trình chuẩn tiếng Trung công sở · Từ vựng theo bài':hskLevel==='boya'?`Boya · ${BOYA_BOOKS.find(([id])=>id===boyaBook)[1]} · Từ vựng theo bài`:hskLevel==='hsk30'?`New HSK Course · HSK 3.0 · ${HSK30_BOOKS.find(([id])=>id===hsk30Book)[1]} · Từ vựng theo bài`:hskLevel==='spoken'?'Hán ngữ khẩu ngữ cấp tốc · Từ vựng và mẫu câu theo bài':selectedBook()==='legacy'?'Bài học biên soạn từ 13 đề HSK 4':`Giáo trình chuẩn HSK ${selectedBook()} · Từ mới theo từng bài`}</p></div>${languagePills()}${lang==='zh'?pinyinEntry():''}${coursePills()}${bookPills()}${courseNotice()}${state.lastCourses[courseKey()]?`<button class="secondary" style="margin-bottom:16px" data-action="lesson" data-id="${esc(state.lastCourses[courseKey()])}">${icon('arrow')}Học tiếp ${esc(LESSONS.find(l=>l.id===state.lastCourses[courseKey()]).short)}</button>`:''}<div class="pillbar"><button class="pill ${section==='units'?'active':''}" data-action="section" data-section="units">${lang==='en'?`${LESSONS.filter(l=>inCourse(l)&&l.kind==='unit').length} Unit`:hskLevel!==4||hskBook!=='legacy'?'Theo bài giáo trình':'Theo chủ đề'}</button>${lang==='zh'&&(hskLevel!==4||hskBook!=='legacy')?'':`<button class="pill ${section===(lang==='en'?'review':'tests')?'active':''}" data-action="section" data-section="${lang==='en'?'review':'tests'}">${lang==='en'?'Ôn tập Review':'Theo đề HSK'}</button>`}</div><div class="stack">${filtered.map(lessonTile).join('')}</div>`;
}
function wordRow(w){const p=state.progress[w.id];return `<div class="word-row"><span class="word-status ${p?.reps?'learned':''}" title="${p?.reps?'Đã học':'Chưa học'}"></span><button class="word-info" data-action="word" data-id="${w.id}"><b>${esc(w.text)}</b><span>${[w.pron,w.meaning].filter(Boolean).map(esc).join(' · ')}</span></button>${audioButton(w.id)}</div>`;}
function lessonPage(){const l=LESSONS.find(x=>x.id===lessonId);if(!l)return library();const words=studyLessonWords(l.id),newCount=words.filter(w=>!state.progress[w.id]?.reps).length,reviewCount=words.filter(w=>state.progress[w.id]?.due<=Date.now()).length;
 return `<div class="page-head">${backButton('Danh sách bài')}<div class="card hero-lesson" style="margin-top:13px"><div class="eyebrow">${esc(l.short)}</div><h2>${esc(l.title)}</h2><p>${esc(l.description)}</p><div class="progress"><i style="width:${percentage(learned(words),words.length)}%"></i></div><p>${learned(words)}/${words.length} ${l.level==='spoken'&&spokenSection==='phrases'?'câu':'từ'} đã học · ${reviewCount} đến hạn ôn</p></div></div>
 ${l.notice?`<div class="notice">${esc(l.notice)}</div>`:''}${spokenTabs(l)}<div class="actions"><button class="primary" data-action="learn" data-mode="new">${icon('book')} ${newCount?`${l.level==='spoken'&&spokenSection==='phrases'?'Học mẫu câu mới':'Học từ mới'} · ${newCount}`:'Học lại toàn bộ bài'}</button><div class="two"><button class="secondary" data-action="learn" data-mode="due">${icon('clock')}Ôn đến hạn (${reviewCount})</button><button class="secondary" data-action="quiz-menu">${icon('layers')}Luyện tập</button></div></div><div class="section-head"><h2>${l.level==='spoken'&&spokenSection==='phrases'?'Mẫu câu giao tiếp':'Từ vựng trong bài'}</h2><span>${words.length} ${l.level==='spoken'&&spokenSection==='phrases'?'câu':'từ'}</span></div><div class="card list-panel">${words.map(wordRow).join('')}</div><p class="source">${esc(l.source)}</p>`;
}
function studyLessonWords(id){const words=lessonWords(id);return words.filter(w=>w.level!=='spoken'||(spokenSection==='phrases'?w.itemKind==='phrase':w.itemKind!=='phrase'));}
function spokenTabs(l){return l.level==='spoken'?`<div class="pillbar" aria-label="Nội dung bài khẩu ngữ">${[['vocabulary','Từ vựng'],['phrases','Mẫu câu giao tiếp']].map(([v,t])=>`<button class="pill ${spokenSection===v?'active':''}" data-action="spoken-section" data-section="${v}" aria-pressed="${spokenSection===v}">${t}</button>`).join('')}</div>`:'';}
function wordsPage(){let words=WORDS.filter(inCourse);const q=search.trim().toLocaleLowerCase('vi').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 if(q)words=words.filter(w=>[w.text,w.meaning,w.pron].join(' ').toLocaleLowerCase('vi').normalize('NFD').replace(/[\u0300-\u036f]/g,'').includes(q));
 if(wordFilter==='saved')words=words.filter(w=>state.favorites.includes(w.id));if(wordFilter==='new')words=words.filter(w=>!state.progress[w.id]?.reps);if(wordFilter==='due')words=words.filter(w=>state.progress[w.id]?.due<=Date.now());
 return `<div class="page-head"><div class="eyebrow">Từ điển nhỏ của bạn</div><h1>Kho từ vựng</h1><p>Tìm từ, nghe phát âm và lưu những từ cần nhớ.</p></div>${languagePills()}${coursePills()}${bookPills()}${courseNotice()}${mistakesEntry(lang==='en'?'en':'zh')}<label class="search">${icon('search')}<input id="search" value="${esc(search)}" placeholder="Tìm từ, nghĩa hoặc pinyin…" aria-label="Tìm từ vựng" autocomplete="off"></label><div class="pillbar">${[['all','Tất cả'],['saved','Đã lưu'],['new','Chưa học'],['due','Cần ôn']].map(([v,t])=>`<button class="pill ${wordFilter===v?'active':''}" data-action="filter" data-filter="${v}">${t}</button>`).join('')}</div><p class="filter-count">${words.length} từ phù hợp</p><div class="card list-panel" id="word-results">${words.length?words.map(wordRow).join(''):'<div class="empty">Chưa có từ phù hợp.</div>'}</div>`;
}
function detailPage(){const w=BYID[currentWord];return `${backButton(lastDetail==='words'?'Kho từ vựng':lastDetail==='mistakes'?'Từ hay sai':'Từ vựng trong bài')}<div class="word-detail">${wordCard(w,true,true)}</div><button class="secondary" data-action="review-word" data-id="${w.id}">${icon('book')}Ôn từ này</button>`;}
function wordCard(w,reveal,detail=false){return `<div class="card study-card ${w.itemKind==='phrase'?'spoken-phrase':''}">${detail?`<button class="favorite ${state.favorites.includes(w.id)?'saved':''}" data-action="favorite" data-id="${w.id}" aria-label="${state.favorites.includes(w.id)?'Bỏ lưu từ':'Lưu từ'}">${icon('star')}</button>`:''}<div class="eyebrow">${w.lang==='en'?`Tiếng Anh · Lớp ${englishGrade(w)}`:w.level==='spoken'?(w.itemKind==='phrase'?'Khẩu ngữ · Mẫu câu giao tiếp':'Khẩu ngữ · Từ vựng'):w.level==='intensive5'?'HSK 5 · Luyện chuyên sâu':w.level==='han'?`Hán ngữ · ${HAN_BOOKS.find(([id])=>id===itemBook(w))[1]} · 汉语词汇`:w.level==='office'?'Tiếng Trung công sở · 商务汉语':w.level==='boya'?`Boya · ${BOYA_BOOKS.find(([id])=>id===itemBook(w))[1]} · 汉语词汇`:w.level==='hsk30'?`HSK 3.0 · Cấp ${itemBook(w).replace('hsk30-','')} · 汉语词汇`:w.level===5?`HSK ${itemBook(w)} · 汉语词汇`:w.course?`HSK ${w.course} · 汉语词汇`:'HSK 4 · 汉语词汇'}</div><div class="word">${esc(w.text)}</div>${w.lang==='en'||reveal?(w.pron?`<div class="pronunciation">${esc(w.pron)}</div>`:''):'<div class="pronunciation">Đoán cách đọc và nghĩa</div>'}${audioButton(w.id)}${w.audioContext?`<p class="small muted">${esc(w.audioContext)}</p>`:''}${reveal?`<div class="meaning">${esc(w.meaning)}</div><div class="type-tag">${esc(w.pos)}</div>${w.example?`<div class="example">${w.exampleKind==='title'?'<div class="eyebrow">Trích tiêu đề bài</div>':w.exampleKind==='exercise-completed'?'<div class="eyebrow">Câu bài tập đã điền đáp án</div>':''}<b>${esc(w.example)}</b>${w.examplePron?`<p class="small muted">${esc(w.examplePron)}</p>`:''}<p class="translation">${esc(w.translation)}</p></div>`:''}${w.exampleNote?`<p class="notice">${esc(w.exampleNote)}</p>`:''}<p class="source">${esc(w.source)}</p>`:''}</div>`;}
function shuffle(array){const out=[...array];for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]];}return out;}
function startStudy(words,mode='cards',label='Ôn tập',context='lesson'){
 if(!words.length){toast('Chưa có từ đến hạn ôn trong mục này.');return;}
 stopAudio();study={queue:mode==='cards'?[...words]:shuffle(words),index:0,reveal:false,mode,label,context,correct:0,wrongIds:[],answered:false,choice:null,options:null};page='study';render();
}
function quizMenu(){const l=LESSONS.find(x=>x.id===lessonId);return `<div class="page-head">${backButton('Về bài học')}<h1>Luyện tập</h1><p>${esc(l.title)} · Chọn cách bạn muốn luyện</p></div><div class="stack">${[['meaning','Chọn nghĩa đúng','Nhìn từ và chọn nghĩa tiếng Việt.','book'],['reverse','Nhớ từ qua nghĩa','Chọn từ phù hợp với nghĩa cho trước.','layers'],['listening','Nghe và nhận diện','Nghe phát âm rồi chọn từ đúng.','sound'],['typing',lang==='en'?'Luyện chính tả':'Nhập chữ Hán','Nhìn nghĩa và nhập từ bằng bàn phím.','settings']].map(([mode,title,desc,i])=>`<button class="lesson" data-action="start-quiz" data-mode="${mode}"><div class="lesson-icon">${icon(i)}</div><div class="lesson-main"><h3>${title}</h3><p>${desc}</p></div>${icon('chevron','chevron')}</button>`).join('')}</div>`;}
function makeOptions(w){const pool=shuffle(WORDS.filter(x=>x.lang===w.lang&&(x.lang!=='en'||englishGrade(x)===englishGrade(w))&&(x.lang!=='zh'||(x.level||4)===(w.level||4)&&itemBook(x)===itemBook(w))&&(w.level!=='spoken'||x.itemKind===w.itemKind)&&x.text!==w.text&&x.id!==w.id&&x.meaning!==w.meaning));return shuffle([w,...pool.slice(0,3)]);}
function studyPage(){
 if(study.index>=study.queue.length)return donePage();
 const w=study.queue[study.index];lang=w.lang;if(lang==='en')enGrade=englishGrade(w);if(lang==='zh'){hskLevel=w.level||4;selectItemBook(w);}
 const header=`<div class="study-top"><button class="iconbtn" data-action="exit-study" aria-label="Thoát lượt học">${icon('close')}</button><span>${esc(study.label)}</span><b class="small">${study.index+1}/${study.queue.length}</b></div><div class="progress"><i style="width:${percentage(study.index,study.queue.length)}%"></i></div>`;
 if(study.mode==='cards')return `${header}${wordCard(w,study.reveal)}<button class="speed-toggle ${state.settings.slow?'active':''}" data-action="slow">${icon('sound')}Giọng đọc ${state.settings.slow?'chậm':'bình thường'} · Bấm để đổi</button>${study.reveal?`<p class="hint">Bạn nhớ từ này ở mức nào?</p><div class="ratings">${[['again','Quên','10 phút'],['hard','Khó','1 ngày'],['good','Nhớ','Giãn lịch ôn'],['easy','Dễ','Ôn xa hơn']].map(([v,t,d])=>`<button class="rating" data-action="rate" data-rating="${v}">${t}<small>${d}</small></button>`).join('')}</div>`:`<p class="hint">Thử nhớ nghĩa trước khi mở thẻ nhé.</p><button class="primary" data-action="reveal">Hiện nghĩa ${icon('arrow')}</button>`}`;
 const mode=study.mode;
 if(!study.options)study.options=makeOptions(w);
 const prompt=mode==='meaning'?w.text:mode==='listening'?'Nghe và chọn từ đúng':w.meaning;
 const question=`<div class="card study-card ${w.itemKind==='phrase'?'spoken-phrase':''}" style="min-height:210px"><div class="eyebrow">${mode==='typing'?'Nhập từ phù hợp':'Chọn một đáp án'}</div><div class="word" style="font-size:${mode==='meaning'&&lang==='zh'?42:27}px">${esc(prompt)}</div>${mode==='listening'?audioButton(w.id):''}</div>`;
 const answer=mode==='typing'?`<input class="answer-input" id="typed-answer" aria-label="Nhập từ trả lời" placeholder="${lang==='en'?'Nhập từ tiếng Anh…':'Nhập chữ Hán giản thể…'}" autocapitalize="off" autocomplete="off" spellcheck="false" ${study.answered?'disabled':''}><button class="primary" data-action="check-typing" ${study.answered?'disabled':''}>Kiểm tra</button>`:study.options.map(o=>`<button class="choice ${study.answered?(o.id===w.id?'correct':o.id===study.choice?'wrong':''):''}" data-action="answer" data-id="${o.id}" ${study.answered?'disabled':''}>${esc(mode==='meaning'?o.meaning:o.text)}</button>`).join('');
 return `${header}${question}${answer}${study.answered?`<div class="feedback"><b>${study.choice===w.id?'Chính xác!':'Mình cùng ghi nhớ lại nhé.'}</b><p style="margin-top:8px">${[w.text,w.pron].filter(Boolean).map(esc).join(' · ')}<br>${esc(w.meaning)}</p><div style="margin-top:10px">${audioButton(w.id)}</div></div><button class="primary" data-action="next-question">${study.index===study.queue.length-1?'Xem kết quả':'Câu tiếp theo'} ${icon('arrow')}</button>`:''}`;
}
function markRated(id,rating){
 const p=state.progress[id]||{interval:0,reps:0,lapses:0};let interval;
 if(rating==='again')interval=10/1440;else if(rating==='hard')interval=1;else if(rating==='good')interval=p.reps?Math.max(2,Math.ceil(p.interval*2)):2;else interval=p.reps?Math.max(4,Math.ceil(p.interval*3)):4;
 interval=Math.min(365,interval);
 state.progress[id]={interval,due:Date.now()+interval*86400000,reps:p.reps+1,lapses:p.lapses+(rating==='again'?1:0),last:localDay()};
 state.daily[localDay()]=(state.daily[localDay()]||0)+1;save();
}
function donePage(){const quiz=study.mode!=='cards',wrong=study.wrongIds.map(id=>BYID[id]).filter(Boolean),destination=study.context==='mistakes'?'Về Từ hay sai':study.context==='lesson'?'Về bài học':'Hoàn tất';return `<div class="done"><div class="big-symbol">${icon('trophy')}</div><div class="eyebrow">Một bước tiến mới</div><h1 style="margin-top:10px">Bạn làm tốt lắm!</h1><p>${quiz?`Bạn trả lời đúng ${study.correct}/${study.queue.length} câu. Các từ đã được cập nhật lịch ôn.`:`Đã ôn ${study.queue.length} từ. App đã lưu tiến độ và lên lịch ôn tiếp.`}</p></div><div class="stats-grid"><div class="card stat"><strong>${study.queue.length}</strong><span>${quiz?'Câu luyện tập':'Từ vừa ôn'}</span></div><div class="card stat"><strong>${quiz?study.queue.length-study.correct:streak()}</strong><span>${quiz?'Câu trả lời sai':'Ngày học liên tiếp'}</span></div></div>${quiz?(wrong.length?`<div class="section-head"><h2>Từ cần luyện lại</h2><span>${wrong.length} từ</span></div><div class="card list-panel">${wrong.map(w=>`<div class="word-row"><div class="word-info"><b>${esc(w.text)}</b><span>${[w.pron,w.meaning].filter(Boolean).map(esc).join(' · ')}</span></div>${audioButton(w.id)}</div>`).join('')}</div><div class="notice">Những từ này đã được lưu vào Từ hay sai. Luyện đúng sẽ giữ lịch sử; bạn có thể đánh dấu “Đã nắm vững” khi tự tin.</div><button class="primary" data-action="retry-wrong">Luyện lại câu sai (${wrong.length}) ${icon('arrow')}</button>`:'<p class="notice">Không có câu sai trong lượt này. Lịch sử sai ở các lượt trước vẫn được giữ.</p>')+`<button class="secondary" style="margin-top:12px" data-action="open-mistakes" data-scope="all">${icon('layers')}Mở Từ hay sai</button>`:''}<button class="${quiz?'secondary':'primary'}" style="margin-top:12px" data-action="exit-study">${destination} ${icon('arrow')}</button>`;}
function statsPage(){const words=WORDS.filter(inCourse),n=learned(words),due=dueWords(lang,lang==='zh'?hskLevel:null,selectedBook()).length;const days=[];for(let i=6;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);days.push({label:d.getDate()+'/'+(d.getMonth()+1),value:state.daily[localDay(d)]||0});}const max=Math.max(...days.map(x=>x.value),state.settings.goal);
 return `<div class="page-head"><div class="eyebrow">Tích lũy từng ngày</div><h1>Tiến độ của bạn</h1><p>${streak()} ngày học liên tiếp · ${todayCount()} lượt ôn hôm nay</p></div>${languagePills()}${coursePills()}${bookPills()}${courseNotice()}<div class="stats-grid">${[[n,'Từ đã học','book'],[due,'Từ đến hạn ôn','clock'],[words.length-n,'Từ chưa học','layers'],[percentage(n,words.length)+'%','Tiến độ học từ','chart']].map(([v,t,i])=>`<div class="card stat">${icon(i)}<strong>${v}</strong><span>${t}</span></div>`).join('')}</div><div class="card"><h3>7 ngày gần đây</h3><p class="small muted">Lượt ôn của cả hai ngôn ngữ</p><div class="daily-bars">${days.map(x=>`<div class="day-bar"><b>${x.value}</b><i style="height:${Math.max(4,x.value/max*65)}px"></i><span>${x.label}</span></div>`).join('')}</div></div>${due?`<button class="primary" style="margin-top:18px" data-action="review" data-lang="${lang}">Ôn ${due} từ đến hạn ${icon('arrow')}</button>`:''}<div class="section-head"><h2>Theo bài học</h2></div><div class="stack">${LESSONS.filter(l=>inCourse(l)&&l.kind==='unit').map(lessonTile).join('')}</div>`;
}
function settingsPage(){return `<div class="page-head"><div class="eyebrow">Theo cách của bạn</div><h1>Cài đặt</h1><p>Một không gian học thoải mái và riêng tư.</p></div><div class="card"><div class="setting-row"><div><b>Giao diện tối</b><p>Dịu mắt khi học buổi tối</p></div><button class="toggle ${state.settings.dark?'on':''}" data-action="dark" aria-label="Giao diện tối" aria-pressed="${state.settings.dark}"><span></span></button></div><div class="setting-row"><div><b>Đọc chậm</b><p>Giảm tốc độ, giữ nguyên cao độ giọng</p></div><button class="toggle ${state.settings.slow?'on':''}" data-action="slow" aria-label="Đọc chậm" aria-pressed="${state.settings.slow}"><span></span></button></div><div class="setting-row"><div><b>Mục tiêu mỗi ngày</b><p>Số lượt ôn từ vựng</p></div><select id="daily-goal" aria-label="Mục tiêu mỗi ngày">${[5,10,15,20,30].map(n=>`<option value="${n}" ${state.settings.goal===n?'selected':''}>${n} lượt</option>`).join('')}</select></div></div><div class="section-head"><h2>Sao lưu tiến độ</h2></div><div class="stack"><button class="secondary" data-action="export">${icon('download')}Xuất bản sao lưu</button><button class="secondary" data-action="import">${icon('upload')}Khôi phục từ bản sao lưu</button></div><div class="notice">Bản sao lưu gồm tiến độ, từ đã lưu, lịch sử trả lời sai và cài đặt. Khôi phục sẽ thay thế tiến độ hiện tại sau khi bạn xác nhận. Nên sao lưu trước khi đổi điện thoại hoặc gỡ app.</div><div class="section-head"><h2>Về Lingo</h2><span>Phiên bản 1.16.0</span></div><div class="card stack"><div><b>Tiếng Anh</b><p class="small muted">Từ vựng Global Success lớp 1–11 theo từng Unit. Lớp 1–5 lấy từ trọng tâm trong sách học sinh và một số mục bổ sung từ sách bài tập, kèm nghĩa và giọng đọc. Lớp 10–11 lấy từ Glossary cuối sách, chưa bổ sung IPA và câu ví dụ. Câu ví dụ tiếng Anh hiện có ở lớp 7.</p></div><div><b>Tiếng Hoa</b><p class="small muted">Chữ giản thể, pinyin và nghĩa tiếng Việt. HSK 5 · Luyện chuyên sâu đã có 81 Unit từ vựng của sách 词汇精讲精练; các sách còn lại đang xử lý. Hán ngữ gồm 6 quyển, Công sở gồm 22 bài; từ vựng chia theo bài, có trang nguồn và giọng đọc ngoại tuyến. Các mục mới chưa có câu ví dụ. Boya có nhóm riêng gồm Sơ cấp, Trước trung cấp và Cao cấp, mỗi bộ hai tập; từ vựng chia theo bài và lưu tiến độ riêng. Cao cấp tập 2 có dữ liệu một phần do PDF hỏng chữ. HSK 3.0 có nhóm riêng gồm cấp 1, 2, 3 và hai tập cấp 4 theo New HSK Course; tiến độ được lưu riêng với bộ sách đang có. Từ và câu nguồn được đối chiếu với 13 PDF đề HSK 4 đã cung cấp; đây không phải danh sách đầy đủ mọi từ HSK 4. Giáo trình HSK 2 và HSK 3 có từ vựng theo từng bài, kèm pinyin và trang nguồn. Giáo trình HSK 4.1 và 4.2 được chia thành 20 bài theo sách. Khẩu ngữ gồm Nhập môn và Cơ sở (mỗi bộ hai tập), Trung cấp và Nâng cao (提高篇), có từ vựng và mẫu câu giao tiếp theo từng bài. HSK 5.1, 5.2, 6.1 và 6.2 được chia theo từng bài giáo trình, có câu ví dụ trích từ sách và trang nguồn.</p></div><div><b>Giọng đọc ngoại tuyến</b><p class="small muted">Âm thanh tổng hợp cho từng từ được đóng gói sẵn. Không cần tải giọng đọc, không cần tài khoản hay kết nối mạng. Câu ví dụ của các bộ HSK hiện hiển thị bằng chữ. Mẫu câu trong mục Khẩu ngữ có giọng đọc riêng.</p></div></div>`;}
function render(){applyTheme();let body;switch(page){case'home':body=home();break;case'library':body=library();break;case'pinyin':body=pinyinPage();break;case'pinyin-quiz':body=pinyinQuiz();break;case'lesson':body=lessonPage();break;case'words':body=wordsPage();break;case'mistakes':body=mistakesPage();break;case'detail':body=detailPage();break;case'quiz-menu':body=quizMenu();break;case'study':body=studyPage();break;case'stats':body=statsPage();break;case'settings':body=settingsPage();break;default:page='home';body=home();}
 $('#app').innerHTML=`<main class="screen ${page==='home'?'home-screen':''} ${lang==='zh'&&page!=='home'?'zh-tone':''} ${page==='study'?'study-screen':''}">${body}</main>${['study','detail','quiz-menu','pinyin-quiz'].includes(page)?'':nav()}`;
 window.scrollTo(0,0);
}
function openLesson(id){const l=LESSONS.find(x=>x.id===id);if(!l)return;lessonId=id;spokenSection='vocabulary';lang=l.lang;if(lang==='en'){enGrade=englishGrade(l);state.lastCourses[courseKey()]=id;}if(lang==='zh'){hskLevel=l.level||4;selectItemBook(l);state.lastCourses[courseKey()]=id;}state.last[lang]=id;save();page='lesson';render();}
function back(){if(page==='home')return false;if(page==='pinyin-quiz'){stopAudio();pinyinRound=null;page='pinyin';}else if(page==='pinyin'){stopAudio();page='library';}else if(page==='study'){if(study.index<study.queue.length&&!confirm('Thoát lượt học? Tiến độ các từ đã trả lời vẫn được lưu.'))return true;stopAudio();page=study.context;study=null;}else if(page==='detail')page=lastDetail;else if(page==='quiz-menu')page='lesson';else if(page==='lesson')page='library';else page='home';render();return true;}
window.handleBack=back;
function backup(){return JSON.stringify({...state,app:'Lingo',exportedAt:new Date().toISOString()},null,2);}
window.receiveBackup=raw=>{try{const proposed=validateState(JSON.parse(raw));if(!confirm('Khôi phục bản sao lưu và thay thế tiến độ hiện tại?'))return;state=proposed;clearMistakeSelection();save();render();toast('Đã khôi phục tiến độ.');}catch(e){toast('Bản sao lưu không hợp lệ hoặc không tương thích.');}};
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-action]');if(!el||el.disabled)return;const a=el.dataset.action;
 switch(a){
 case'open-pinyin':pinyinTab='initial';page='pinyin';render();break;
 case'pinyin-tab':stopAudio();pinyinTab=el.dataset.tab;renderKeepScroll();break;
 case'pinyin-start':startPinyinRound(shuffle(PINYIN_PAIRS).map(options => ({
  options:shuffle(options), target:shuffle(options)[0]
 })));break;
 case'pinyin-answer':{
  const question=pinyinRound?.questions[pinyinRound.index];
  if(!question||pinyinRound.choice||!question.options.some(sample=>sample.id===el.dataset.id))break;
  pinyinRound.choice=el.dataset.id;
  if(pinyinRound.choice!==question.target.id)pinyinRound.wrong.push(question);
  renderKeepScroll();
  break;
 }
 case'pinyin-next':
  if(!pinyinRound?.choice)break;
  stopAudio();pinyinRound.index++;pinyinRound.choice=null;render();break;
 case'pinyin-retry':
  if(pinyinRound?.wrong.length){
   stopAudio();
   startPinyinRound(shuffle(pinyinRound.wrong).map(question=>({...question,options:shuffle(question.options)})));
  }
  break;
 case'nav':stopAudio();page=el.dataset.page;search='';render();break;
 case'open-language':lang=el.dataset.lang;section='units';if(lang==='en'&&state.last[lang])openLesson(state.last[lang]);else{page='library';render();}break;
 case'en-grade':{const grade=Number(el.dataset.grade);if(!ENGLISH_GRADES.includes(grade))break;enGrade=grade;clearMistakeSelection();search='';section='units';render();break;}
 case'hsk-book':clearMistakeSelection();if(hskLevel==='intensive5')intensiveBook=el.dataset.book;else if(hskLevel==='han')hanBook=el.dataset.book;else if(hskLevel==='office'){}else if(hskLevel==='boya')boyaBook=el.dataset.book;else if(hskLevel==='hsk30')hsk30Book=el.dataset.book;else if(hskLevel==='spoken')spokenBook=el.dataset.book;else if(hskLevel===6)hsk6Book=el.dataset.book;else if(hskLevel===5)hsk5Book=el.dataset.book;else hskBook=el.dataset.book;section='units';search='';render();break;
 case'hsk-level':clearMistakeSelection();hskLevel=['spoken','hsk30','boya','han','office','intensive5'].includes(el.dataset.level)?el.dataset.level:el.dataset.level==='legacy'?lastLegacyLevel:Number(el.dataset.level);if(typeof hskLevel==='number')lastLegacyLevel=hskLevel;section='units';search='';render();break;
 case'lang':lang=el.dataset.lang;section='units';render();break;
 case'section':section=el.dataset.section;render();break;
 case'lesson':openLesson(el.dataset.id);break;
 case'back':back();break;
 case'audio':playWord(el.dataset.id);break;
 case'word':lastDetail=page;currentWord=el.dataset.id;page='detail';render();break;
 case'open-mistakes':stopAudio();if(page==='study'&&study?.index>=study.queue.length)study=null;mistakeScope=el.dataset.scope||'all';if(['en','zh'].includes(mistakeScope))lang=mistakeScope;mistakeStatus='active';mistakeSearch='';clearMistakeSelection();page='mistakes';render();break;
 case'mistake-scope':mistakeScope=el.dataset.scope;if(mistakeScope!=='all')lang=mistakeScope;clearMistakeSelection();render();break;
 case'mistake-status':mistakeStatus=el.dataset.status;clearMistakeSelection();render();break;
 case'select-visible-mistakes':{const words=visibleMistakes();mistakeSelection=words.every(w=>mistakeSelection.includes(w.id))?[]:words.map(w=>w.id);renderKeepScroll();break;}
 case'review-mistakes':{if(mistakeStatus!=='active')break;const words=visibleMistakes().filter(w=>el.dataset.selection!=='selected'||mistakeSelection.includes(w.id));if(!words.length){toast('Bạn chọn từ cần luyện trước nhé.');break;}startStudy(words,mistakeMode,'Từ hay sai','mistakes');break;}
 case'review-mistake':{const w=BYID[el.dataset.id];if(w&&state.mistakes[w.id]&&!state.mistakes[w.id].mastered)startStudy([w],mistakeMode,'Từ hay sai','mistakes');break;}
 case'master-mistake':setMastered(el.dataset.id,true);break;
 case'restore-mistake':setMastered(el.dataset.id,false);break;
 case'retry-wrong':{if(!study||study.index<study.queue.length||!study.wrongIds.length)break;const words=study.wrongIds.map(id=>BYID[id]).filter(Boolean);startStudy(words,study.mode,'Luyện lại câu sai',study.context);break;}
 case'favorite':{const id=el.dataset.id;state.favorites=state.favorites.includes(id)?state.favorites.filter(x=>x!==id):[...state.favorites,id];save();render();break;}
 case'filter':wordFilter=el.dataset.filter;render();break;
 case'spoken-section':spokenSection=el.dataset.section;render();break;
 case'learn':{let words=studyLessonWords(lessonId);if(el.dataset.mode==='due')words=words.filter(w=>state.progress[w.id]?.due<=Date.now());else if(el.dataset.mode==='new'){const fresh=words.filter(w=>!state.progress[w.id]?.reps);if(fresh.length)words=fresh;}startStudy(words,'cards',LESSONS.find(x=>x.id===lessonId).short);break;}
 case'review':{const l=el.dataset.lang==='all'?null:el.dataset.lang;startStudy(dueWords(l,l==='zh'?hskLevel:null,l?(l==='zh'?selectedBook():'en-'+enGrade):null),'cards',l?languageName(l)+' · Ôn tập':'Ôn tập hằng ngày',page);break;}
 case'review-word':startStudy([BYID[el.dataset.id]],'cards','Ôn một từ','detail');break;
 case'reveal':study.reveal=true;render();break;
 case'rate':if(!study?.reveal)break;markRated(study.queue[study.index].id,el.dataset.rating);stopAudio();study.index++;study.reveal=false;render();break;
 case'quiz-menu':page='quiz-menu';render();break;
 case'start-quiz':startStudy(studyLessonWords(lessonId),el.dataset.mode,LESSONS.find(x=>x.id===lessonId).short);break;
 case'answer':if(study.answered)break;answerQuestion(el.dataset.id);break;
 case'check-typing':{if(study.answered)break;const text=$('#typed-answer').value.trim();if(!text){toast('Bạn nhập câu trả lời trước nhé.');break;}const w=study.queue[study.index];answerQuestion([w.text,...(w.alternatives||[])].some(value=>normalizeAnswer(text)===normalizeAnswer(value))?w.id:'wrong');break;}
 case'next-question':if(!study||!study.answered||study.index>=study.queue.length)break;stopAudio();study.index++;study.answered=false;study.options=null;study.choice=null;render();break;
 case'exit-study':if(study.index>=study.queue.length){stopAudio();page=study.context;study=null;render();}else back();break;
 case'dark':state.settings.dark=!state.settings.dark;save();render();break;
 case'slow':state.settings.slow=!state.settings.slow;save();render();break;
 case'export':if(window.Android)Android.exportBackup(backup());else{const url=URL.createObjectURL(new Blob([backup()],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='Lingo-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}break;
 case'import':if(window.Android)Android.importBackup();else $('#backup-file').click();break;
 }
});
function normalizeAnswer(s){return s.normalize('NFKC').toLowerCase().replace(/[’‘]/g,"'").replace(/[.,!?。！？，；：;:“”"、…]/g,'').replace(/\s+/g,' ').trim();}
function answerQuestion(id){if(!study||study.mode==='cards'||study.answered||study.index>=study.queue.length)return;const w=study.queue[study.index];study.choice=id;study.answered=true;if(id===w.id)study.correct++;else{if(!study.wrongIds.includes(w.id))study.wrongIds.push(w.id);recordWrong(w.id,study.mode);}markRated(w.id,id===w.id?'good':'again');render();}
document.addEventListener('input',e=>{if(e.target.id==='mistake-search'){const position=e.target.selectionStart;mistakeSearch=e.target.value;clearMistakeSelection();const scroll=window.scrollY;render();const field=$('#mistake-search');field.focus();field.setSelectionRange(position,position);window.scrollTo(0,scroll);return;}if(e.target.id==='search'){const position=e.target.selectionStart;search=e.target.value;const scroll=window.scrollY;render();const field=$('#search');field.focus();field.setSelectionRange(position,position);window.scrollTo(0,scroll);}});
document.addEventListener('change',e=>{
 if(e.target.id==='pinyin-initial'){stopAudio();pinyinInitial=e.target.value;renderKeepScroll();return;}if(e.target.dataset.action==='select-mistake'){const id=e.target.dataset.id;if(visibleMistakes().some(w=>w.id===id)&&mistakeStatus==='active')mistakeSelection=e.target.checked?[...new Set([...mistakeSelection,id])]:mistakeSelection.filter(x=>x!==id);renderKeepScroll();return;}if(e.target.id==='mistake-mode'){mistakeMode=e.target.value;return;}if(e.target.id==='daily-goal'){state.settings.goal=Number(e.target.value);save();toast('Đã cập nhật mục tiêu.');}if(e.target.id==='backup-file'&&e.target.files[0]){const f=e.target.files[0];if(f.size>5*1024*1024){toast('Bản sao lưu quá lớn.');return;}f.text().then(window.receiveBackup);e.target.value='';}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='typed-answer'&&!study.answered){$('[data-action="check-typing"]').click();}});
window.nativeReady=()=>{readState();render();};
readState();render();
