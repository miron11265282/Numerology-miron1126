(function(){
var d=document.documentElement,$=function(s){return document.getElementById(s)};
var ru=function(){return d.dataset.l==='ru'};
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
$('lang').onclick=function(){var l=ru()?'en':'ru';d.dataset.l=l;d.lang=l;localStorage.setItem('nm_l',l);today();if(last)show(last)};

/* ---------- starry sky ---------- */
var cv=$('sky'),cx=cv.getContext('2d'),stars=[],W,H,shoot=null;
function size(){W=cv.width=innerWidth*devicePixelRatio;H=cv.height=innerHeight*devicePixelRatio;stars=[];var n=Math.min(260,Math.round(innerWidth*innerHeight/6000));for(var i=0;i<n;i++)stars.push({x:Math.random()*W,y:Math.random()*H,r:(Math.random()*1.3+.3)*devicePixelRatio,p:Math.random()*6.28,s:.5+Math.random()*1.5})}
size();addEventListener('resize',size);
function frame(t){cx.clearRect(0,0,W,H);
 for(var i=0;i<stars.length;i++){var s=stars[i],a=.35+.65*Math.abs(Math.sin(s.p+t/1000*s.s*.6));cx.globalAlpha=a;cx.fillStyle=i%9?'#fff':'#f2c46d';cx.beginPath();cx.arc(s.x,s.y,s.r,0,6.28);cx.fill()}
 if(!shoot&&Math.random()<.004)shoot={x:Math.random()*W*.7,y:Math.random()*H*.4,l:0};
 if(shoot){shoot.l+=14*devicePixelRatio;var g=cx.createLinearGradient(shoot.x+shoot.l,shoot.y+shoot.l*.5,shoot.x+shoot.l-120,shoot.y+shoot.l*.5-60);g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(1,'rgba(255,255,255,0)');cx.globalAlpha=1;cx.strokeStyle=g;cx.lineWidth=1.5*devicePixelRatio;cx.beginPath();cx.moveTo(shoot.x+shoot.l,shoot.y+shoot.l*.5);cx.lineTo(shoot.x+shoot.l-120,shoot.y+shoot.l*.5-60);cx.stroke();if(shoot.l>W*.4)shoot=null}
 cx.globalAlpha=1;if(!reduce)requestAnimationFrame(frame)}
requestAnimationFrame(frame);

/* ring positions */
[].forEach.call(document.querySelectorAll('.ring'),function(r){var s=r.children,n=s.length;for(var i=0;i<n;i++){var a=i/n*Math.PI*2-Math.PI/2,R=50;s[i].style.left=(50+R*Math.cos(a))+'%';s[i].style.top=(50+R*Math.sin(a))+'%'}});

/* ---------- numerology ---------- */
function sum(n){return String(n).split('').reduce(function(a,b){return a+(+b||0)},0)}
function red(n,keep){while(n>9&&!(keep&&(n===11||n===22||n===33)))n=sum(n);return n}
var M={
1:['Лидер','Leader','Ты первопроходец: самостоятельный, смелый и упрямый в хорошем смысле. Лучше всего получается начинать новое и вести за собой.','A pioneer: independent, brave and stubborn in a good way. You shine when starting new things and leading others.'],
2:['Дипломат','Diplomat','Ты чувствуешь людей и умеешь мирить. Сила в партнёрстве, терпении и внимании к мелочам.','You read people and make peace. Your strength is partnership, patience and attention to detail.'],
3:['Творец','Creator','Яркий, общительный, с фантазией. Слова, музыка, рисунки и идеи даются легко. Главное — доводить до конца.','Bright, social and imaginative. Words, music, art and ideas come easily. The trick is finishing them.'],
4:['Строитель','Builder','Надёжный и практичный. Ты делаешь системы, планы и вещи, которые работают годами.','Reliable and practical. You build systems, plans and things that keep working for years.'],
5:['Искатель','Seeker','Свобода, движение, перемены. Ты быстро учишься и не выносишь скуку. Путешествия и новое — твоё топливо.','Freedom, motion, change. You learn fast and hate boredom. Travel and novelty are your fuel.'],
6:['Хранитель','Guardian','Заботливый и ответственный. Дом, семья, друзья и красота вокруг для тебя важнее всего.','Caring and responsible. Home, family, friends and beauty around you matter most.'],
7:['Мудрец','Sage','Аналитик и мечтатель одновременно. Любишь докапываться до сути, нужна тишина, чтобы думать.','Analyst and dreamer at once. You dig for the truth and need quiet to think.'],
8:['Стратег','Strategist','Сила, цели и результат. Умеешь управлять деньгами, людьми и временем. Не забывай отдыхать.','Power, goals and results. You manage money, people and time well. Remember to rest.'],
9:['Гуманист','Humanist','Широкая душа: хочешь сделать мир лучше, сочувствуешь и вдохновляешь. Умеешь отпускать.','A big heart: you want to make the world better, you empathize and inspire. You know how to let go.'],
11:['Вдохновитель','Inspirer','Мастер-число. Сильная интуиция и тонкое чутьё. Ты зажигаешь других, но важно беречь себя.','A master number. Strong intuition and sensitivity. You light others up, but protect your own energy.'],
22:['Архитектор','Architect','Мастер-число. Большие мечты плюс умение их построить. Тебе по плечу проекты на годы вперёд.','A master number. Big dreams plus the skill to build them. Long, ambitious projects suit you.'],
33:['Учитель','Teacher','Мастер-число. Забота, мудрость и желание помогать. Люди тянутся к тебе за советом.','A master number. Care, wisdom and a wish to help. People come to you for advice.']};
var DAY={1:['День начал: стартуй новое.','Day of beginnings: start something.'],2:['День союзов: договаривайся.','Day of unions: make deals.'],3:['День идей: твори и общайся.','Day of ideas: create and chat.'],4:['День порядка: доделай дела.','Day of order: finish tasks.'],5:['День перемен: попробуй новое.','Day of change: try something new.'],6:['День заботы: побудь с близкими.','Day of care: be with loved ones.'],7:['День тишины: подумай и почитай.','Day of quiet: think and read.'],8:['День силы: займись деньгами и целями.','Day of power: money and goals.'],9:['День итогов: отпусти лишнее.','Day of endings: let go.']};
var YEAR={1:['Год новых начал','Year of new beginnings'],2:['Год терпения и союзов','Year of patience and partnership'],3:['Год творчества','Year of creativity'],4:['Год фундамента','Year of foundations'],5:['Год перемен','Year of change'],6:['Год семьи и дома','Year of family and home'],7:['Год поиска себя','Year of self-discovery'],8:['Год достижений','Year of achievement'],9:['Год завершений','Year of completion']};
var ZOD=[[1,20,'♑ Козерог','♑ Capricorn'],[2,19,'♒ Водолей','♒ Aquarius'],[3,21,'♓ Рыбы','♓ Pisces'],[4,20,'♈ Овен','♈ Aries'],[5,21,'♉ Телец','♉ Taurus'],[6,21,'♊ Близнецы','♊ Gemini'],[7,23,'♋ Рак','♋ Cancer'],[8,23,'♌ Лев','♌ Leo'],[9,23,'♍ Дева','♍ Virgo'],[10,23,'♎ Весы','♎ Libra'],[11,22,'♏ Скорпион','♏ Scorpio'],[12,22,'♐ Стрелец','♐ Sagittarius'],[12,32,'♑ Козерог','♑ Capricorn']];
function zodiac(m,dd){for(var i=0;i<ZOD.length;i++){if(m===ZOD[i][0]&&dd<ZOD[i][1])return ZOD[i];if(m===ZOD[i][0])return ZOD[i+1]}return ZOD[0]}
var RU='абвгдеёжзийклмнопрстуфхцчшщъыьэюя';
function letter(c){c=c.toLowerCase();var i=RU.indexOf(c);if(i>=0)return i%9+1;var k=c.charCodeAt(0)-97;if(k>=0&&k<26)return k%9+1;return 0}
function nameNum(s){var t=0;for(var i=0;i<s.length;i++)t+=letter(s[i]);return t?red(t,true):0}
function L(a){return ru()?a[0]:a[1]}

/* today */
function today(){var t=new Date(),u=red(sum(t.getFullYear())+sum(t.getMonth()+1)+sum(t.getDate()));
 $('today').innerHTML='<b>'+u+'</b><span><strong>'+(ru()?'Число дня · ':'Number of the day · ')+t.toLocaleDateString(ru()?'ru-RU':'en-US',{weekday:'long',day:'numeric',month:'long'})+'</strong>'+L(DAY[u])+'</span>'}
today();

var last=null;
$('form').onsubmit=function(e){e.preventDefault();var v=$('bd').value;if(!v)return;last={d:v,n:$('nm').value.trim()};localStorage.setItem('nm_last',JSON.stringify(last));show(last);
 setTimeout(function(){$('res').scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'})},60)};
function show(o){var p=o.d.split('-').map(Number),Y=p[0],Mo=p[1],D=p[2];if(!Y)return;
 var lp=red(sum(Y)+sum(Mo)+sum(D),true),m=M[lp];$('res').hidden=false;
 var el=$('lp');if(!reduce){var k=0,iv=setInterval(function(){el.textContent=1+Math.floor(Math.random()*9);if(++k>14){clearInterval(iv);el.textContent=lp}},55)}else el.textContent=lp;
 $('lpT').textContent=ru()?m[0]:m[1];$('lpD').textContent=ru()?m[2]:m[3];
 var z=zodiac(Mo,D);$('zz').textContent=ru()?z[2]:z[3];
 var nn=o.n?nameNum(o.n):0;$('nn').textContent=nn||'—';$('nnT').textContent=nn?(ru()?M[nn][0]:M[nn][1]):(ru()?'введи имя':'enter a name');
 var t=new Date(),py=red(sum(Mo)+sum(D)+sum(t.getFullYear())),pd=red(py+sum(t.getMonth()+1)+sum(t.getDate()));
 $('py').textContent=py;$('pyT').textContent=L(YEAR[py]);$('pd').textContent=pd;$('pdT').textContent=L(DAY[pd]);
 square(Y,Mo,D)}

/* pythagorean square */
var CELL={1:['Характер','Character','воля и уверенность в себе','willpower and self-confidence'],2:['Энергия','Energy','запас сил и обаяние','stamina and charm'],3:['Интерес','Curiosity','тяга к наукам и порядку','love of science and order'],4:['Здоровье','Health','крепость тела','physical strength'],5:['Логика','Logic','интуиция и умение планировать','intuition and planning'],6:['Труд','Work','любовь к делу руками','love of hands-on work'],7:['Удача','Luck','везение и таланты','luck and talents'],8:['Долг','Duty','ответственность и доброта','responsibility and kindness'],9:['Память','Memory','ум и память','intellect and memory']};
var sel=0,cnt={};
function square(Y,Mo,D){var ds=String(D)+String(Mo)+String(Y),a=sum(ds),b=sum(a),first=+String(D)[0],c=Math.abs(a-2*first),e=sum(c),all=ds+a+b+c+e;
 $('work').textContent=(ru()?'Рабочие числа: ':'Working numbers: ')+a+' · '+b+' · '+c+' · '+e;
 cnt={};for(var i=1;i<=9;i++)cnt[i]=0;all.split('').forEach(function(x){if(x>'0')cnt[x]++});
 var order=[1,4,7,2,5,8,3,6,9],box=$('sq');box.innerHTML='';
 order.forEach(function(n){var b=document.createElement('button');b.className='cell'+(cnt[n]?'':' empty');b.innerHTML=(cnt[n]?String(n).repeat(cnt[n]):'—')+'<small>'+(ru()?CELL[n][0]:CELL[n][1])+'</small>';b.onclick=function(){sel=n;info();[].forEach.call(box.children,function(x){x.classList.remove('on')});b.classList.add('on')};box.appendChild(b)});
 sel=sel||1;info()}
function info(){if(!sel)return;var c=CELL[sel],k=cnt[sel],lvl=k===0?(ru()?'почти не выражено':'barely there'):k<=2?(ru()?'в норме':'balanced'):(ru()?'очень сильно':'very strong');
 $('cellinfo').innerHTML='<b>'+(ru()?c[0]:c[1])+'</b> · '+(ru()?c[2]:c[3])+'<br>'+(ru()?'Цифр «':'Digits “')+sel+(ru()?'»: ':'”: ')+k+' — '+lvl}
(function(){var e=document.createElement('div');e.className='sq';var s=$('sq');for(var i=0;i<9;i++){var c=document.createElement('div');c.className='cell empty';c.textContent='?';s.appendChild(c)}})();
try{var sv=JSON.parse(localStorage.getItem('nm_last'));if(sv&&sv.d){$('bd').value=sv.d;$('nm').value=sv.n||'';last=sv;show(sv)}}catch(e){}

/* counters */
var cs=document.querySelectorAll('[data-n]');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(!x.isIntersecting)return;io.unobserve(x.target);var to=+x.target.dataset.n,t0=performance.now();(function f(t){var p=Math.min(1,(t-t0)/1100);x.target.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0)})});[].forEach.call(cs,function(c){io.observe(c)})}else[].forEach.call(cs,function(c){c.textContent=c.dataset.n});

/* oracle */
var ANS=[['Да','Yes'],['Нет','No'],['Звёзды говорят «да»','The stars say yes'],['Пока рано','Not yet'],['Спроси завтра','Ask tomorrow'],['Без сомнений','Without a doubt'],['Лучше не надо','Better not'],['Число 7 за тебя','Number 7 is on your side'],['Скорее да','Most likely'],['Вселенная думает','The universe is thinking']];
$('orb').onclick=function(){var o=this,t=$('orbT');o.classList.remove('shake');o.offsetWidth;o.classList.add('shake');t.style.opacity=0;setTimeout(function(){t.textContent=L(ANS[Math.floor(Math.random()*ANS.length)]);t.style.opacity=1},500)};
})();
